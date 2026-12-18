function DiagramFrame({ accent = '#f59e0b', title, children }) {
  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm"
    >
      <defs>
        <marker id="ja-arr-amb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
        </marker>
        <marker id="ja-arr-sky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
        </marker>
        <marker id="ja-arr-em" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
        </marker>
        <marker id="ja-arr-purp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#a78bfa" />
        </marker>
        <marker id="ja-arr-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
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
 * High-fidelity SVG diagrams for Java programming concepts.
 */
export function JavaTutorDiagram({ type }) {
  const resolvedType = type || 'java-default';

  switch (resolvedType) {
    case 'java-hello-world':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* Java Source */}
          <rect x="15" y="30" width="115" height="130" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
          <rect x="15" y="30" width="115" height="22" rx="8" fill="#0f172a" />
          <text x="72" y="45" fill="#f59e0b" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Main.java</text>
          <text x="25" y="80" fill="#38bdf8" fontSize="9" fontFamily="monospace">public class</text>
          <text x="25" y="100" fill="#f8fafc" fontSize="9" fontFamily="monospace">Main &#123;</text>
          <text x="25" y="125" fill="#10b981" fontSize="8" fontFamily="monospace">public static</text>
          <text x="25" y="140" fill="#10b981" fontSize="8" fontFamily="monospace">void main()</text>

          {/* javac arrow */}
          <path d="M 135 95 L 165 95" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3" />
          <text x="150" y="85" fill="#f59e0b" fontSize="8" textAnchor="middle" fontWeight="bold">javac</text>

          {/* Bytecode */}
          <rect x="170" y="45" width="105" height="100" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="222" y="68" fill="#facc15" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Main.class</text>
          <text x="180" y="95" fill="#94a3b8" fontSize="9" fontFamily="monospace">CA FE BA BE</text>
          <text x="180" y="115" fill="#38bdf8" fontSize="9" fontFamily="monospace">JVM Bytecode</text>

          {/* JVM arrow */}
          <path d="M 280 95 L 305 95" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="3" />
          <text x="292" y="85" fill="#10b981" fontSize="8" textAnchor="middle" fontWeight="bold">JVM</text>

          {/* Output */}
          <rect x="310" y="30" width="95" height="130" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <text x="357" y="55" fill="#10b981" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Console</text>
          <text x="320" y="95" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace">Hello,</text>
          <text x="320" y="115" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace">Java!</text>
          <text x="320" y="145" fill="#64748b" fontSize="8" fontFamily="monospace">exit 0</text>
        </svg>
      );

    case 'java-types':
    case 'java-variables-types':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* Stack Memory */}
          <rect x="25" y="25" width="170" height="150" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
          <rect x="25" y="25" width="170" height="28" rx="8" fill="#1e3a8a" />
          <text x="110" y="44" fill="#93c5fd" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Stack (Primitives)</text>
          <text x="35" y="75" fill="#f8fafc" fontSize="10" fontFamily="monospace">int age = 21 (32-bit)</text>
          <text x="35" y="100" fill="#f8fafc" fontSize="10" fontFamily="monospace">double pi = 3.1415</text>
          <text x="35" y="125" fill="#f8fafc" fontSize="10" fontFamily="monospace">boolean ok = true</text>
          <text x="35" y="150" fill="#facc15" fontSize="10" fontFamily="monospace">String ref = 0x4A &#8594;</text>

          {/* Pointer Arrow */}
          <path d="M 180 148 L 225 105" fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="3" />

          {/* Heap Memory */}
          <rect x="230" y="25" width="170" height="150" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
          <rect x="230" y="25" width="170" height="28" rx="8" fill="#064e3b" />
          <text x="315" y="44" fill="#a7f3d0" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Heap (Objects)</text>
          <rect x="245" y="70" width="140" height="50" rx="6" fill="#0f172a" stroke="#facc15" strokeWidth="1" />
          <text x="255" y="90" fill="#94a3b8" fontSize="9" fontFamily="monospace">String [0x4A]</text>
          <text x="255" y="110" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">"Hello Java"</text>
          <text x="245" y="150" fill="#64748b" fontSize="9" fontFamily="monospace">Garbage Collected</text>
        </svg>
      );

    case 'java-conditionals':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* Java Condition check */}
          <rect x="130" y="25" width="160" height="40" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
          <text x="210" y="50" fill="#facc15" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">boolean (score &gt;= 90)</text>

          {/* True Branch */}
          <path d="M 290 45 L 340 45 L 340 95" fill="none" stroke="#10b981" strokeWidth="2" />
          <text x="315" y="38" fill="#10b981" fontSize="10" fontWeight="bold">true</text>
          <rect x="280" y="95" width="120" height="60" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
          <text x="340" y="120" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">grade = 'A';</text>
          <text x="340" y="140" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="monospace">executes block</text>

          {/* False Branch */}
          <path d="M 130 45 L 80 45 L 80 95" fill="none" stroke="#ef4444" strokeWidth="2" />
          <text x="100" y="38" fill="#ef4444" fontSize="10" fontWeight="bold">false</text>
          <rect x="20" y="95" width="120" height="60" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1" />
          <text x="80" y="120" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">else if / else</text>
          <text x="80" y="140" fill="#fca5a5" fontSize="9" textAnchor="middle" fontFamily="monospace">next condition</text>
        </svg>
      );

    case 'java-loops':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          <text x="210" y="35" fill="#f8fafc" fontSize="12" textAnchor="middle" fontFamily="monospace">int[] arr = &#123;10, 20, 30, 40&#125;; (length = 4)</text>

          {/* Array visual cells */}
          {[10, 20, 30, 40].map((val, idx) => (
            <g key={val}>
              <rect x={50 + idx * 80} y="55" width="70" height="60" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
              <text x={85 + idx * 80} y="80" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">index [{idx}]</text>
              <text x={85 + idx * 80} y="103" fill="#ffffff" fontSize="15" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{val}</text>
            </g>
          ))}

          {/* Loop Pointer */}
          <rect x="50" y="130" width="310" height="40" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
          <text x="205" y="155" fill="#10b981" fontSize="11" textAnchor="middle" fontFamily="monospace">for (int n : arr) &#8594; visits [0] to [length - 1]</text>
        </svg>
      );

    case 'java-oop':
    case 'java-classes-objects':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          {/* Class definition */}
          <rect x="20" y="25" width="165" height="150" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
          <rect x="20" y="25" width="165" height="28" rx="8" fill="#78350f" />
          <text x="102" y="44" fill="#fef3c7" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">class Book</text>
          <text x="30" y="75" fill="#facc15" fontSize="10" fontFamily="monospace">private String title;</text>
          <text x="30" y="95" fill="#facc15" fontSize="10" fontFamily="monospace">private double price;</text>
          <text x="30" y="125" fill="#38bdf8" fontSize="9" fontFamily="monospace">public Book(...) &#123;&#125;</text>
          <text x="30" y="145" fill="#10b981" fontSize="9" fontFamily="monospace">public void print() &#123;&#125;</text>

          {/* new keyword arrow */}
          <path d="M 190 95 L 235 95" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3" />
          <text x="212" y="85" fill="#f59e0b" fontSize="9" textAnchor="middle" fontWeight="bold">new</text>

          {/* Instantiated Object on Heap */}
          <rect x="240" y="30" width="160" height="135" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <rect x="240" y="30" width="160" height="26" rx="8" fill="#064e3b" />
          <text x="320" y="48" fill="#a7f3d0" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Heap Instance #1</text>
          <text x="250" y="80" fill="#94a3b8" fontSize="10" fontFamily="monospace">title: "Clean Code"</text>
          <text x="250" y="105" fill="#94a3b8" fontSize="10" fontFamily="monospace">price: 34.99</text>
          <text x="250" y="140" fill="#10b981" fontSize="9" fontFamily="monospace">&#10003; Memory allocated</text>
        </svg>
      );

    case 'java-operators':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          <rect x="25" y="25" width="170" height="65" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="110" y="48" fill="#93c5fd" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Integer Division</text>
          <text x="110" y="70" fill="#f8fafc" fontSize="11" textAnchor="middle" fontFamily="monospace">7 / 2 = 3 (Truncated)</text>

          <rect x="225" y="25" width="170" height="65" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
          <text x="310" y="48" fill="#a7f3d0" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Floating Division</text>
          <text x="310" y="70" fill="#f8fafc" fontSize="11" textAnchor="middle" fontFamily="monospace">(double) 7 / 2 = 3.5</text>

          <rect x="25" y="105" width="370" height="65" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="210" y="128" fill="#facc15" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Modulo Operator (%)</text>
          <text x="210" y="150" fill="#f8fafc" fontSize="11" textAnchor="middle" fontFamily="monospace">7 % 2 = 1 (Remainder) | 18 % 4 = 2</text>
        </svg>
      );

    case 'java-methods':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 shadow-sm">
          <rect x="30" y="30" width="100" height="140" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
          <rect x="30" y="30" width="100" height="24" rx="8" fill="#1e3a8a" />
          <text x="80" y="46" fill="#93c5fd" fontSize="9" textAnchor="middle" fontWeight="bold" fontFamily="monospace">Caller</text>
          <text x="80" y="80" fill="#f8fafc" fontSize="9" textAnchor="middle" fontFamily="monospace">int a = 12;</text>
          <text x="80" y="100" fill="#f8fafc" fontSize="9" textAnchor="middle" fontFamily="monospace">int b = 8;</text>
          <text x="80" y="130" fill="#facc15" fontSize="8" textAnchor="middle" fontFamily="monospace">gcd(a, b);</text>

          {/* Call arrow */}
          <path d="M 130 85 L 180 85" fill="none" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="155" y="78" fill="#f59e0b" fontSize="8" textAnchor="middle">params</text>

          {/* Method Stack frame */}
          <rect x="180" y="30" width="120" height="140" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
          <rect x="180" y="30" width="120" height="24" rx="8" fill="#064e3b" />
          <text x="240" y="46" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontWeight="bold" fontFamily="monospace">calculateGCD()</text>
          <text x="240" y="80" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">Stack Frame</text>
          <text x="240" y="105" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="monospace">while (b != 0)</text>
          <text x="240" y="145" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">return a = 4</text>

          {/* Return arrow */}
          <path d="M 180 135 L 130 135" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="3" />
          <text x="155" y="148" fill="#10b981" fontSize="8" textAnchor="middle">return</text>

          {/* Result card */}
          <rect x="315" y="55" width="85" height="90" rx="6" fill="#1e293b" stroke="#facc15" strokeWidth="1" />
          <text x="357" y="85" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">Result</text>
          <text x="357" y="115" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="monospace">4</text>
        </svg>
      );

    case 'java-scanner-quadratic':
      return (
        <DiagramFrame accent="#f59e0b" title="Scanner Stream & Quadratic Discriminant Tree">
          <rect x="20" y="40" width="122" height="54" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="81" y="59" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Scanner sc</text>
          <text x="81" y="80" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">a=1, b=-5, c=6</text>
          <path d="M 144 67 L 176 67" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#ja-arr-amb)" />
          <rect x="182" y="40" width="218" height="54" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="291" y="59" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">D = b² - 4ac</text>
          <text x="291" y="80" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">25 - 24 = 1.0 (D &gt; 0)</text>
          <rect x="20" y="112" width="118" height="62" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="79" y="134" fill="#a7f3d0" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">D &gt; 0</text>
          <text x="79" y="154" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">2 Real Roots</text>
          <rect x="150" y="112" width="118" height="62" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="209" y="134" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">D == 0</text>
          <text x="209" y="154" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Equal Roots</text>
          <rect x="280" y="112" width="120" height="62" rx="6" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.3" />
          <text x="340" y="134" fill="#fecdd3" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">D &lt; 0</text>
          <text x="340" y="154" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Complex a ± bi</text>
        </DiagramFrame>
      );

    case 'java-even-leap-largest':
      return (
        <DiagramFrame accent="#10b981" title="Strict Java Boolean Logic & Ternary Branching">
          <rect x="22" y="38" width="376" height="44" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="210" y="56" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Ternary: (num % 2 == 0) ? &quot;Even&quot; : &quot;Odd&quot;</text>
          <text x="210" y="73" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">Java rejects int inside if() — must evaluate to boolean</text>
          <rect x="22" y="96" width="182" height="80" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.3" />
          <text x="113" y="117" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Leap Year Formula</text>
          <text x="113" y="139" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">yr%400==0 ||</text>
          <text x="113" y="156" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">(yr%4==0 &amp;&amp; yr%100!=0)</text>
          <rect x="216" y="96" width="182" height="80" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="307" y="117" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Largest of Three</text>
          <text x="307" y="139" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">a=42, b=78, c=56</text>
          <text x="307" y="158" fill="#10b981" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">max = 78 ✓</text>
        </DiagramFrame>
      );

    case 'java-prime-fibonacci':
      return (
        <DiagramFrame accent="#38bdf8" title="√n Prime Check & 64-Bit long Fibonacci State">
          <rect x="22" y="38" width="182" height="138" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="113" y="58" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Prime Loop (d*d &lt;= n)</text>
          <text x="113" y="84" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">n &lt; 2 → false</text>
          <text x="113" y="106" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">n % d == 0 → false</text>
          <text x="113" y="130" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">else → Prime ✓</text>
          <text x="113" y="158" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">O(√N) time complexity</text>
          <rect x="216" y="38" width="182" height="138" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="307" y="58" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Iterative long Fib</text>
          <text x="307" y="84" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">next = a + b</text>
          <text x="307" y="106" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">a = b; b = next</text>
          <text x="307" y="132" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">0, 1, 1, 2, 3, 5, 8</text>
          <text x="307" y="158" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">long prevents int overflow</text>
        </DiagramFrame>
      );

    case 'java-palindrome-armstrong':
      return (
        <DiagramFrame accent="#f59e0b" title="Integer Division & Modulo Digit Loop">
          <rect x="22" y="40" width="112" height="62" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="78" y="59" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">int t = 153</text>
          <text x="78" y="84" fill="#ffffff" fontSize="15" fontWeight="bold" textAnchor="middle" fontFamily="monospace">t % 10 = 3</text>
          <path d="M 136 71 L 166 71" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#ja-arr-amb)" />
          <rect x="172" y="40" width="112" height="62" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="228" y="59" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">Step Next Digit</text>
          <text x="228" y="84" fill="#facc15" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">t /= 10 → 15</text>
          <path d="M 286 71 L 310 71" stroke="#10b981" strokeWidth="2" markerEnd="url(#ja-arr-em)" />
          <rect x="314" y="40" width="86" height="62" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="357" y="59" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="monospace">Result</text>
          <text x="357" y="84" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">153 == sum</text>
          <rect x="22" y="118" width="378" height="58" rx="7" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.2" />
          <text x="211" y="140" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Palindrome Reverse: rev = rev * 10 + (t % 10)</text>
          <text x="211" y="160" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">121 → rev 1 → 12 → 121 (Palindrome ✓)</text>
        </DiagramFrame>
      );

    case 'java-patterns-nested-loops':
      return (
        <DiagramFrame accent="#a78bfa" title="Nested Row × Column Pattern Matrix">
          <rect x="22" y="38" width="180" height="138" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="112" y="56" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Star Pyramid</text>
          <text x="112" y="80" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">   *</text>
          <text x="112" y="98" fill="#cbd5e1" fontSize="11" textAnchor="middle" fontFamily="monospace">  ***</text>
          <text x="112" y="116" fill="#f8fafc" fontSize="11" textAnchor="middle" fontFamily="monospace"> *****</text>
          <text x="112" y="134" fill="#facc15" fontSize="11" textAnchor="middle" fontFamily="monospace">*******</text>
          <text x="112" y="162" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">stars = 2*r - 1</text>

          <rect x="218" y="38" width="180" height="138" rx="7" fill="#1e293b" stroke="#10b981" strokeWidth="1.3" />
          <text x="308" y="56" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Floyd&apos;s Triangle</text>
          <text x="246" y="80" fill="#f8fafc" fontSize="10.5" fontFamily="monospace"> 1</text>
          <text x="246" y="98" fill="#f8fafc" fontSize="10.5" fontFamily="monospace"> 2  3</text>
          <text x="246" y="116" fill="#f8fafc" fontSize="10.5" fontFamily="monospace"> 4  5  6</text>
          <text x="246" y="134" fill="#10b981" fontSize="10.5" fontFamily="monospace"> 7  8  9 10</text>
          <text x="308" y="162" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">num++ across rows</text>
        </DiagramFrame>
      );

    case 'java-method-overloading':
      return (
        <DiagramFrame accent="#38bdf8" title="Compile-Time Signature Resolution & Varargs (...)">
          <rect x="20" y="38" width="134" height="138" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="87" y="58" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Calls in main()</text>
          <text x="87" y="86" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">area(5.0)</text>
          <text x="87" y="114" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">area(6, 4)</text>
          <text x="87" y="146" fill="#facc15" fontSize="9.5" textAnchor="middle" fontFamily="monospace">sumAll(1,2,3)</text>
          <path d="M 158 82 L 200 62" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#ja-arr-sky)" />
          <path d="M 158 110 L 200 110" stroke="#10b981" strokeWidth="1.6" markerEnd="url(#ja-arr-em)" />
          <path d="M 158 142 L 200 152" stroke="#f59e0b" strokeWidth="1.6" markerEnd="url(#ja-arr-amb)" />
          <rect x="206" y="40" width="194" height="38" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="303" y="63" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">double area(double r)</text>
          <rect x="206" y="88" width="194" height="38" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
          <text x="303" y="111" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">int area(int l, int w)</text>
          <rect x="206" y="136" width="194" height="38" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="303" y="159" fill="#facc15" fontSize="9.5" textAnchor="middle" fontFamily="monospace">int sumAll(int... nums[])</text>
        </DiagramFrame>
      );

    case 'java-array-search-sort':
      return (
        <DiagramFrame accent="#10b981" title="Binary Search Halving on Sorted int[]">
          {[11, 12, 22, 25, 64].map((v, i) => (
            <g key={i}>
              <rect x={30 + i * 74} y="44" width="66" height="54" rx="6" fill="#1e293b" stroke={i === 3 ? '#10b981' : (i === 2 ? '#f59e0b' : '#38bdf8')} strokeWidth="1.5" />
              <text x={63 + i * 74} y="62" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">idx {i}</text>
              <text x={63 + i * 74} y="84" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{v}</text>
            </g>
          ))}
          <text x="210" y="118" fill="#facc15" fontSize="9.5" textAnchor="middle" fontFamily="monospace">mid = low + (high - low) / 2   →   key = 25 &gt; a[2]=22 → go RIGHT</text>
          <rect x="30" y="132" width="360" height="44" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="210" y="158" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Found 25 at index [3] in O(log N) steps</text>
        </DiagramFrame>
      );

    case 'java-matrix-multiplication':
      return (
        <DiagramFrame accent="#38bdf8" title="2D int[][] Matrix Multiply: C[i][j] += A[i][k] * B[k][j]">
          <rect x="22" y="42" width="110" height="78" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="77" y="61" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">A (2 × 3)</text>
          <text x="77" y="86" fill="#facc15" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[1  2  3]</text>
          <text x="77" y="104" fill="#94a3b8" fontSize="10.5" textAnchor="middle" fontFamily="monospace">[4  5  6]</text>
          <text x="144" y="85" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle">×</text>
          <rect x="156" y="42" width="102" height="78" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="207" y="61" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">B (3 × 2)</text>
          <text x="207" y="82" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">[ 7   8]</text>
          <text x="207" y="96" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">[ 9  10]</text>
          <text x="207" y="110" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">[11  12]</text>
          <path d="M 262 81 L 288 81" stroke="#10b981" strokeWidth="2" markerEnd="url(#ja-arr-em)" />
          <rect x="292" y="42" width="108" height="78" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="346" y="61" fill="#a7f3d0" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">C (2 × 2)</text>
          <text x="346" y="86" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[ 58  64]</text>
          <text x="346" y="106" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">[139 154]</text>
          <rect x="22" y="134" width="378" height="42" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="211" y="159" fill="#e2e8f0" fontSize="10" textAnchor="middle" fontFamily="monospace">Condition: A[0].length == B.length (3 == 3 ✓)</text>
        </DiagramFrame>
      );

    case 'java-string-tokenizer-palindrome':
      return (
        <DiagramFrame accent="#a78bfa" title="StringTokenizer Splitting & Two-Pointer Check">
          <rect x="22" y="38" width="376" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="210" y="60" fill="#f8fafc" fontSize="10" textAnchor="middle" fontFamily="monospace">new StringTokenizer(&quot;12 25 38 45&quot;) → &quot;12&quot;, &quot;25&quot;, &quot;38&quot;, &quot;45&quot;</text>
          <rect x="22" y="88" width="182" height="86" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.3" />
          <text x="113" y="109" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Two-Pointer Palindrome</text>
          <text x="113" y="134" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">m  a  d  a  m</text>
          <text x="113" y="156" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">l →        ← r</text>
          <rect x="216" y="88" width="182" height="86" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="307" y="109" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">char[] Anagram Sort</text>
          <text x="307" y="134" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Arrays.sort(ca)</text>
          <text x="307" y="156" fill="#10b981" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Arrays.equals(ca, cb)</text>
        </DiagramFrame>
      );

    case 'java-constructors-this-static':
      return (
        <DiagramFrame accent="#f59e0b" title="Constructor Chaining this(...) & Shared static Field">
          <rect x="22" y="38" width="170" height="136" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="107" y="57" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Instance Memory</text>
          <text x="107" y="82" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Student() ──▶ this(name,0)</text>
          <text x="107" y="108" fill="#38bdf8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">this.name = name;</text>
          <text x="107" y="132" fill="#38bdf8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">this.roll = roll;</text>
          <text x="107" y="158" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Unique copy per object</text>
          <path d="M 196 106 L 228 106" stroke="#10b981" strokeWidth="2" markerEnd="url(#ja-arr-em)" />
          <rect x="234" y="38" width="166" height="136" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
          <text x="317" y="57" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Class Area (static)</text>
          <text x="317" y="92" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">count = 3</text>
          <text x="317" y="122" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Shared across s1, s2, s3</text>
          <text x="317" y="152" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">Student.getCount()</text>
        </DiagramFrame>
      );

    case 'java-method-overriding-super':
      return (
        <DiagramFrame accent="#a78bfa" title="Runtime Polymorphism & Dynamic Method Dispatch">
          <rect x="22" y="38" width="166" height="58" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="105" y="58" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Employee e</text>
          <text x="105" y="79" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">e = new Manager(...)</text>
          <path d="M 190 67 L 232 67" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#ja-arr-purp)" />
          <rect x="238" y="38" width="160" height="58" rx="7" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="318" y="58" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">JVM Runtime Dispatch</text>
          <text x="318" y="79" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Calls Manager.totalPay()</text>
          <rect x="22" y="114" width="376" height="62" rx="7" fill="#1e293b" stroke="#10b981" strokeWidth="1.3" />
          <text x="210" y="137" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Inside Manager: super.totalPay() + bonus</text>
          <text x="210" y="158" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">super reuses parent calculation instead of duplicating logic</text>
        </DiagramFrame>
      );

    case 'java-abstract-shape-area':
      return (
        <DiagramFrame accent="#f59e0b" title="Abstract Class Shape Hierarchy">
          <rect x="115" y="34" width="190" height="44" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4" />
          <text x="210" y="52" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">abstract class Shape</text>
          <text x="210" y="69" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">abstract void printArea();</text>
          <path d="M 155 78 L 76 108" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#ja-arr-sky)" />
          <path d="M 210 78 L 210 108" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#ja-arr-em)" />
          <path d="M 265 78 L 344 108" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#ja-arr-purp)" />
          <rect x="20" y="112" width="114" height="62" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="77" y="134" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Rectangle</text>
          <text x="77" y="156" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">dim1 * dim2</text>
          <rect x="153" y="112" width="114" height="62" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.3" />
          <text x="210" y="134" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Triangle</text>
          <text x="210" y="156" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">0.5 * b * h</text>
          <rect x="286" y="112" width="114" height="62" rx="6" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="343" y="134" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Circle</text>
          <text x="343" y="156" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">π * r * r</text>
        </DiagramFrame>
      );

    case 'java-final-nested-enums':
      return (
        <DiagramFrame accent="#f43f5e" title="final Restrictions & Type-Safe Java Enums">
          <rect x="20" y="40" width="184" height="136" rx="7" fill="#1e293b" stroke="#f43f5e" strokeWidth="1.4" />
          <text x="112" y="60" fill="#fb7185" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">final Guarantees</text>
          <text x="112" y="88" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">final var → No Reassign</text>
          <text x="112" y="114" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">final method → No Override</text>
          <text x="112" y="140" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">final class → No Subclass</text>
          <text x="112" y="164" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">(e.g. java.lang.String)</text>
          <rect x="216" y="40" width="184" height="136" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
          <text x="308" y="60" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">enum Priority</text>
          <text x="308" y="90" fill="#cbd5e1" fontSize="10" textAnchor="middle" fontFamily="monospace">LOW(1, &quot;Routine&quot;)</text>
          <text x="308" y="115" fill="#facc15" fontSize="10" textAnchor="middle" fontFamily="monospace">MEDIUM(2, &quot;Normal&quot;)</text>
          <text x="308" y="140" fill="#f43f5e" fontSize="10" textAnchor="middle" fontFamily="monospace">HIGH(3, &quot;Urgent&quot;)</text>
          <text x="308" y="164" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Compile-time safe constants</text>
        </DiagramFrame>
      );

    case 'java-exceptions-try-catch':
      return (
        <DiagramFrame accent="#f43f5e" title="Java try-catch-finally Flow">
          <rect x="22" y="42" width="122" height="58" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="83" y="63" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">try {'{ ... }'}</text>
          <text x="83" y="84" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">int x = a / 0;</text>
          <path d="M 146 66 L 194 66" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#ja-arr-rose)" />
          <rect x="200" y="42" width="198" height="58" rx="7" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.4" />
          <text x="299" y="63" fill="#fecdd3" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">catch (ArithmeticException e)</text>
          <text x="299" y="84" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Recovers cleanly without JVM crash</text>
          <rect x="22" y="118" width="376" height="56" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="210" y="142" fill="#facc15" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">finally {'{ cleanup(); }'}</text>
          <text x="210" y="161" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Always executes whether try succeeded or threw</text>
        </DiagramFrame>
      );

    case 'java-custom-exception':
      return (
        <DiagramFrame accent="#f43f5e" title="Exception Hierarchy: Checked throws & Custom Class">
          <rect x="135" y="34" width="150" height="28" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="210" y="52" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Throwable</text>
          <path d="M 210 62 L 210 78" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#ja-arr-sky)" />
          <rect x="115" y="80" width="190" height="28" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="210" y="98" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Exception (Checked)</text>
          <path d="M 210 108 L 210 124" stroke="#f43f5e" strokeWidth="1.5" markerEnd="url(#ja-arr-rose)" />
          <rect x="45" y="128" width="330" height="48" rx="7" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.4" />
          <text x="210" y="148" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">InsufficientFundsException extends Exception</text>
          <text x="210" y="165" fill="#fecdd3" fontSize="9" textAnchor="middle" fontFamily="monospace">Method declares `throws`; caller catches or propagates</text>
        </DiagramFrame>
      );

    case 'java-multithreading-sync':
      return (
        <DiagramFrame accent="#38bdf8" title="Concurrent Threads & synchronized Monitor Lock">
          <rect x="20" y="38" width="136" height="58" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="88" y="59" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">EvenThread</text>
          <text x="88" y="79" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">t1.start() ▶ n²</text>
          <rect x="20" y="112" width="136" height="58" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="88" y="133" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">OddThread</text>
          <text x="88" y="153" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">t2.start() ▶ n³</text>
          <path d="M 160 67 L 214 96" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#ja-arr-sky)" />
          <path d="M 160 141 L 214 112" stroke="#a78bfa" strokeWidth="1.8" markerEnd="url(#ja-arr-purp)" />
          <rect x="220" y="52" width="178" height="106" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
          <text x="309" y="76" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">synchronized Lock</text>
          <text x="309" y="102" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Only 1 thread modifies</text>
          <text x="309" y="118" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">`count` at a time</text>
          <text x="309" y="144" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">join() awaits both ✓</text>
        </DiagramFrame>
      );

    case 'java-file-io-word-count':
      return (
        <DiagramFrame accent="#10b981" title="try-with-resources BufferedReader Stream">
          <rect x="20" y="42" width="112" height="128" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="76" y="62" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">File (.txt)</text>
          <text x="76" y="92" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Line 1 bytes</text>
          <text x="76" y="114" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Line 2 bytes</text>
          <text x="76" y="136" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">EOF → null</text>
          <path d="M 134 106 L 164 106" stroke="#10b981" strokeWidth="2" markerEnd="url(#ja-arr-em)" />
          <rect x="170" y="42" width="128" height="128" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
          <text x="234" y="62" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">try(BufferedReader)</text>
          <text x="234" y="94" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">br.readLine()</text>
          <text x="234" y="118" fill="#facc15" fontSize="9.5" textAnchor="middle" fontFamily="monospace">AutoCloseable</text>
          <text x="234" y="148" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">auto closes stream ✓</text>
          <rect x="310" y="42" width="90" height="128" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="355" y="62" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Stats</text>
          <text x="355" y="94" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Lines: 3</text>
          <text x="355" y="118" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Words: 12</text>
          <text x="355" y="142" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Chars: 80</text>
        </DiagramFrame>
      );

    case 'java-arraylist-collections':
      return (
        <DiagramFrame accent="#38bdf8" title="ArrayList Dynamic Backing Array Growth">
          {[10, 25, 40, '·'].map((v, i) => (
            <g key={i}>
              <rect x={30 + i * 54} y="48" width="48" height="46" rx="5" fill="#1e293b" stroke={i === 3 ? '#64748b' : '#38bdf8'} strokeDasharray={i === 3 ? '3' : undefined} strokeWidth="1.4" />
              <text x={54 + i * 54} y="76" fill={i === 3 ? '#64748b' : '#ffffff'} fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{v}</text>
            </g>
          ))}
          <path d="M 250 71 L 284 71" stroke="#10b981" strokeWidth="2" markerEnd="url(#ja-arr-em)" />
          <rect x="290" y="42" width="110" height="58" rx="7" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="345" y="64" fill="#a7f3d0" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Auto Resize</text>
          <text x="345" y="84" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">1.5× Capacity</text>
          <rect x="26" y="116" width="370" height="58" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="211" y="138" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ArrayList&lt;Integer&gt;: O(1) get(idx) | Amortized O(1) add()</text>
          <text x="211" y="158" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Boxed wrapper types (Integer) allow dynamic resizing</text>
        </DiagramFrame>
      );

    case 'java-doubly-linked-list':
      return (
        <DiagramFrame accent="#a78bfa" title="Doubly Linked List: Bidirectional prev ↔ next Links">
          {[10, 20, 30].map((v, idx) => (
            <g key={v}>
              <rect x={28 + idx * 134} y="54" width="96" height="54" rx="7" fill="#1e293b" stroke={idx === 1 ? '#f59e0b' : '#38bdf8'} strokeWidth="1.5" />
              <text x={76 + idx * 134} y="73" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">{idx === 0 ? 'head' : idx === 2 ? 'tail' : 'cur'}</text>
              <text x={76 + idx * 134} y="96" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">[{v}]</text>
              {idx < 2 && (
                <>
                  <path d={`M ${126 + idx * 134} 74 L ${158 + idx * 134} 74`} stroke="#10b981" strokeWidth="1.6" markerEnd="url(#ja-arr-em)" />
                  <path d={`M ${158 + idx * 134} 90 L ${126 + idx * 134} 90`} stroke="#a78bfa" strokeWidth="1.6" markerEnd="url(#ja-arr-purp)" />
                </>
              )}
            </g>
          ))}
          <rect x="26" y="126" width="370" height="50" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
          <text x="211" y="147" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Unlink cur(20): cur.prev.next = cur.next &amp; cur.next.prev = cur.prev</text>
          <text x="211" y="164" fill="#94a3b8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">10 ↔ 30 in O(1) pointer updates</text>
        </DiagramFrame>
      );

    case 'java-hashmap':
      return (
        <DiagramFrame accent="#f59e0b" title="HashMap&lt;K, V&gt;: hashCode() → Bucket O(1) Lookup">
          <rect x="22" y="42" width="118" height="128" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="81" y="62" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Keys</text>
          <text x="81" y="92" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">&quot;Aarav&quot;</text>
          <text x="81" y="120" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">&quot;Diya&quot;</text>
          <text x="81" y="148" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">&quot;Kiran&quot;</text>
          <path d="M 142 88 L 194 88" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#ja-arr-amb)" />
          <path d="M 142 116 L 194 116" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#ja-arr-amb)" />
          <path d="M 142 144 L 194 144" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#ja-arr-amb)" />
          <text x="168" y="76" fill="#facc15" fontSize="8.5" textAnchor="middle" fontFamily="monospace">hash()</text>
          <rect x="200" y="42" width="198" height="128" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
          <text x="299" y="62" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Buckets [Key → Value]</text>
          <text x="299" y="92" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">[2] &quot;Aarav&quot; → 95</text>
          <text x="299" y="120" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">[5] &quot;Diya&quot;  → 88</text>
          <text x="299" y="148" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontFamily="monospace">[7] &quot;Kiran&quot; → 92</text>
        </DiagramFrame>
      );

    case 'java-hashset-treemap-sort':
      return (
        <DiagramFrame accent="#10b981" title="HashSet Uniqueness, TreeMap & Comparable&lt;T&gt;">
          <rect x="20" y="40" width="176" height="62" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="108" y="60" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">HashSet&lt;String&gt;</text>
          <text x="108" y="83" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">[CSE, IT, CSE] → &#123;CSE, IT&#125;</text>
          <rect x="210" y="40" width="190" height="62" rx="7" fill="#1e293b" stroke="#10b981" strokeWidth="1.3" />
          <text x="305" y="60" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">TreeMap (Sorted Keys)</text>
          <text x="305" y="83" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">C=80, Java=55, Python=40</text>
          <rect x="20" y="114" width="380" height="62" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="210" y="136" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Comparable&lt;Student&gt;: Collections.sort(list)</text>
          <text x="210" y="158" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Ananya (95) → Diya (95) → Rohan (88)</text>
        </DiagramFrame>
      );

    case 'java-generics-stack':
      return (
        <DiagramFrame accent="#a78bfa" title="Generic Pair&lt;K,V&gt; & Stack Bracket Matcher">
          <rect x="22" y="40" width="154" height="136" rx="7" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="99" y="60" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ArrayDeque Stack</text>
          <rect x="48" y="74" width="102" height="24" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1.2" />
          <text x="99" y="90" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">top: &apos;(&apos;</text>
          <rect x="48" y="104" width="102" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="99" y="120" fill="#cbd5e1" fontSize="11" textAnchor="middle" fontFamily="monospace">&apos;[&apos;</text>
          <rect x="48" y="134" width="102" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="99" y="150" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">&apos;&#123;&apos;</text>
          <path d="M 180 86 L 216 86" stroke="#10b981" strokeWidth="2" markerEnd="url(#ja-arr-em)" />
          <rect x="222" y="40" width="176" height="136" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="310" y="60" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">LIFO Bracket Match</text>
          <text x="310" y="90" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">On &apos;)&apos; → pop &apos;(&apos; ✓</text>
          <text x="310" y="114" fill="#f8fafc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">End: stack.isEmpty()</text>
          <text x="310" y="148" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">Generics use &lt;Character&gt;</text>
        </DiagramFrame>
      );

    case 'java-recursion':
      return (
        <DiagramFrame accent="#a78bfa" title="JVM Call Stack Frames & Unwinding">
          <rect x="24" y="40" width="180" height="32" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="114" y="60" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="monospace">fib(3) → fib(2) + fib(1)</text>
          <rect x="24" y="80" width="180" height="32" rx="5" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="114" y="100" fill="#c4b5fd" fontSize="10" textAnchor="middle" fontFamily="monospace">fib(2) → fib(1) + fib(0)</text>
          <rect x="24" y="120" width="180" height="32" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1.4" />
          <text x="114" y="140" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Base: fib(1)=1, fib(0)=0</text>
          <path d="M 210 136 L 244 136" stroke="#10b981" strokeWidth="2" markerEnd="url(#ja-arr-em)" />
          <rect x="250" y="40" width="148" height="132" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="324" y="62" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Stack Invariant</text>
          <text x="324" y="92" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Base case stops calls</text>
          <text x="324" y="114" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Frames unwind cleanly</text>
          <text x="324" y="142" fill="#f43f5e" fontSize="8.5" textAnchor="middle" fontFamily="monospace">No base → StackOverflowError</text>
        </DiagramFrame>
      );

    case 'java-lambda-streams':
      return (
        <DiagramFrame accent="#38bdf8" title="Java Streams API Lazy Pipeline">
          <rect x="18" y="46" width="90" height="62" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="63" y="67" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">marks.stream()</text>
          <text x="63" y="88" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">[38,85,72,94]</text>
          <path d="M 110 77 L 128 77" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#ja-arr-amb)" />
          <rect x="132" y="46" width="88" height="62" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="176" y="67" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">.filter(≥40)</text>
          <text x="176" y="88" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">[85, 72, 94]</text>
          <path d="M 222 77 L 240 77" stroke="#a78bfa" strokeWidth="1.8" markerEnd="url(#ja-arr-purp)" />
          <rect x="244" y="46" width="76" height="62" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="282" y="67" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">.sorted()</text>
          <text x="282" y="88" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">[94,85,72]</text>
          <path d="M 322 77 L 336 77" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#ja-arr-em)" />
          <rect x="340" y="46" width="64" height="62" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.3" />
          <text x="372" y="67" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">.collect</text>
          <text x="372" y="88" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">List</text>
          <rect x="18" y="124" width="386" height="50" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="211" y="146" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">Source collection remains unmodified (non-mutating pipeline)</text>
          <text x="211" y="164" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">Single-use stream triggers only when terminal op runs</text>
        </DiagramFrame>
      );

    case 'java-type-casting-wrappers':
      return (
        <DiagramFrame accent="#38bdf8" title="Widening, Narrowing & Autoboxing">
          {['byte', 'short', 'int', 'long', 'float', 'double'].map((t, i) => (
            <g key={t}>
              <rect x={18 + i * 66} y="40" width="56" height="26" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
              <text x={46 + i * 66} y="57" fill="#e2e8f0" fontSize="10" textAnchor="middle" fontFamily="monospace">{t}</text>
              {i < 5 && <path d={`M ${75 + i * 66} 53 L ${83 + i * 66} 53`} stroke="#10b981" strokeWidth="1.6" markerEnd="url(#ja-arr-em)" />}
            </g>
          ))}
          <text x="210" y="84" fill="#10b981" fontSize="9.5" textAnchor="middle" fontFamily="monospace">widening: automatic, no data lost</text>
          <rect x="18" y="96" width="186" height="40" rx="6" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.2" />
          <text x="111" y="112" fill="#fda4af" fontSize="9.5" textAnchor="middle" fontFamily="monospace">narrowing needs a cast</text>
          <text x="111" y="128" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">(int) 78.9  →  78</text>
          <rect x="216" y="96" width="186" height="40" rx="6" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.2" />
          <text x="309" y="112" fill="#c4b5fd" fontSize="9.5" textAnchor="middle" fontFamily="monospace">parse text with wrappers</text>
          <text x="309" y="128" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">Integer.parseInt("12")</text>
          <rect x="60" y="148" width="90" height="30" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="105" y="167" fill="#facc15" fontSize="10.5" textAnchor="middle" fontFamily="monospace">int 45</text>
          <rect x="270" y="148" width="90" height="30" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="315" y="167" fill="#facc15" fontSize="10.5" textAnchor="middle" fontFamily="monospace">Integer 45</text>
          <path d="M 154 157 L 264 157" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#ja-arr-amb)" />
          <path d="M 266 170 L 156 170" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#ja-arr-amb)" />
          <text x="210" y="153" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">autoboxing</text>
          <text x="210" y="184" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">unboxing</text>
        </DiagramFrame>
      );

    case 'java-stack-queue-arrays':
      return (
        <DiagramFrame accent="#f59e0b" title="Array Stack (LIFO) vs Circular Queue (FIFO)">
          {[30, 20, 10].map((v, i) => (
            <g key={v}>
              <rect x="60" y={44 + i * 30} width="70" height="26" rx="4" fill={i === 0 ? '#78350f' : '#1e293b'} stroke="#f59e0b" strokeWidth="1.2" />
              <text x="95" y={61 + i * 30} fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">{v}</text>
              <text x="40" y={61 + i * 30} fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="monospace">[{2 - i}]</text>
            </g>
          ))}
          <path d="M 170 57 L 136 57" stroke="#f59e0b" strokeWidth="1.6" markerEnd="url(#ja-arr-amb)" />
          <text x="176" y="60" fill="#facc15" fontSize="9.5" fontFamily="monospace">top = 2</text>
          <text x="95" y="150" fill="#e2e8f0" fontSize="9" textAnchor="middle" fontFamily="monospace">push: data[++top] = x</text>
          <text x="95" y="166" fill="#e2e8f0" fontSize="9" textAnchor="middle" fontFamily="monospace">pop:  return data[top--]</text>
          <text x="95" y="182" fill="#f43f5e" fontSize="8.5" textAnchor="middle" fontFamily="monospace">top == n-1 → overflow</text>
          {['2', '3', '4'].map((v, i) => (
            <g key={v}>
              <rect x={250 + i * 50} y="70" width="44" height="30" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
              <text x={272 + i * 50} y="90" fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="monospace">{v}</text>
              <text x={272 + i * 50} y="114" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="monospace">[{i}]</text>
            </g>
          ))}
          <text x="272" y="58" fill="#38bdf8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">front</text>
          <text x="372" y="58" fill="#10b981" fontSize="9.5" textAnchor="middle" fontFamily="monospace">rear</text>
          <path d="M 372 124 C 372 148, 272 148, 272 124" fill="none" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4" markerEnd="url(#ja-arr-em)" />
          <text x="322" y="166" fill="#e2e8f0" fontSize="9" textAnchor="middle" fontFamily="monospace">rear = (rear + 1) % n</text>
          <text x="322" y="182" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">wraps to reuse freed slots</text>
        </DiagramFrame>
      );

    case 'java-inner-anonymous-classes':
      return (
        <DiagramFrame accent="#a78bfa" title="Classes Inside a Class">
          <rect x="18" y="36" width="384" height="104" rx="8" fill="#111827" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="30" y="52" fill="#c4b5fd" fontSize="10" fontWeight="bold" fontFamily="monospace">class Main  (private String college)</text>
          <rect x="30" y="62" width="114" height="68" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="87" y="80" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Inner class</text>
          <text x="87" y="98" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Department</text>
          <text x="87" y="118" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">outer.new Dept()</text>
          <rect x="153" y="62" width="114" height="68" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1.2" />
          <text x="210" y="80" fill="#10b981" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">static nested</text>
          <text x="210" y="98" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Counter</text>
          <text x="210" y="118" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">no outer object</text>
          <rect x="276" y="62" width="114" height="68" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="333" y="80" fill="#facc15" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">local class</text>
          <text x="333" y="98" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Topper</text>
          <text x="333" y="118" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">inside a method</text>
          <rect x="18" y="148" width="384" height="36" rx="6" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.2" />
          <text x="210" y="164" fill="#fda4af" fontSize="9.5" textAnchor="middle" fontFamily="monospace">anonymous: new Greeting() {'{'} greet(n) {'{'}...{'}'} {'}'};</text>
          <text x="210" y="178" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">one-method interface? a lambda does the same</text>
        </DiagramFrame>
      );

    case 'java-multi-catch-nested-try':
      return (
        <DiagramFrame accent="#f43f5e" title="One try, Many catch Blocks">
          <rect x="18" y="40" width="130" height="72" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="83" y="58" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">try</text>
          <text x="83" y="76" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">parseInt(input)</text>
          <text x="83" y="90" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">marks[i]</text>
          <text x="83" y="104" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">x / n</text>
          {[
            ['NumberFormatException', '"abc"'],
            ['ArrayIndexOutOfBounds', 'i = 5'],
            ['ArithmeticException', 'n = 0'],
          ].map(([ex, why], i) => (
            <g key={ex}>
              <path d={`M 150 76 L 210 ${52 + i * 30}`} stroke="#f43f5e" strokeWidth="1.3" markerEnd="url(#ja-arr-rose)" />
              <rect x="214" y={40 + i * 30} width="188" height="24" rx="5" fill="#1f1115" stroke="#f43f5e" strokeWidth="1.1" />
              <text x="222" y={56 + i * 30} fill="#fda4af" fontSize="8.5" fontFamily="monospace">catch {ex}</text>
              <text x="396" y={56 + i * 30} fill="#94a3b8" fontSize="8" textAnchor="end" fontFamily="monospace">{why}</text>
            </g>
          ))}
          <rect x="18" y="134" width="384" height="22" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1.2" />
          <text x="210" y="149" fill="#ffffff" fontSize="9.5" textAnchor="middle" fontFamily="monospace">finally: always runs (error or not)</text>
          <text x="210" y="172" fill="#facc15" fontSize="9" textAnchor="middle" fontFamily="monospace">specific catch first, catch (Exception e) last</text>
          <text x="210" y="186" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">multi-catch: catch (A | B e)</text>
        </DiagramFrame>
      );

    case 'java-thread-priority-communication':
      return (
        <DiagramFrame accent="#10b981" title="Producer-Consumer with wait() / notify()">
          <rect x="18" y="44" width="104" height="50" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="70" y="64" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Producer</text>
          <text x="70" y="82" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">put(i)</text>
          <rect x="158" y="40" width="104" height="58" rx="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="210" y="58" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Buffer</text>
          <text x="210" y="74" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">item</text>
          <text x="210" y="89" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">available?</text>
          <rect x="298" y="44" width="104" height="50" rx="7" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.3" />
          <text x="350" y="64" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Consumer</text>
          <text x="350" y="82" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">get()</text>
          <path d="M 124 62 L 154 62" stroke="#38bdf8" strokeWidth="1.6" markerEnd="url(#ja-arr-sky)" />
          <path d="M 264 62 L 294 62" stroke="#a78bfa" strokeWidth="1.6" markerEnd="url(#ja-arr-purp)" />
          <path d="M 294 82 L 264 82" stroke="#10b981" strokeWidth="1.3" strokeDasharray="3" markerEnd="url(#ja-arr-em)" />
          <path d="M 154 82 L 124 82" stroke="#10b981" strokeWidth="1.3" strokeDasharray="3" markerEnd="url(#ja-arr-em)" />
          <text x="70" y="110" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">while(available) wait()</text>
          <text x="350" y="110" fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">while(!available) wait()</text>
          <text x="210" y="114" fill="#10b981" fontSize="8.5" textAnchor="middle" fontFamily="monospace">notify() wakes the other</text>
          {['NEW', 'RUNNABLE', 'WAITING', 'TERMINATED'].map((s, i) => (
            <g key={s}>
              <rect x={18 + i * 98} y="134" width="88" height="24" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
              <text x={62 + i * 98} y="150" fill="#e2e8f0" fontSize="9" textAnchor="middle" fontFamily="monospace">{s}</text>
              {i < 3 && <path d={`M ${107 + i * 98} 146 L ${115 + i * 98} 146`} stroke="#64748b" strokeWidth="1.3" />}
            </g>
          ))}
          <text x="210" y="180" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">priority 1..10 is only a hint to the scheduler</text>
        </DiagramFrame>
      );

    case 'java-byte-char-streams-serialization':
      return (
        <DiagramFrame accent="#38bdf8" title="Byte Streams, Character Streams & Serialization">
          {[
            { y: 40, color: '#38bdf8', label: 'bytes', a: 'FileInputStream', b: 'FileOutputStream', note: 'read() → 0..255, -1 at end' },
            { y: 88, color: '#10b981', label: 'text', a: 'BufferedReader', b: 'PrintWriter', note: 'readLine() → null at end' },
            { y: 136, color: '#a78bfa', label: 'object', a: 'ObjectOutputStream', b: 'ObjectInputStream', note: 'transient fields not saved' },
          ].map(r => (
            <g key={r.label}>
              <rect x="18" y={r.y} width="138" height="26" rx="5" fill="#1e293b" stroke={r.color} strokeWidth="1.2" />
              <text x="87" y={r.y + 17} fill={r.color} fontSize="9" textAnchor="middle" fontFamily="monospace">{r.a}</text>
              <rect x="186" y={r.y + 4} width="48" height="18" rx="9" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
              <text x="210" y={r.y + 17} fill="#e2e8f0" fontSize="8.5" textAnchor="middle" fontFamily="monospace">{r.label}</text>
              <path d={`M 158 ${r.y + 13} L 182 ${r.y + 13}`} stroke={r.color} strokeWidth="1.4" />
              <path d={`M 236 ${r.y + 13} L 258 ${r.y + 13}`} stroke={r.color} strokeWidth="1.4" />
              <rect x="262" y={r.y} width="140" height="26" rx="5" fill="#1e293b" stroke={r.color} strokeWidth="1.2" />
              <text x="332" y={r.y + 17} fill={r.color} fontSize="9" textAnchor="middle" fontFamily="monospace">{r.b}</text>
              <text x="210" y={r.y + 40} fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">{r.note}</text>
            </g>
          ))}
        </DiagramFrame>
      );

    case 'java-linkedlist-iterator-legacy':
      return (
        <DiagramFrame accent="#a78bfa" title="LinkedList, Iterator & Legacy Classes">
          {['DS', 'Java', 'DBMS', 'OS'].map((v, i) => (
            <g key={v}>
              <rect x={22 + i * 98} y="40" width="72" height="28" rx="5" fill={v.startsWith('D') ? '#3f1d24' : '#1e293b'} stroke={v.startsWith('D') ? '#f43f5e' : '#a78bfa'} strokeWidth="1.2" />
              <text x={58 + i * 98} y="58" fill="#ffffff" fontSize="10" textAnchor="middle" fontFamily="monospace">{v}</text>
              {i < 3 && <path d={`M ${96 + i * 98} 50 L ${118 + i * 98} 50`} stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#ja-arr-purp)" />}
              {i < 3 && <path d={`M ${118 + i * 98} 60 L ${96 + i * 98} 60`} stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#ja-arr-purp)" />}
            </g>
          ))}
          <text x="210" y="86" fill="#fda4af" fontSize="9" textAnchor="middle" fontFamily="monospace">it.next() then it.remove() deletes "D..." safely</text>
          {[
            ['Vector', 'synchronized list', '#38bdf8'],
            ['Stack', 'push / pop (LIFO)', '#f59e0b'],
            ['Hashtable', 'no null keys', '#10b981'],
            ['Enumeration', 'old iterator', '#94a3b8'],
          ].map(([name, note, color], i) => (
            <g key={name}>
              <rect x={18 + i * 98} y="104" width="90" height="48" rx="6" fill="#0f172a" stroke={color} strokeWidth="1.2" />
              <text x={63 + i * 98} y="124" fill={color} fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{name}</text>
              <text x={63 + i * 98} y="141" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="monospace">{note}</text>
            </g>
          ))}
          <text x="210" y="176" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">legacy classes (Java 1.0), still in java.util</text>
        </DiagramFrame>
      );

    case 'java-util-random-date':
      return (
        <DiagramFrame accent="#f59e0b" title="java.util Utility Classes">
          {[
            ['Random(42)', 'nextInt(6) + 1', '3 4 1 3 1', '#38bdf8'],
            ['Calendar', 'set(2026, AUGUST, 15)', 'MONTH = 7 (0-based)', '#10b981'],
            ['StringTokenizer', 'split on ","', 'Hyderabad | Warangal', '#a78bfa'],
            ['Arrays', 'sort → binarySearch', '[60, 72, 88, 95]', '#f59e0b'],
          ].map(([name, call, result, color], i) => {
            const x = 18 + (i % 2) * 196;
            const y = 38 + Math.floor(i / 2) * 76;
            return (
              <g key={name}>
                <rect x={x} y={y} width="188" height="68" rx="7" fill="#1e293b" stroke={color} strokeWidth="1.3" />
                <text x={x + 94} y={y + 20} fill={color} fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{name}</text>
                <text x={x + 94} y={y + 39} fill="#e2e8f0" fontSize="9" textAnchor="middle" fontFamily="monospace">{call}</text>
                <text x={x + 94} y={y + 57} fill="#ffffff" fontSize="9" textAnchor="middle" fontFamily="monospace">{result}</text>
              </g>
            );
          })}
        </DiagramFrame>
      );

    default:
      return (
        <svg viewBox="0 0 400 160" className="w-full max-w-md mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 shadow-sm">
          <rect x="20" y="20" width="360" height="120" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="200" y="70" fill="#f59e0b" fontSize="15" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Java Architecture</text>
          <text x="200" y="100" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">Visualizing: {resolvedType}</text>
        </svg>
      );
  }
}
