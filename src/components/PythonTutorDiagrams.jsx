function DiagramFrame({ accent = '#38bdf8', title, children }) {
  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm"
    >
      <defs>
        <marker id="py-arr-sky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
        </marker>
        <marker id="py-arr-em" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
        </marker>
        <marker id="py-arr-amb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
        </marker>
        <marker id="py-arr-purp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#a78bfa" />
        </marker>
        <marker id="py-arr-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
        </marker>
      </defs>
      <rect x="6" y="6" width="408" height="188" rx="10" fill="#0b1120" stroke={accent} strokeOpacity="0.4" strokeWidth="1.4" />
      {title && (
        <text x="210" y="24" fill={accent} fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
          {title}
        </text>
      )}
      {children}
    </svg>
  );
}

/**
 * High-fidelity SVG diagrams for Python programming concepts.
 */
export function PythonTutorDiagram({ type }) {
  const resolvedType = type || 'py-default';

  switch (resolvedType) {
    case 'py-print-io':
    case 'py-hello-world':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          <defs>
            <marker id="py-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
            </marker>
          </defs>
          {/* Source Box */}
          <rect x="20" y="30" width="160" height="135" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
          <rect x="20" y="30" width="160" height="24" rx="8" fill="#0f172a" />
          <circle cx="35" cy="42" r="4" fill="#ef4444" />
          <circle cx="47" cy="42" r="4" fill="#f59e0b" />
          <circle cx="59" cy="42" r="4" fill="#10b981" />
          <text x="170" y="46" fill="#94a3b8" textAnchor="end" fontSize="10" fontFamily="monospace">script.py</text>
          <text x="30" y="85" fill="#38bdf8" fontSize="11" fontFamily="monospace"># Direct execution</text>
          <text x="30" y="115" fill="#facc15" fontSize="11" fontFamily="monospace">print<tspan fill="#ffffff">(</tspan><tspan fill="#4ade80">"Hello World"</tspan><tspan fill="#ffffff">)</tspan></text>
          <text x="30" y="145" fill="#94a3b8" fontSize="9" fontFamily="monospace">No main / compilation</text>

          {/* Execution Pipeline */}
          <path d="M 190 95 L 230 95" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4" markerEnd="url(#py-arrow)" />
          <text x="210" y="85" fill="#3b82f6" fontSize="9" textAnchor="middle" fontWeight="bold">Python 3</text>

          {/* Terminal Box */}
          <rect x="240" y="30" width="160" height="135" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <rect x="240" y="30" width="160" height="24" rx="8" fill="#1e293b" />
          <text x="252" y="46" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">stdout</text>
          <text x="252" y="85" fill="#64748b" fontSize="10" fontFamily="monospace">$ python script.py</text>
          <text x="252" y="115" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="monospace">Hello World</text>
          <text x="252" y="145" fill="#10b981" fontSize="9" fontFamily="monospace">&#10003; exit code 0</text>
        </svg>
      );

    case 'py-variables':
    case 'py-variables-types':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* Variable Reference Model */}
          <rect x="30" y="45" width="100" height="40" rx="6" fill="#4338ca" stroke="#6366f1" strokeWidth="1.5" />
          <text x="80" y="70" fill="#ffffff" fontSize="12" textAnchor="middle" fontWeight="bold" fontFamily="monospace">x (label)</text>

          <path d="M 135 65 L 220 65" fill="none" stroke="#6366f1" strokeWidth="2" markerEnd="url(#py-arrow)" />

          {/* PyObject Heap */}
          <rect x="230" y="30" width="150" height="70" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="240" y="55" fill="#94a3b8" fontSize="10" fontFamily="monospace">PyObject &lt;int&gt;</text>
          <text x="240" y="80" fill="#38bdf8" fontSize="16" fontWeight="bold" fontFamily="monospace">value: 42</text>

          {/* Dynamic Rebinding text */}
          <rect x="30" y="115" width="350" height="45" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="45" y="142" fill="#facc15" fontSize="11" fontFamily="monospace">x = "Hello" # label rebinds to &lt;str&gt; object</text>
        </svg>
      );

    case 'py-conditionals':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* Decision diamond */}
          <polygon points="210,25 290,65 210,105 130,65" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
          <text x="210" y="69" fill="#facc15" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">score &gt;= 90 ?</text>

          {/* True branch */}
          <path d="M 290 65 L 340 65 L 340 120" fill="none" stroke="#10b981" strokeWidth="2" />
          <text x="320" y="58" fill="#10b981" fontSize="10" fontWeight="bold">True</text>
          <rect x="290" y="120" width="100" height="45" rx="6" fill="#065f46" stroke="#10b981" strokeWidth="1" />
          <text x="340" y="147" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">Grade 'A'</text>

          {/* False branch */}
          <path d="M 130 65 L 80 65 L 80 120" fill="none" stroke="#ef4444" strokeWidth="2" />
          <text x="95" y="58" fill="#ef4444" fontSize="10" fontWeight="bold">False</text>
          <rect x="30" y="120" width="100" height="45" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1" />
          <text x="80" y="147" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">Check elif</text>
        </svg>
      );

    case 'py-loops':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          <rect x="25" y="30" width="370" height="40" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
          <text x="40" y="55" fill="#f8fafc" fontSize="12" fontFamily="monospace">range(0, 5) &#8594; [0, 1, 2, 3, 4]</text>

          {/* Stepping sequence boxes */}
          {[0, 1, 2, 3, 4].map((val, idx) => (
            <g key={val}>
              <rect x={40 + idx * 70} y="90" width="55" height="55" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x={67 + idx * 70} y="115" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">i =</text>
              <text x={67 + idx * 70} y="135" fill="#38bdf8" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{val}</text>
            </g>
          ))}
          <text x="210" y="175" fill="#10b981" fontSize="10" textAnchor="middle" fontWeight="bold">Stops before 5 (5 iterations total)</text>
        </svg>
      );

    case 'py-collections':
    case 'py-lists-dictionaries':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* List vs Dict comparison */}
          <rect x="20" y="25" width="180" height="150" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="35" y="50" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">List [0-indexed]</text>
          <text x="35" y="80" fill="#f8fafc" fontSize="11" fontFamily="monospace">[0] = "apple"</text>
          <text x="35" y="105" fill="#f8fafc" fontSize="11" fontFamily="monospace">[1] = "banana"</text>
          <text x="35" y="130" fill="#f8fafc" fontSize="11" fontFamily="monospace">[2] = "cherry"</text>
          <text x="35" y="155" fill="#94a3b8" fontSize="10" fontFamily="monospace">Ordered &amp; Mutable</text>

          <rect x="220" y="25" width="180" height="150" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="235" y="50" fill="#facc15" fontSize="12" fontWeight="bold" fontFamily="monospace">Dictionary &#123;Key:Val&#125;</text>
          <text x="235" y="80" fill="#f8fafc" fontSize="11" fontFamily="monospace">"name" : "Alice"</text>
          <text x="235" y="105" fill="#f8fafc" fontSize="11" fontFamily="monospace">"role" : "Admin"</text>
          <text x="235" y="130" fill="#f8fafc" fontSize="11" fontFamily="monospace">"score": 95</text>
          <text x="235" y="155" fill="#10b981" fontSize="10" fontFamily="monospace">O(1) Hash Map Lookup</text>
        </svg>
      );

    case 'py-oop':
    case 'py-oop-classes':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* Class blueprint */}
          <rect x="20" y="25" width="170" height="150" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
          <rect x="20" y="25" width="170" height="28" rx="8" fill="#4c1d95" />
          <text x="105" y="44" fill="#ffffff" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Class: Student</text>
          <text x="32" y="75" fill="#c4b5fd" fontSize="10" fontFamily="monospace">def __init__(self, name)</text>
          <text x="32" y="100" fill="#c4b5fd" fontSize="10" fontFamily="monospace">def study(self)</text>
          <text x="32" y="130" fill="#94a3b8" fontSize="9" fontFamily="monospace">Blueprint in memory</text>

          {/* Instantiation Arrow */}
          <path d="M 195 95 L 235 95" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="3" />
          <text x="215" y="85" fill="#8b5cf6" fontSize="9" textAnchor="middle" fontWeight="bold">new</text>

          {/* Object Instances */}
          <rect x="240" y="25" width="160" height="65" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <text x="250" y="48" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">Instance #1 (s1)</text>
          <text x="250" y="70" fill="#ffffff" fontSize="11" fontFamily="monospace">self.name = "Alice"</text>

          <rect x="240" y="105" width="160" height="65" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="250" y="128" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace">Instance #2 (s2)</text>
          <text x="250" y="150" fill="#ffffff" fontSize="11" fontFamily="monospace">self.name = "Bob"</text>
        </svg>
      );

    case 'py-swap-conversions':
      return (
        <DiagramFrame accent="#38bdf8" title="Tuple Unpacking & Formula Evaluation">
          <rect x="24" y="38" width="110" height="58" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="79" y="57" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">Before Swap</text>
          <text x="79" y="79" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">x=15  y=42</text>
          <path d="M 140 67 L 195 67" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#py-arr-amb)" />
          <text x="168" y="59" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">x,y=y,x</text>
          <rect x="202" y="38" width="194" height="58" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
          <text x="299" y="57" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">RHS Tuple Evaluated First</text>
          <text x="299" y="79" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">(42, 15) → x=42, y=15</text>
          <rect x="24" y="112" width="372" height="66" rx="7" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="210" y="134" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Unit &amp; Formula Pipeline</text>
          <text x="210" y="156" fill="#f8fafc" fontSize="11" textAnchor="middle" fontFamily="monospace">C=37.0 → (37 * 9/5) + 32 = 98.60°F</text>
        </DiagramFrame>
      );

    case 'py-largest-three-checks':
      return (
        <DiagramFrame accent="#f59e0b" title="Compound Boolean Tree & Leap Year Rule">
          <rect x="125" y="34" width="170" height="32" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="210" y="54" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">yr % 400 == 0 ?</text>
          <path d="M 125 50 L 70 50 L 70 86" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#py-arr-em)" />
          <text x="90" y="45" fill="#10b981" fontSize="9" fontWeight="bold">True</text>
          <rect x="24" y="90" width="96" height="40" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="72" y="114" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Leap (2000)</text>
          <path d="M 295 50 L 345 50 L 345 86" fill="none" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#py-arr-sky)" />
          <text x="322" y="45" fill="#38bdf8" fontSize="9" fontWeight="bold">False</text>
          <rect x="195" y="90" width="202" height="40" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="296" y="109" fill="#93c5fd" fontSize="9.5" textAnchor="middle" fontFamily="monospace">yr % 4 == 0 and yr % 100 != 0</text>
          <text x="296" y="123" fill="#cbd5e1" fontSize="9" textAnchor="middle" fontFamily="monospace">2024 → True | 1900 → False</text>
          <rect x="24" y="142" width="372" height="36" rx="6" fill="#0f172a" stroke="#6366f1" strokeWidth="1.2" />
          <text x="210" y="164" fill="#e2e8f0" fontSize="10" textAnchor="middle" fontFamily="monospace">Max(a, b, c): a &gt;= b and a &gt;= c ? a : (b &gt;= c ? b : c)</text>
        </DiagramFrame>
      );

    case 'py-simple-calculator':
      return (
        <DiagramFrame accent="#10b981" title="Operator Dispatch & Zero-Division Guard">
          <rect x="22" y="40" width="98" height="134" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="71" y="60" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Inputs</text>
          <text x="71" y="88" fill="#f8fafc" fontSize="11" textAnchor="middle" fontFamily="monospace">a = 20</text>
          <text x="71" y="110" fill="#facc15" fontSize="11" textAnchor="middle" fontFamily="monospace">op = &apos;/&apos;</text>
          <text x="71" y="132" fill="#f8fafc" fontSize="11" textAnchor="middle" fontFamily="monospace">b = 0</text>
          <path d="M 122 104 L 152 104" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#py-arr-amb)" />
          <rect x="156" y="40" width="112" height="134" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="212" y="60" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">elif Chain</text>
          <text x="212" y="86" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">if op == &apos;+&apos;</text>
          <text x="212" y="106" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">elif op == &apos;/&apos;</text>
          <rect x="166" y="118" width="92" height="24" rx="4" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1" />
          <text x="212" y="134" fill="#fecdd3" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Guard: b == 0?</text>
          <path d="M 272 78 L 298 65" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#py-arr-em)" />
          <path d="M 272 130 L 298 140" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#py-arr-rose)" />
          <rect x="302" y="42" width="96" height="52" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="350" y="63" fill="#a7f3d0" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">b != 0</text>
          <text x="350" y="80" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">a / b</text>
          <rect x="302" y="114" width="96" height="58" rx="6" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.3" />
          <text x="350" y="137" fill="#fecdd3" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">b == 0</text>
          <text x="350" y="155" fill="#ffffff" fontSize="9" textAnchor="middle" fontFamily="monospace">Safe Error Msg</text>
        </DiagramFrame>
      );

    case 'py-fibonacci-factorial':
      return (
        <DiagramFrame accent="#38bdf8" title="Fibonacci Rolling Tuple State & Factorial Product">
          {[0, 1, 1, 2, 3, 5, 8].map((v, i) => (
            <g key={i}>
              <rect x={22 + i * 54} y="38" width="46" height="44" rx="6" fill="#1e293b" stroke={i >= 4 ? '#10b981' : '#38bdf8'} strokeWidth="1.3" />
              <text x={45 + i * 54} y="54" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">F({i})</text>
              <text x={45 + i * 54} y="73" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{v}</text>
            </g>
          ))}
          <rect x="22" y="96" width="376" height="30" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="210" y="115" fill="#facc15" fontSize="10.5" textAnchor="middle" fontFamily="monospace">a, b = b, a + b   →   O(N) Time | O(1) Memory</text>
          <rect x="22" y="138" width="376" height="42" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="210" y="156" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Factorial Accumulator (fact = 1)</text>
          <text x="210" y="172" fill="#f8fafc" fontSize="10.5" textAnchor="middle" fontFamily="monospace">1 × 2 × 3 × 4 × 5 = 120</text>
        </DiagramFrame>
      );

    case 'py-armstrong-palindrome':
      return (
        <DiagramFrame accent="#f59e0b" title="Digit Extraction Pipeline (% 10 & // 10)">
          <rect x="22" y="42" width="108" height="62" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="76" y="61" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">temp</text>
          <text x="76" y="86" fill="#ffffff" fontSize="17" fontWeight="bold" textAnchor="middle" fontFamily="monospace">153</text>
          <path d="M 134 62 L 178 62" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#py-arr-amb)" />
          <text x="156" y="54" fill="#facc15" fontSize="8.5" textAnchor="middle" fontFamily="monospace">% 10</text>
          <rect x="184" y="42" width="90" height="62" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="229" y="61" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">digit</text>
          <text x="229" y="86" fill="#facc15" fontSize="17" fontWeight="bold" textAnchor="middle" fontFamily="monospace">3 → 5 → 1</text>
          <path d="M 278 73 L 308 73" stroke="#10b981" strokeWidth="2" markerEnd="url(#py-arr-em)" />
          <rect x="312" y="42" width="88" height="62" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="356" y="61" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="monospace">Cube Sum</text>
          <text x="356" y="85" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">27+125+1=153</text>
          <rect x="22" y="120" width="378" height="58" rx="7" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.2" />
          <text x="211" y="142" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Palindrome Reverse: rev = rev * 10 + digit</text>
          <text x="211" y="162" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">121 → 1 → 12 → 121 (Match!)   |   temp //= 10 peels right digit</text>
        </DiagramFrame>
      );

    case 'py-prime-numbers':
      return (
        <DiagramFrame accent="#10b981" title="√n Divisor Bound & Python for-else Control">
          <rect x="24" y="38" width="175" height="52" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="111" y="57" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Test d in 2 .. √n</text>
          <text x="111" y="76" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">for d in range(2, √n+1)</text>
          <path d="M 204 64 L 245 50" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#py-arr-rose)" />
          <text x="225" y="48" fill="#f43f5e" fontSize="8.5" fontWeight="bold" textAnchor="middle">n%d==0</text>
          <rect x="250" y="34" width="146" height="36" rx="6" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.3" />
          <text x="323" y="56" fill="#fecdd3" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">break → Not Prime</text>
          <path d="M 204 72 L 245 96" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#py-arr-em)" />
          <text x="225" y="96" fill="#10b981" fontSize="8.5" fontWeight="bold" textAnchor="middle">no break</text>
          <rect x="250" y="82" width="146" height="38" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="323" y="105" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">else: → Prime ✓</text>
          <rect x="24" y="132" width="372" height="46" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="210" y="151" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Example: n = 29 → tests only d = 2, 3, 4, 5 (√29 ≈ 5.3)</text>
          <text x="210" y="168" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">O(√N) per number instead of O(N)</text>
        </DiagramFrame>
      );

    case 'py-gcd-lcm':
      return (
        <DiagramFrame accent="#38bdf8" title="Euclidean Algorithm: a, b = b, a % b">
          {[
            { a: 48, b: 18, note: '48 % 18 = 12' },
            { a: 18, b: 12, note: '18 % 12 = 6' },
            { a: 12, b: 6,  note: '12 % 6 = 0' },
            { a: 6,  b: 0,  note: 'GCD = 6!' },
          ].map((s, idx) => (
            <g key={idx}>
              <rect x={18 + idx * 98} y="40" width="88" height="72" rx="7" fill="#1e293b" stroke={s.b === 0 ? '#10b981' : '#38bdf8'} strokeWidth="1.4" />
              <text x={62 + idx * 98} y="60" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Step {idx + 1}</text>
              <text x={62 + idx * 98} y="80" fill="#ffffff" fontSize="11.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">({s.a}, {s.b})</text>
              <text x={62 + idx * 98} y="100" fill={s.b === 0 ? '#10b981' : '#facc15'} fontSize="8.5" textAnchor="middle" fontFamily="monospace">{s.note}</text>
            </g>
          ))}
          <rect x="18" y="128" width="384" height="50" rx="7" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="210" y="149" fill="#c4b5fd" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">LCM Formula: abs(a * b) // GCD(a, b)</text>
          <text x="210" y="167" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">(48 × 18) // 6 = 864 // 6 = 144</text>
        </DiagramFrame>
      );

    case 'py-number-pyramid-patterns':
      return (
        <DiagramFrame accent="#a78bfa" title="Nested Loops: Pyramid Symmetry & Floyd Sequence">
          <rect x="20" y="36" width="182" height="142" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="111" y="54" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Centered Pyramid</text>
          <text x="111" y="76" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">   1</text>
          <text x="111" y="96" fill="#cbd5e1" fontSize="10" textAnchor="middle" fontFamily="monospace">  1 2 1</text>
          <text x="111" y="116" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace"> 1 2 3 2 1</text>
          <text x="111" y="136" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="monospace">1 2 3 4 3 2 1</text>
          <text x="111" y="164" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">spaces = rows - r</text>

          <rect x="218" y="36" width="182" height="142" rx="7" fill="#1e293b" stroke="#10b981" strokeWidth="1.3" />
          <text x="309" y="54" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Floyd&apos;s Triangle</text>
          <text x="242" y="76" fill="#f8fafc" fontSize="10" fontFamily="monospace"> 1</text>
          <text x="242" y="96" fill="#f8fafc" fontSize="10" fontFamily="monospace"> 2  3</text>
          <text x="242" y="116" fill="#f8fafc" fontSize="10" fontFamily="monospace"> 4  5  6</text>
          <text x="242" y="136" fill="#10b981" fontSize="10" fontFamily="monospace"> 7  8  9 10</text>
          <text x="309" y="164" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">persistent num += 1</text>
        </DiagramFrame>
      );

    case 'py-functions-modules':
    case 'py-functions':
      return (
        <DiagramFrame accent="#f59e0b" title="Function Call Frame & Default Arguments">
          <rect x="22" y="42" width="112" height="132" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="78" y="61" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Caller</text>
          <text x="78" y="92" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">area(5)</text>
          <text x="78" y="114" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">(uses default</text>
          <text x="78" y="128" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">height=10)</text>
          <path d="M 136 86 L 166 86" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#py-arr-amb)" />
          <rect x="172" y="42" width="122" height="132" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="233" y="61" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Local Frame</text>
          <text x="233" y="90" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">def area(w, h=10):</text>
          <text x="233" y="114" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">res = w * h</text>
          <text x="233" y="138" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">return 50</text>
          <path d="M 296 132 L 326 132" stroke="#10b981" strokeWidth="2" markerEnd="url(#py-arr-em)" />
          <rect x="330" y="72" width="70" height="72" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="365" y="95" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="monospace">Return</text>
          <text x="365" y="122" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="monospace">50</text>
        </DiagramFrame>
      );

    case 'py-args-kwargs-modules':
      return (
        <DiagramFrame accent="#a78bfa" title="*args (Tuple) & **kwargs (Dict) Packing">
          <rect x="20" y="36" width="380" height="34" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="210" y="57" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">student_summary(&quot;Ananya&quot;, 88, 92, 95, Track=&quot;CS&quot;)</text>
          <path d="M 105 72 L 75 98" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#py-arr-sky)" />
          <path d="M 205 72 L 205 98" stroke="#f59e0b" strokeWidth="1.6" markerEnd="url(#py-arr-amb)" />
          <path d="M 325 72 L 340 98" stroke="#10b981" strokeWidth="1.6" markerEnd="url(#py-arr-em)" />
          <rect x="20" y="104" width="102" height="72" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="71" y="124" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">name</text>
          <text x="71" y="150" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">&quot;Ananya&quot;</text>
          <rect x="134" y="104" width="136" height="72" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="202" y="124" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">*marks → tuple</text>
          <text x="202" y="150" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">(88, 92, 95)</text>
          <rect x="282" y="104" width="118" height="72" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.3" />
          <text x="341" y="124" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">**meta → dict</text>
          <text x="341" y="150" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">{'{Track: "CS"}'}</text>
        </DiagramFrame>
      );

    case 'py-matrix-operations':
      return (
        <DiagramFrame accent="#38bdf8" title="2D Matrix Dot-Product & Transpose Indexing">
          <rect x="22" y="44" width="96" height="84" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="70" y="64" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Matrix A</text>
          <text x="70" y="90" fill="#facc15" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[ 1   2 ]</text>
          <text x="70" y="110" fill="#94a3b8" fontSize="12" textAnchor="middle" fontFamily="monospace">[ 3   4 ]</text>
          <text x="132" y="92" fill="#f8fafc" fontSize="14" fontWeight="bold" textAnchor="middle">×</text>
          <rect x="146" y="44" width="96" height="84" rx="7" fill="#1e293b" stroke="#10b981" strokeWidth="1.4" />
          <text x="194" y="64" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Matrix B</text>
          <text x="194" y="90" fill="#facc15" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[ 5 ] 6</text>
          <text x="194" y="110" fill="#facc15" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[ 7 ] 8</text>
          <path d="M 248 86 L 278 86" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#py-arr-amb)" />
          <rect x="284" y="44" width="114" height="84" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="341" y="64" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Product C</text>
          <text x="341" y="90" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[ 19  22 ]</text>
          <text x="341" y="110" fill="#ffffff" fontSize="12" textAnchor="middle" fontFamily="monospace">[ 43  50 ]</text>
          <rect x="22" y="140" width="376" height="38" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="210" y="163" fill="#facc15" fontSize="10" textAnchor="middle" fontFamily="monospace">C[0][0] = 1×5 + 2×7 = 19  |  Transpose swaps T[c][r] = A[r][c]</text>
        </DiagramFrame>
      );

    case 'py-set-operations':
      return (
        <DiagramFrame accent="#10b981" title="Hash-Backed Set Venn Algebra">
          <circle cx="155" cy="96" r="56" fill="#38bdf8" fillOpacity="0.18" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="245" cy="96" r="56" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="2" />
          <text x="122" y="88" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Set A</text>
          <text x="122" y="106" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">A - B</text>
          <text x="200" y="94" fill="#facc15" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">A &amp; B</text>
          <text x="278" y="88" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Set B</text>
          <text x="278" y="106" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">B - A</text>
          <rect x="20" y="158" width="380" height="24" rx="5" fill="#1e293b" />
          <text x="210" y="174" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Union: A|B  |  Both: A&amp;B  |  Only A: A-B  |  SymDiff: A^B</text>
        </DiagramFrame>
      );

    case 'py-dict-frequency':
      return (
        <DiagramFrame accent="#f59e0b" title="O(1) Dictionary Frequency Counting">
          <rect x="20" y="42" width="130" height="132" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="85" y="62" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Word Stream</text>
          <text x="85" y="88" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">&quot;python&quot;</text>
          <text x="85" y="108" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">&quot;is&quot;</text>
          <text x="85" y="128" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">&quot;python&quot;</text>
          <text x="85" y="148" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">&quot;fast&quot;</text>
          <path d="M 154 106 L 194 106" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#py-arr-amb)" />
          <text x="174" y="96" fill="#facc15" fontSize="8.5" textAnchor="middle" fontFamily="monospace">.get()</text>
          <rect x="200" y="42" width="200" height="132" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="300" y="62" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">freq[w] = freq.get(w, 0) + 1</text>
          <text x="220" y="92" fill="#10b981" fontSize="11" fontWeight="bold" fontFamily="monospace">&quot;python&quot; : 2</text>
          <text x="220" y="116" fill="#f8fafc" fontSize="11" fontFamily="monospace">&quot;is&quot;     : 1</text>
          <text x="220" y="140" fill="#f8fafc" fontSize="11" fontFamily="monospace">&quot;fast&quot;   : 1</text>
          <text x="300" y="164" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Safe: never throws KeyError</text>
        </DiagramFrame>
      );

    case 'py-lambda-map-filter':
      return (
        <DiagramFrame accent="#a78bfa" title="Functional Stream Pipeline: filter → map → reduce">
          <rect x="18" y="48" width="84" height="58" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="60" y="68" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Data</text>
          <text x="60" y="88" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">[35,82,91]</text>
          <path d="M 104 77 L 122 77" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#py-arr-amb)" />
          <rect x="126" y="48" width="86" height="58" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="169" y="68" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">filter(≥40)</text>
          <text x="169" y="88" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">[82, 91]</text>
          <path d="M 214 77 L 232 77" stroke="#a78bfa" strokeWidth="1.8" markerEnd="url(#py-arr-purp)" />
          <rect x="236" y="48" width="82" height="58" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="277" y="68" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">map(+5)</text>
          <text x="277" y="88" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">[87, 96]</text>
          <path d="M 320 77 L 336 77" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#py-arr-em)" />
          <rect x="340" y="48" width="64" height="58" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="372" y="68" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">reduce</text>
          <text x="372" y="89" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">183</text>
          <rect x="18" y="124" width="386" height="52" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="211" y="146" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">zip(names, marks) pairs parallel sequences lazily</text>
          <text x="211" y="164" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">Wrap iterators in list(...) to materialize items</text>
        </DiagramFrame>
      );

    case 'py-generators-decorators':
      return (
        <DiagramFrame accent="#a78bfa" title="@decorator Wrapper & yield Suspend/Resume">
          <rect x="22" y="38" width="180" height="138" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
          <text x="112" y="57" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">@announce Decorator</text>
          <rect x="36" y="68" width="152" height="94" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="112" y="86" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="monospace">1. Log before call</text>
          <rect x="52" y="96" width="120" height="32" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="1.2" />
          <text x="112" y="116" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">fn(*args, **kwargs)</text>
          <text x="112" y="148" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">2. Return inner result</text>

          <rect x="218" y="38" width="180" height="138" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="308" y="57" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">yield Generator</text>
          <text x="308" y="84" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">next(g) → 0  (pause)</text>
          <text x="308" y="106" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">next(g) → 1  (resume)</text>
          <text x="308" y="128" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">next(g) → 1  (resume)</text>
          <text x="308" y="158" fill="#10b981" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">O(1) RAM lazy stream</text>
        </DiagramFrame>
      );

    case 'py-string-vowel-anagram':
      return (
        <DiagramFrame accent="#38bdf8" title="Character Classifier & Sorted Anagram Test">
          <rect x="22" y="38" width="376" height="58" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="210" y="58" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Scan Each Character (ch.lower())</text>
          <text x="210" y="80" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">in &quot;aeiou&quot; → Vowel  |  isalpha() → Consonant  |  isdigit() → Digit</text>
          <rect x="22" y="108" width="160" height="68" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="102" y="129" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">&quot;Listen&quot; → sorted()</text>
          <text x="102" y="154" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">[&apos;e&apos;,&apos;i&apos;,&apos;l&apos;,&apos;n&apos;,&apos;s&apos;,&apos;t&apos;]</text>
          <text x="208" y="146" fill="#10b981" fontSize="14" fontWeight="bold" textAnchor="middle">==</text>
          <rect x="234" y="108" width="164" height="68" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.3" />
          <text x="316" y="129" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">&quot;Silent&quot; → sorted()</text>
          <text x="316" y="154" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">[&apos;e&apos;,&apos;i&apos;,&apos;l&apos;,&apos;n&apos;,&apos;s&apos;,&apos;t&apos;]</text>
        </DiagramFrame>
      );

    case 'py-insertion-merge-sort':
      return (
        <DiagramFrame accent="#10b981" title="Divide-and-Conquer Merge Sort Tree">
          <rect x="130" y="34" width="160" height="28" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="210" y="52" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[38, 27, 43, 3]</text>
          <path d="M 165 62 L 105 84" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#py-arr-amb)" />
          <path d="M 255 62 L 315 84" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#py-arr-amb)" />
          <rect x="45" y="88" width="120" height="26" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="105" y="105" fill="#facc15" fontSize="10" textAnchor="middle" fontFamily="monospace">[27, 38]</text>
          <rect x="255" y="88" width="120" height="26" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="315" y="105" fill="#facc15" fontSize="10" textAnchor="middle" fontFamily="monospace">[3, 43]</text>
          <path d="M 105 114 L 165 138" stroke="#10b981" strokeWidth="1.7" markerEnd="url(#py-arr-em)" />
          <path d="M 315 114 L 255 138" stroke="#10b981" strokeWidth="1.7" markerEnd="url(#py-arr-em)" />
          <rect x="115" y="142" width="190" height="34" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="210" y="163" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Merged: [3, 27, 38, 43]</text>
        </DiagramFrame>
      );

    case 'py-recursion-basics':
      return (
        <DiagramFrame accent="#a78bfa" title="Recursive Call Stack Push & Base-Case Unwind">
          <rect x="28" y="38" width="175" height="32" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="115" y="58" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="monospace">fib(3) = fib(2)+fib(1)</text>
          <rect x="28" y="78" width="175" height="32" rx="5" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="115" y="98" fill="#c4b5fd" fontSize="10" textAnchor="middle" fontFamily="monospace">fib(2) = fib(1)+fib(0)</text>
          <rect x="28" y="118" width="175" height="32" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="115" y="138" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Base: fib(1)=1, fib(0)=0</text>
          <path d="M 212 134 L 245 134" stroke="#10b981" strokeWidth="2" markerEnd="url(#py-arr-em)" />
          <rect x="250" y="42" width="146" height="122" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="323" y="64" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Stack Rules</text>
          <text x="323" y="92" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">1. Base case stops</text>
          <text x="323" y="112" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">2. Frame per call</text>
          <text x="323" y="134" fill="#f43f5e" fontSize="9" textAnchor="middle" fontFamily="monospace">No base → RecursionError</text>
        </DiagramFrame>
      );

    case 'py-recursion-gcd-hanoi':
      return (
        <DiagramFrame accent="#f59e0b" title="Towers of Hanoi (3 Peg Recursive Transfer)">
          {[
            { label: 'Peg A (Src)', x: 24, disks: true },
            { label: 'Peg B (Aux)', x: 152, disks: false },
            { label: 'Peg C (Dst)', x: 280, disks: false },
          ].map(p => (
            <g key={p.label}>
              <rect x={p.x} y="42" width="116" height="92" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.2" />
              <line x1={p.x + 58} y1="64" x2={p.x + 58} y2="120" stroke="#64748b" strokeWidth="3" />
              <text x={p.x + 58} y="56" fill="#94a3b8" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{p.label}</text>
              {p.disks && (
                <>
                  <rect x={p.x + 40} y="82" width="36" height="10" rx="3" fill="#38bdf8" />
                  <rect x={p.x + 30} y="95" width="56" height="10" rx="3" fill="#f59e0b" />
                  <rect x={p.x + 20} y="108" width="76" height="10" rx="3" fill="#10b981" />
                </>
              )}
            </g>
          ))}
          <rect x="24" y="144" width="372" height="36" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="210" y="166" fill="#facc15" fontSize="9.5" textAnchor="middle" fontFamily="monospace">hanoi(n-1, A→B)  ▶  Disk n: A→C  ▶  hanoi(n-1, B→C)  [2ⁿ-1 moves]</text>
        </DiagramFrame>
      );

    case 'py-regex-validation':
      return (
        <DiagramFrame accent="#38bdf8" title="Regex Engine Token Matching (re.fullmatch)">
          <rect x="24" y="38" width="372" height="36" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="210" y="60" fill="#c4b5fd" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">r&quot;^[6-9]\d{'{'}9{'}'}$&quot;</text>
          <path d="M 110 76 L 85 102" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#py-arr-sky)" />
          <path d="M 270 76 L 295 102" stroke="#10b981" strokeWidth="1.6" markerEnd="url(#py-arr-em)" />
          <rect x="24" y="108" width="168" height="66" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="108" y="129" fill="#a7f3d0" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">&quot;9876543210&quot;</text>
          <text x="108" y="152" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Match ✓ (10 digits)</text>
          <rect x="212" y="108" width="184" height="66" rx="7" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.4" />
          <text x="304" y="129" fill="#fecdd3" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">&quot;1234567890&quot;</text>
          <text x="304" y="152" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">None ✗ (starts 1)</text>
        </DiagramFrame>
      );

    case 'py-exceptions':
      return (
        <DiagramFrame accent="#f43f5e" title="try → except → else → finally Execution Path">
          <rect x="24" y="42" width="110" height="54" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="79" y="64" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">try:</text>
          <text x="79" y="82" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">res = a / b</text>
          <path d="M 136 55 L 178 55" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#py-arr-rose)" />
          <path d="M 136 82 L 178 106" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#py-arr-em)" />
          <rect x="184" y="36" width="116" height="44" rx="6" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.3" />
          <text x="242" y="54" fill="#fecdd3" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">On Error:</text>
          <text x="242" y="70" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">except ZeroDiv</text>
          <rect x="184" y="88" width="116" height="44" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="242" y="106" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">No Error:</text>
          <text x="242" y="122" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">else: runs</text>
          <rect x="24" y="142" width="372" height="38" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="210" y="165" fill="#facc15" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">finally: ALWAYS executes (cleanup)</text>
        </DiagramFrame>
      );

    case 'py-custom-exceptions':
      return (
        <DiagramFrame accent="#f43f5e" title="Raising & Catching Custom Exception Classes">
          <rect x="22" y="38" width="174" height="58" rx="7" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="109" y="58" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Class Hierarchy</text>
          <text x="109" y="80" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">InsufficientBalance(Exception)</text>
          <path d="M 198 67 L 238 67" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#py-arr-rose)" />
          <rect x="244" y="38" width="154" height="58" rx="7" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.4" />
          <text x="321" y="58" fill="#fecdd3" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">amt &gt; balance</text>
          <text x="321" y="80" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">raise CustomError</text>
          <rect x="22" y="114" width="376" height="62" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="210" y="137" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Caller Handler: except InsufficientBalanceError as e:</text>
          <text x="210" y="158" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Catches domain failure cleanly &amp; keeps app alive</text>
        </DiagramFrame>
      );

    case 'py-file-word-count':
      return (
        <DiagramFrame accent="#38bdf8" title="Context Manager File Stream (with open)">
          <rect x="22" y="42" width="112" height="126" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="78" y="62" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">sample.txt</text>
          <text x="78" y="90" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Line 1 text</text>
          <text x="78" y="110" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Line 2 text</text>
          <text x="78" y="130" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Line 3 text</text>
          <path d="M 136 105 L 166 105" stroke="#10b981" strokeWidth="2" markerEnd="url(#py-arr-em)" />
          <rect x="172" y="42" width="118" height="126" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
          <text x="231" y="62" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">with open() as f</text>
          <text x="231" y="92" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">for line in f:</text>
          <text x="231" y="114" fill="#facc15" fontSize="9.5" textAnchor="middle" fontFamily="monospace">O(1) RAM stream</text>
          <text x="231" y="148" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">auto f.close() ✓</text>
          <rect x="302" y="42" width="98" height="126" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="351" y="62" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Counters</text>
          <text x="351" y="92" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Lines: 3</text>
          <text x="351" y="116" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Words: 12</text>
          <text x="351" y="140" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Chars: 84</text>
        </DiagramFrame>
      );

    case 'py-oop-encapsulation-operator':
      return (
        <DiagramFrame accent="#a78bfa" title="@property Guard & __add__ Operator Hook">
          <rect x="20" y="40" width="184" height="136" rx="7" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="112" y="60" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Encapsulation (@property)</text>
          <text x="112" y="88" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">w.balance = -50</text>
          <text x="112" y="112" fill="#f43f5e" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Blocked → ValueError</text>
          <text x="112" y="142" fill="#10b981" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Protects __balance</text>

          <rect x="216" y="40" width="184" height="136" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="308" y="60" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Operator Overloading</text>
          <text x="308" y="90" fill="#facc15" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">v1 + v2</text>
          <text x="308" y="114" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">calls v1.__add__(v2)</text>
          <text x="308" y="144" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">→ Vector(6, 4)</text>
        </DiagramFrame>
      );

    case 'py-oop-multiple-inheritance':
      return (
        <DiagramFrame accent="#10b981" title="Diamond Hierarchy & C3 MRO Order">
          <rect x="155" y="34" width="110" height="28" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="210" y="52" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Device</text>
          <path d="M 180 62 L 115 84" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M 240 62 L 305 84" stroke="#94a3b8" strokeWidth="1.4" />
          <rect x="55" y="84" width="116" height="28" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="113" y="102" fill="#facc15" fontSize="10" textAnchor="middle" fontFamily="monospace">Phone</text>
          <rect x="249" y="84" width="116" height="28" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="307" y="102" fill="#c4b5fd" fontSize="10" textAnchor="middle" fontFamily="monospace">Camera</text>
          <path d="M 113 112 L 180 132" stroke="#10b981" strokeWidth="1.5" />
          <path d="M 307 112 L 240 132" stroke="#10b981" strokeWidth="1.5" />
          <rect x="95" y="132" width="230" height="26" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="210" y="149" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Smartphone(Phone, Camera)</text>
          <text x="210" y="178" fill="#10b981" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">MRO: Smartphone → Phone → Camera → Device → object</text>
        </DiagramFrame>
      );

    case 'py-digit-number-programs':
      return (
        <DiagramFrame accent="#38bdf8" title="Digit Loop: d = n % 10, n //= 10">
          {[
            { n: 1729, d: 9, s: 9 },
            { n: 172, d: 2, s: 11 },
            { n: 17, d: 7, s: 18 },
            { n: 1, d: 1, s: 19 },
          ].map((r, i) => (
            <g key={r.n}>
              <rect x={18 + i * 98} y="38" width="88" height="62" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
              <text x={62 + i * 98} y="56" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">n = {r.n}</text>
              <text x={62 + i * 98} y="74" fill="#facc15" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">digit {r.d}</text>
              <text x={62 + i * 98} y="91" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">sum = {r.s}</text>
            </g>
          ))}
          {[
            ['Perfect', '6 = 1+2+3', '#a78bfa'],
            ['Strong', '145 = 1!+4!+5!', '#f59e0b'],
            ['Harshad', '18 % (1+8) == 0', '#10b981'],
          ].map(([name, ex, color], i) => (
            <g key={name}>
              <rect x={18 + i * 131} y="116" width="122" height="62" rx="7" fill="#0f172a" stroke={color} strokeWidth="1.2" />
              <text x={79 + i * 131} y="138" fill={color} fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{name}</text>
              <text x={79 + i * 131} y="160" fill="#e2e8f0" fontSize="9" textAnchor="middle" fontFamily="monospace">{ex}</text>
            </g>
          ))}
        </DiagramFrame>
      );

    case 'py-modules-random-sys':
      return (
        <DiagramFrame accent="#10b981" title="Modules & the __main__ Check">
          <rect x="150" y="40" width="120" height="58" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.4" />
          <text x="210" y="62" fill="#10b981" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">main.py</text>
          <text x="210" y="82" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">import ...</text>
          {[
            ['import math', 'math.sqrt()', 18, '#38bdf8', 'url(#py-arr-sky)'],
            ['from random import randint', 'randint()', 150, '#f59e0b', 'url(#py-arr-amb)'],
            ['import statistics as st', 'st.mean()', 282, '#a78bfa', 'url(#py-arr-purp)'],
          ].map(([line, use, x, color, marker]) => (
            <g key={line}>
              <rect x={x} y="116" width="120" height="40" rx="6" fill="#0f172a" stroke={color} strokeWidth="1.2" />
              <text x={x + 60} y="132" fill={color} fontSize="7.5" textAnchor="middle" fontFamily="monospace">{line}</text>
              <text x={x + 60} y="148" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">{use}</text>
              <path d={`M ${x + 60} 114 L ${180 + (x - 18) / 132 * 30} 101`} stroke={color} strokeWidth="1.2" markerEnd={marker} />
            </g>
          ))}
          <text x="210" y="176" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">if __name__ == "__main__": main()</text>
          <text x="210" y="188" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">runs when executed, skipped when imported</text>
        </DiagramFrame>
      );

    case 'py-list-duplicates-second-largest':
      return (
        <DiagramFrame accent="#f59e0b" title="List Programs">
          {[78, 92, 65, 92, 88, 65, 70].map((v, i) => {
            const dup = (i === 3 || i === 5);
            return (
              <g key={i}>
                <rect x={30 + i * 52} y="38" width="44" height="26" rx="4" fill={dup ? '#3f1d24' : '#1e293b'} stroke={dup ? '#f43f5e' : '#f59e0b'} strokeWidth="1.2" />
                <text x={52 + i * 52} y="55" fill={dup ? '#fda4af' : '#ffffff'} fontSize="10" textAnchor="middle" fontFamily="monospace">{v}</text>
              </g>
            );
          })}
          <text x="210" y="80" fill="#fda4af" fontSize="9" textAnchor="middle" fontFamily="monospace">repeats are skipped → [78, 92, 65, 88, 70]</text>
          <rect x="18" y="94" width="186" height="56" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
          <text x="111" y="112" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">second largest</text>
          <text x="111" y="128" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">first = 92, second = 88</text>
          <text x="111" y="143" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">skip values equal to first</text>
          <rect x="216" y="94" width="186" height="56" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="309" y="112" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">rotate left by k</text>
          <text x="309" y="128" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">nums[k:] + nums[:k]</text>
          <text x="309" y="143" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">k %= len(nums) first</text>
          <text x="210" y="172" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">list(dict.fromkeys(nums)) keeps order</text>
          <text x="210" y="186" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">set(nums) is fast but loses order</text>
        </DiagramFrame>
      );

    case 'py-stack-queue-linked-list':
      return (
        <DiagramFrame accent="#a78bfa" title="Stack, Queue & Linked List Insert">
          {[30, 20, 10].map((v, i) => (
            <g key={v}>
              <rect x="24" y={38 + i * 26} width="58" height="22" rx="4" fill={i === 0 ? '#4c1d95' : '#1e293b'} stroke="#a78bfa" strokeWidth="1.1" />
              <text x="53" y={53 + i * 26} fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">{v}</text>
            </g>
          ))}
          <text x="53" y="130" fill="#c4b5fd" fontSize="8.5" textAnchor="middle" fontFamily="monospace">pop() top</text>
          <text x="53" y="144" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">LIFO</text>
          {['A', 'B', 'C'].map((v, i) => (
            <g key={v}>
              <rect x={118 + i * 34} y="50" width="30" height="24" rx="4" fill={i === 0 ? '#0c4a6e' : '#1e293b'} stroke="#38bdf8" strokeWidth="1.1" />
              <text x={133 + i * 34} y="66" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">{v}</text>
            </g>
          ))}
          <text x="168" y="94" fill="#38bdf8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">popleft() front</text>
          <text x="168" y="108" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">FIFO (deque)</text>
          {[['1', 250], ['3', 350]].map(([v, x]) => (
            <g key={v}>
              <rect x={x} y="46" width="44" height="26" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="1.2" />
              <text x={x + 22} y="63" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">{v}</text>
            </g>
          ))}
          <rect x="300" y="104" width="44" height="26" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="322" y="121" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">2</text>
          <path d="M 296 59 L 346 59" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3" />
          <path d="M 336 104 L 362 76" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#py-arr-em)" />
          <path d="M 278 76 L 304 102" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#py-arr-amb)" />
          <text x="384" y="96" fill="#10b981" fontSize="8" textAnchor="end" fontFamily="monospace">1st</text>
          <text x="268" y="100" fill="#facc15" fontSize="8" textAnchor="end" fontFamily="monospace">2nd</text>
          <text x="322" y="150" fill="#10b981" fontSize="8.5" textAnchor="middle" fontFamily="monospace">1) node.next = cur.next</text>
          <text x="322" y="164" fill="#facc15" fontSize="8.5" textAnchor="middle" fontFamily="monospace">2) cur.next = node</text>
          <text x="322" y="180" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">wrong order loses node 3</text>
        </DiagramFrame>
      );

    case 'py-csv-json-files':
      return (
        <DiagramFrame accent="#38bdf8" title="CSV vs JSON">
          <rect x="18" y="38" width="186" height="96" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="111" y="56" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">students.csv</text>
          <text x="28" y="76" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">roll,name,branch,marks</text>
          <text x="28" y="92" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">22A01,Ravi,CSE,86</text>
          <text x="28" y="108" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">22A02,Sneha,ECE,91</text>
          <text x="111" y="126" fill="#f43f5e" fontSize="8.5" textAnchor="middle" fontFamily="monospace">marks → "86" (str)</text>
          <rect x="216" y="38" width="186" height="96" rx="7" fill="#1e293b" stroke="#10b981" strokeWidth="1.3" />
          <text x="309" y="56" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">report.json</text>
          <text x="226" y="76" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">{'{'}"year": 2026,</text>
          <text x="226" y="92" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace"> "students": [{'{'}...{'}'}],</text>
          <text x="226" y="108" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace"> "passed": true{'}'}</text>
          <text x="309" y="126" fill="#10b981" fontSize="8.5" textAnchor="middle" fontFamily="monospace">marks → 86 (int)</text>
          <text x="111" y="156" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">DictWriter / DictReader</text>
          <text x="111" y="172" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">open(..., newline="")</text>
          <text x="309" y="156" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">dump / load (file)</text>
          <text x="309" y="172" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">dumps / loads (string)</text>
        </DiagramFrame>
      );

    case 'py-class-static-abstract':
      return (
        <DiagramFrame accent="#a78bfa" title="Three Kinds of Methods & Abstract Classes">
          {[
            ['instance', 'def result(self)', 'one object', '#38bdf8'],
            ['@classmethod', 'def from_string(cls)', 'the class', '#10b981'],
            ['@staticmethod', 'def is_pass(marks)', 'nothing', '#f59e0b'],
          ].map(([kind, sig, gets, color], i) => (
            <g key={kind}>
              <rect x={18 + i * 131} y="38" width="122" height="62" rx="7" fill="#1e293b" stroke={color} strokeWidth="1.2" />
              <text x={79 + i * 131} y="56" fill={color} fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{kind}</text>
              <text x={79 + i * 131} y="74" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="monospace">{sig}</text>
              <text x={79 + i * 131} y="91" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">gets: {gets}</text>
            </g>
          ))}
          <rect x="150" y="112" width="120" height="28" rx="6" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="210" y="130" fill="#c4b5fd" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Shape(ABC): area()</text>
          <path d="M 190 142 L 120 160" stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#py-arr-purp)" />
          <path d="M 230 142 L 300 160" stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#py-arr-purp)" />
          <rect x="60" y="162" width="96" height="24" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="1.1" />
          <text x="108" y="178" fill="#ffffff" fontSize="9" textAnchor="middle" fontFamily="monospace">Circle</text>
          <rect x="264" y="162" width="96" height="24" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="1.1" />
          <text x="312" y="178" fill="#ffffff" fontSize="9" textAnchor="middle" fontFamily="monospace">Rectangle</text>
          <text x="404" y="130" fill="#f43f5e" fontSize="8" textAnchor="end" fontFamily="monospace">Shape() → TypeError</text>
        </DiagramFrame>
      );

    case 'py-multithreading':
      return (
        <DiagramFrame accent="#10b981" title="Threads Overlap While Waiting">
          <text x="18" y="52" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">one by one</text>
          <rect x="96" y="40" width="140" height="18" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="166" y="53" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">notes.pdf</text>
          <rect x="236" y="40" width="140" height="18" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="306" y="53" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">lab.zip</text>
          <text x="400" y="53" fill="#f43f5e" fontSize="8.5" textAnchor="end" fontFamily="monospace">0.4s</text>
          <text x="18" y="82" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">threads</text>
          <rect x="96" y="70" width="140" height="18" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
          <text x="166" y="83" fill="#ffffff" fontSize="8.5" textAnchor="middle" fontFamily="monospace">t1: notes.pdf</text>
          <rect x="96" y="92" width="140" height="18" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
          <text x="166" y="105" fill="#ffffff" fontSize="8.5" textAnchor="middle" fontFamily="monospace">t2: lab.zip</text>
          <text x="262" y="96" fill="#10b981" fontSize="8.5" fontFamily="monospace">0.2s, then join()</text>
          <rect x="18" y="124" width="186" height="56" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="111" y="142" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">with lock:</text>
          <text x="111" y="158" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">counter += 1</text>
          <text x="111" y="172" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">one thread at a time</text>
          <rect x="216" y="124" width="186" height="56" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="309" y="142" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">queue.Queue</text>
          <text x="309" y="158" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">put() → get()</text>
          <text x="309" y="172" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">thread-safe hand-off</text>
        </DiagramFrame>
      );

    case 'py-unittest':
      return (
        <DiagramFrame accent="#10b981" title="unittest: Test, Assert, Report">
          <rect x="18" y="38" width="150" height="104" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="93" y="56" fill="#38bdf8" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">TestGrade(TestCase)</text>
          {['test_top_grade', 'test_boundaries', 'test_invalid_marks'].map((t, i) => (
            <text key={t} x="28" y={78 + i * 20} fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">{t}</text>
          ))}
          <path d="M 172 90 L 200 90" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#py-arr-sky)" />
          <rect x="206" y="38" width="196" height="104" rx="7" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="304" y="56" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">assertions</text>
          <text x="216" y="78" fill="#e2e8f0" fontSize="8" fontFamily="monospace">assertEqual(grade(90), "O")</text>
          <text x="216" y="98" fill="#e2e8f0" fontSize="8" fontFamily="monospace">assertEqual(grade(39), "Fail")</text>
          <text x="216" y="118" fill="#e2e8f0" fontSize="8" fontFamily="monospace">assertRaises(ValueError)</text>
          <rect x="18" y="154" width="384" height="28" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="210" y="172" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Ran 5 tests ... OK   (a failure shows FAIL + the reason)</text>
        </DiagramFrame>
      );

    default:
      return (
        <svg viewBox="0 0 400 160" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 shadow-sm">
          <rect x="20" y="20" width="360" height="120" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="200" y="70" fill="#38bdf8" fontSize="15" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Python Architecture</text>
          <text x="200" y="100" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">Visualizing: {resolvedType}</text>
        </svg>
      );
  }
}
