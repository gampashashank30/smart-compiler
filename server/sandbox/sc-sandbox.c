/*
 * sc-sandbox: runs one student program as a throwaway user with hard limits.
 *
 * Installed setuid root and executable only by the server's group (mode 4750).
 *   sc-sandbox run <slot> <profile> <cmd> [args...]   drop to the slot's user, exec cmd
 *   sc-sandbox reap <slot> [dir]    kill everything the slot's user runs, delete its files
 *   sc-sandbox sweep                reap every slot (used when the server starts)
 *
 * Every slot has its own uid, so a program cannot signal or read the server or
 * another student's program, and kill(-1) reliably catches everything it started.
 */
#define _GNU_SOURCE
#include <errno.h>
#include <fcntl.h>
#include <grp.h>
#include <linux/audit.h>
#include <linux/filter.h>
#include <linux/seccomp.h>
#include <signal.h>
#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/prctl.h>
#include <sys/resource.h>
#include <sys/stat.h>
#include <sys/syscall.h>
#include <sys/wait.h>
#include <unistd.h>

#define UID_BASE 20000
#define SLOTS 200
#define MB (1024UL * 1024UL)

#if defined(__x86_64__)
#define NATIVE_ARCH AUDIT_ARCH_X86_64
#elif defined(__aarch64__)
#define NATIVE_ARCH AUDIT_ARCH_AARCH64
#else
#error "add this CPU to block_network()"
#endif

static void die(const char *what) {
  fprintf(stderr, "sandbox: %s: %s\n", what, strerror(errno));
  _exit(126);
}

static void limit(int resource, rlim_t value) {
  struct rlimit r = { value, value };
  if (setrlimit(resource, &r) != 0) die("setrlimit");
}

static void become(int slot) {
  uid_t id = UID_BASE + slot;
  if (setgroups(0, NULL) != 0 || setresgid(id, id, id) != 0 || setresuid(id, id, id) != 0) die("drop privileges");
  if (geteuid() != id || getuid() != id || setuid(0) == 0) { errno = EPERM; die("verify privileges"); }
  if (prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0) != 0) die("no_new_privs");
}

/*
 * No network: programs could otherwise attack other sites from this server, or reach
 * Coolify's database and the host's own services. Every socket type is refused, because
 * local sockets lead to host services too. socketpair() still works (asyncio needs it).
 * The filter cannot be removed and is inherited by everything the program starts.
 */
static void block_network(void) {
  struct sock_filter rules[] = {
    /* 32-bit system calls have other numbers and would slip past the checks below. */
    BPF_STMT(BPF_LD | BPF_W | BPF_ABS, offsetof(struct seccomp_data, arch)),
    BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, NATIVE_ARCH, 1, 0),
    BPF_STMT(BPF_RET | BPF_K, SECCOMP_RET_KILL_PROCESS),
    BPF_STMT(BPF_LD | BPF_W | BPF_ABS, offsetof(struct seccomp_data, nr)),
#ifdef __x86_64__
    BPF_JUMP(BPF_JMP | BPF_JGE | BPF_K, 0x40000000 /* x32 calls */, 2, 0),
#endif
    BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, __NR_socket, 1, 0),
    /* io_uring can open sockets without calling socket(). */
    BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, __NR_io_uring_setup, 0, 1),
    BPF_STMT(BPF_RET | BPF_K, SECCOMP_RET_ERRNO | EACCES),
    BPF_STMT(BPF_RET | BPF_K, SECCOMP_RET_ALLOW),
  };
  struct sock_fprog filter = { sizeof rules / sizeof rules[0], rules };
  if (prctl(PR_SET_SECCOMP, SECCOMP_MODE_FILTER, &filter, 0, 0) != 0) die("block network");
}

static int parse_slot(const char *s) {
  char *end;
  long n = strtol(s, &end, 10);
  if (!*s || *end || n < 0 || n >= SLOTS) { errno = EINVAL; die("slot"); }
  return (int)n;
}

static void reap(int slot, const char *dir) {
  char uid[16];
  char *env[] = { "PATH=/usr/bin:/bin", NULL };
  become(slot);
  /* Repeat: a fork bomb can create a process while the first pass runs. The result says
   * nothing useful: kill(-1) also succeeds when only other users' processes exist. */
  for (int i = 0; i < 10; i++) { kill(-1, SIGKILL); usleep(2000); }
  snprintf(uid, sizeof uid, "%d", UID_BASE + slot);
  int null = open("/dev/null", O_RDWR);
  if (null >= 0) { dup2(null, 1); dup2(null, 2); }
  execle("/usr/bin/find", "find", dir ? dir : "/tmp", "/tmp", "/var/tmp", "/dev/shm",
         "-mindepth", "1", "-uid", uid, "-delete", (char *)NULL, env);
  _exit(0);
}

int main(int argc, char **argv) {
  if (argc >= 5 && strcmp(argv[1], "run") == 0) {
    int slot = parse_slot(argv[2]);
    const char *profile = argv[3];
    int java = strcmp(profile, "java") == 0;
    int compile = strcmp(profile, "compile") == 0;
    if (!java && !compile && strcmp(profile, "native") != 0) { errno = EINVAL; die("profile"); }

    /* If memory runs out, the kernel must pick a student program, not the server. */
    int fd = open("/proc/self/oom_score_adj", O_WRONLY);
    if (fd >= 0) { if (write(fd, "1000", 4) < 0) { /* best effort */ } close(fd); }
    if (setpriority(PRIO_PROCESS, 0, 10) != 0) { /* best effort */ }

    limit(RLIMIT_CORE, 0);
    limit(RLIMIT_CPU, 35);
    limit(RLIMIT_FSIZE, 20 * MB);
    limit(RLIMIT_NOFILE, 256);
    limit(RLIMIT_NPROC, java ? 128 : 32);
    /* The JVM reserves far more address space than it uses; -Xmx limits it instead. */
    if (!java) limit(RLIMIT_AS, (compile ? 1024 : 512) * MB);

    if (isatty(0) && fchown(0, UID_BASE + slot, (gid_t)-1) != 0) { /* best effort */ }
    for (int i = 3; i < 256; i++) close(i);
    umask(022);
    become(slot);
    block_network();
    execvp(argv[4], &argv[4]);
    die(argv[4]);
  }
  if ((argc == 3 || argc == 4) && strcmp(argv[1], "reap") == 0) reap(parse_slot(argv[2]), argc == 4 ? argv[3] : NULL);
  if (argc == 2 && strcmp(argv[1], "sweep") == 0) {
    for (int slot = 0; slot < SLOTS; slot++) {
      pid_t pid = fork();
      if (pid == 0) reap(slot, NULL);
    }
    while (waitpid(-1, NULL, 0) > 0) { /* all slots are cleaned at the same time */ }
    return 0;
  }
  fprintf(stderr, "usage: sc-sandbox run|reap|sweep\n");
  return 2;
}
