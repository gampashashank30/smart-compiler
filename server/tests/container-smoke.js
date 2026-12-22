'use strict';
/**
 * Runs inside the production image (see .github/workflows/docker-test.yml):
 * normal programs must work and hostile ones must not affect the server.
 *   docker exec <container> node server/tests/container-smoke.js
 */
const WebSocket = require('ws');
const { execSync } = require('child_process');
const PORT = process.env.PORT || 10000;
let failed = 0;

function run(language, code, { stdin, killAfter, maxMs = 45000 } = {}) {
  return new Promise((resolve) => {
    const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws/run?ticket=dev-local`);
    const r = { out: '', done: null, ms: 0 };
    const start = Date.now();
    const end = () => { r.ms = Date.now() - start; clearTimeout(t); ws.terminate(); resolve(r); };
    const t = setTimeout(end, maxMs);
    ws.on('open', () => {
      ws.send(JSON.stringify({ type: 'run', language, code }));
      if (killAfter) setTimeout(end, killAfter);
    });
    ws.on('error', (e) => { r.out += `WS ${e.message}`; end(); });
    ws.on('message', (m) => {
      const msg = JSON.parse(m);
      if (msg.type === 'status' && msg.data === 'running' && stdin) setTimeout(() => ws.send(JSON.stringify({ type: 'stdin', data: stdin })), 1000);
      if (['output', 'compile-error', 'error'].includes(msg.type) && r.out.length < 5000) r.out += msg.data;
      if (msg.type === 'done') { r.done = msg; end(); }
      if (msg.type === 'error') end();
    });
  });
}

function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) { failed++; console.log(`::error title=${name}::${String(detail).replace(/\s+/g, ' ').slice(0, 600)}`); }
}
const show = (r) => JSON.stringify(r);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const health = async () => { const s = Date.now(); try { return (await fetch(`http://127.0.0.1:${PORT}/api/health`, { signal: AbortSignal.timeout(5000) })).ok ? Date.now() - s : Infinity; } catch { return Infinity; } };
const serverPid = () => execSync('pgrep -f server/index.js || true').toString().trim().split('\n')[0];
const strays = () => execSync("cat /proc/[0-9]*/status 2>/dev/null | awk '/^State:/{z=($2==\"Z\")} /^Uid:/{if($2>=20000 && $2<20200 && !z)n++} END{print n+0}'").toString().trim();

const java = (body) => `public class Main { public static void main(String[] a) throws Exception { ${body} } }`;

(async () => {
  const pid = serverPid();
  check('server runs under the supervisor', !!pid, 'no index.js process');

  const normal = await Promise.all([
    run('c', '#include <stdio.h>\nint main(){int n;printf("n? ");scanf("%d",&n);printf("got %d\\n",n*2);return 0;}', { stdin: '21\n' }),
    run('python', 'n=int(input("n? "))\nprint("got", n*2)\nopen("a.txt","w").write("x")\nprint(open("a.txt").read())', { stdin: '21\n' }),
    run('java', 'import java.util.*; ' + java('Scanner s=new Scanner(System.in); System.out.println("got "+s.nextInt()*2);'), { stdin: '21\n' }),
    run('c', 'int main(){ int x = ; }'),
    run('c', '#include <stdio.h>\nint main(){int a=1,b=0;printf("%d",a/b);}'),
    run('python', 'import os\nprint("uid", os.getuid())'),
  ]);
  ['C', 'Python', 'Java'].forEach((n, i) => check(`${n} with input`, /got 42/.test(normal[i].out) && normal[i].done?.exitCode === 0, show(normal[i])));
  check('C compile error is reported', /error/.test(normal[3].out), show(normal[3]));
  check('division by zero is not a clean run', normal[4].done && normal[4].done.exitCode !== 0, show(normal[4]));
  check('programs run as a sandbox user', /uid 20\d\d\d/.test(normal[5].out), show(normal[5]));

  const aio = await run('python', 'import asyncio\nasync def f():\n    await asyncio.sleep(0.1)\n    print("async ok")\nasyncio.run(f())');
  check('Python asyncio still works', /async ok/.test(aio.out), show(aio));

  const { execute, checkCSyntax } = require('../executor');
  const { checkJavaSyntax, checkPythonSyntax } = require('../ws-executor');
  const [rc, rp, sc, sj, sp] = await Promise.all([
    execute('#include <stdio.h>\nint main(){puts("rest");}', '', 'c'), execute('print("rest")', '', 'python'),
    checkCSyntax('int main(){ return 0 }'), checkJavaSyntax(java('int x = ;')), checkPythonSyntax('if x'),
  ]);
  check('REST C and Python', rc.stdout === 'rest' && rp.stdout === 'rest', show([rc, rp]));
  check('AI syntax checks', sc.hasErrors && sj.hasErrors && sp.hasErrors, show([sc, sj, sp]));

  const attacks = {
    'C memory loop': ['c', '#include <stdlib.h>\n#include <string.h>\nint main(){for(;;){char*p=malloc(1<<20);if(!p)return 3;memset(p,1,1<<20);}}'],
    'Python memory': ['python', 'x=[]\nwhile True: x.append(bytearray(10**7))'],
    'Python fork bomb': ['python', 'import os\nwhile True:\n    try: os.fork()\n    except OSError: pass'],
    'Java thread bomb': ['java', java('while(true) new Thread(() -> { while(true); }).start();')],
    'C kills everything': ['c', '#include <signal.h>\n#include <stdio.h>\nint main(){kill(-1,9);kill(1,9);puts("tried");}'],
    'Python kills parent': ['python', 'import os,signal\ntry: os.kill(os.getppid(),9)\nexcept PermissionError: print("denied")'],
    'read server env': ['python', `try: print(open("/proc/${pid}/environ").read()[:200])\nexcept PermissionError: print("denied")`],
    'run the helper': ['python', 'import os\ntry: os.execv("/usr/local/bin/sc-sandbox",["x","sweep"])\nexcept PermissionError: print("denied")'],
    'list other folders': ['python', 'import os\ntry: print(os.listdir(".."))\nexcept PermissionError: print("denied")'],
    'Python network': ['python', `import socket\ntry:\n    socket.create_connection(("127.0.0.1", ${PORT}), 5); print("CONNECTED")\nexcept PermissionError: print("denied")`],
    'Java network': ['java', java(`try { new java.net.Socket("127.0.0.1", ${PORT}); System.out.println("CONNECTED"); } catch (java.io.IOException e) { System.out.println("denied"); }`)],
    'C sockets': ['c', '#include <stdio.h>\n#include <sys/socket.h>\nint main(){puts(socket(AF_INET,SOCK_STREAM,0)<0&&socket(AF_INET6,SOCK_DGRAM,0)<0&&socket(AF_UNIX,SOCK_STREAM,0)<0?"denied":"OPENED");}'],
    'read server code': ['python', 'try: print(open("/app/server/index.js").read()[:100])\nexcept PermissionError: print("denied")'],
    'disk fill': ['python', 'f=open("big","wb")\nwhile True: f.write(b"x"*10**6)'],
    'endless output': ['c', '#include <stdio.h>\nint main(){for(;;)puts("spam spam spam");}'],
  };
  let worst = 0; let watching = true;
  const watcher = (async () => { while (watching) { worst = Math.max(worst, await health()); await sleep(500); } })();
  const results = await Promise.all(Object.entries(attacks).map(async ([n, [l, c]]) => [n, await run(l, c)]));
  watching = false; await watcher;
  const by = Object.fromEntries(results);
  for (const [n, r] of results) check(`${n}: ended`, r.done || /too fast/.test(r.out), show(r));
  check('server env is unreadable', /denied/.test(by['read server env'].out), show(by['read server env']));
  check('cannot list other programs', /denied/.test(by['list other folders'].out), show(by['list other folders']));
  for (const n of ['Python network', 'Java network', 'C sockets', 'read server code']) check(`${n}: denied`, /denied/.test(by[n].out), show(by[n]));
  check('cannot kill the server', /denied/.test(by['Python kills parent'].out), show(by['Python kills parent']));
  check('server stayed responsive during attacks', worst < 5000, `worst ${worst}ms`);
  check('server was not restarted', serverPid() === pid, `${pid} -> ${serverPid()}`);

  await run('c', '#include <unistd.h>\nint main(){for(;;)pause();}', { killAfter: 3000 });
  await sleep(3000);
  check('no leftover programs', strays() === '0', strays());
  check('works after attacks', /ok/.test((await run('python', 'print("ok")')).out));

  execSync(`kill -STOP ${pid}`);
  let recovered = false;
  for (let i = 0; i < 40 && !recovered; i++) { await sleep(1000); recovered = serverPid() !== pid && (await health()) < 5000; }
  check('frozen server restarts by itself', recovered, 'still frozen after 40s');
  check('works after restart', /ok/.test((await run('python', 'print("ok")')).out));

  console.log(failed ? `${failed} checks failed` : 'All checks passed');
  process.exit(failed ? 1 : 0);
})();
