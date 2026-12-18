/**
 * Java AI Tutor Curriculum Data
 *
 * Comprehensive curriculum across 5 levels from fundamentals to collections,
 * concurrency, and algorithms. Strictly ordered by levelNum and explicit `order`.
 */

export const JAVA_LEVELS = {
  "1": {
    "name": "Java Fundamentals",
    "color": "#10b981",
    "tag": "beginner",
    "description": "Core syntax, main() method, JVM basics, primitive data types, type casting, wrapper classes, and operators"
  },
  "2": {
    "name": "Control Flow & Methods",
    "color": "#0ea5e9",
    "tag": "beginner",
    "description": "Switch statements, for/while loops, loop control, and static methods"
  },
  "3": {
    "name": "Arrays & Strings",
    "color": "#f59e0b",
    "tag": "intermediate",
    "description": "1D and 2D arrays, stack and queue using arrays, string immutability, methods, and StringBuilder"
  },
  "4": {
    "name": "Object-Oriented Java",
    "color": "#6366f1",
    "tag": "intermediate",
    "description": "Classes, constructors, encapsulation, inheritance, polymorphism, interfaces, and inner classes"
  },
  "5": {
    "name": "Collections & Robustness",
    "color": "#8b5cf6",
    "tag": "advanced",
    "description": "Exceptions, multithreading and inter-thread communication, I/O streams, collections, utility classes, and recursion"
  }
};

export const JAVA_CATEGORIES = [
  "Basics & JVM",
  "Variables & Types",
  "Operations",
  "Control Flow",
  "Iteration",
  "Methods & Modularity",
  "Data Structures",
  "Strings",
  "Object-Oriented Programming",
  "Robustness & Error Handling",
  "Multithreading & Files",
  "Collections Framework",
  "Algorithms"
];

export const JAVA_CURRICULUM = {
  "java-hello-world": {
    "id": "java-hello-world",
    "title": "Hello World & main() Method",
    "category": "Basics & JVM",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "5 min",
    "icon": "☕",
    "concept": {
      "summary": "Your first Java program. Java programs are class-based, statically typed, and compiled to JVM bytecode.",
      "whatIsIt": "Java is an object-oriented programming language designed for platform independence. All code must reside within a class, and execution begins at the public static void main method.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Class Declaration",
          "description": "public class Main defines the container for your program logic."
        },
        {
          "step": 2,
          "title": "Entry Point",
          "description": "public static void main(String[] args) is discovered and invoked directly by the Java Virtual Machine."
        },
        {
          "step": 3,
          "title": "Console Output",
          "description": "System.out.println() sends the string to standard output with an automatic trailing newline."
        }
      ],
      "keyTerms": [
        {
          "term": "JVM",
          "definition": "Java Virtual Machine that executes compiled bytecode across any operating system."
        },
        {
          "term": "public static void main",
          "definition": "The standard signature required by the JVM to launch execution."
        },
        {
          "term": "System.out.println",
          "definition": "Built-in stream method used to output text to the console."
        }
      ],
      "realWorldExample": "A Java program is like a legal deed: it must be wrapped inside a sealed envelope (class) and stamped by an authorized notary officer (public static void main).",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "The fundamental starting skeleton for all standalone Java console applications.",
      "commonMistakes": [
        "Forgetting semicolons after System.out.println(...);",
        "Writing String with lowercase 's' (it is a class name, so uppercase 'S' is mandatory)",
        "Forgetting 'static' in main signature, causing JVM run error"
      ],
      "diagramType": "java-hello-world"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why must the main method in Java be declared as static?",
        "options": [
          "So the JVM can call it directly without allocating an instance of the class",
          "Because static methods run faster",
          "Because Java does not allow methods inside classes",
          "To hide it from other packages"
        ],
        "correct": 0,
        "explanation": "The JVM calls Main.main(args) directly on class loading before any objects exist, requiring static."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What does 'void' denote in the main method signature?",
        "options": [
          "The method accepts no parameters",
          "The method returns no value to the caller",
          "The method is an abstract stub",
          "The method is private"
        ],
        "correct": 1,
        "explanation": "'void' indicates the return type is empty; it exits without returning a value."
      }
    ],
    "logicHints": {
      "approach": "Wrap the logic inside class Main and call System.out.println with your message.",
      "keySteps": [
        "Step 1: Declare public class Main",
        "Step 2: Add public static void main(String[] args)",
        "Step 3: Call System.out.println(\"Hello, Java Master!\");"
      ],
      "pseudocode": "CLASS Main BEGIN METHOD main() PRINT 'Hello, Java Master!' END METHOD END CLASS"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java Master!\");\n        System.out.println(\"Welcome to the JVM World.\");\n    }\n}",
    "order": 1
  },
  "java-variables-types": {
    "id": "java-variables-types",
    "title": "Primitive Data Types & Literals",
    "category": "Variables & Types",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "📦",
    "concept": {
      "summary": "Java primitives store raw numeric, character, or boolean values directly on the stack frame.",
      "whatIsIt": "Java is strictly and statically typed. Every variable must have a declared type before compilation. Java provides 8 primitive types: byte, short, int, long, float, double, char, and boolean.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Declaration",
          "description": "Specifies the fixed memory size and type name (e.g., int count; allocates 32 bits)."
        },
        {
          "step": 2,
          "title": "Initialization",
          "description": "Stores literal values directly into stack memory."
        },
        {
          "step": 3,
          "title": "Type Safety",
          "description": "The compiler rejects incompatible type assignments at compile time."
        }
      ],
      "keyTerms": [
        {
          "term": "int",
          "definition": "32-bit signed two's complement integer (-2^31 to 2^31-1)."
        },
        {
          "term": "double",
          "definition": "64-bit IEEE 754 floating-point decimal precision number."
        },
        {
          "term": "boolean",
          "definition": "Represents one bit of information: either true or false."
        }
      ],
      "realWorldExample": "Java primitives are standardized measuring cups: an int cup holds exactly 32 bits of liquid, while a double holds 64 bits.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Use primitive types for high performance, arithmetic, counters, and boolean flags.",
      "commonMistakes": [
        "Assigning a decimal value to an int without explicit casting: int x = 3.14 (compiler error)",
        "Forgetting 'f' suffix on float literals: float f = 3.14f",
        "Treating 0 or 1 as boolean in if conditions (Java requires strict boolean)"
      ],
      "diagramType": "java-variables-types"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the bit-width of an int in Java?",
        "options": [
          "16-bit",
          "32-bit",
          "64-bit",
          "Varies by operating system"
        ],
        "correct": 1,
        "explanation": "Java primitives have strictly guaranteed bit-widths across all OS platforms: int is always 32 bits."
      }
    ],
    "logicHints": {
      "approach": "Declare an int for count and a double for price, calculate total, and print.",
      "keySteps": [
        "Declare int",
        "Declare double",
        "Compute product and print"
      ],
      "pseudocode": "int age = 21; double gpa = 3.85; PRINT age, gpa;"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int studentAge = 21;\n        double gpa = 3.85;\n        char gradeLetter = 'A';\n        boolean isEnrolled = true;\n\n        System.out.println(\"Student Age: \" + studentAge);\n        System.out.println(\"GPA: \" + gpa);\n        System.out.println(\"Grade: \" + gradeLetter);\n        System.out.println(\"Enrolled: \" + isEnrolled);\n    }\n}",
    "order": 2
  },
  "java-type-casting-wrappers": {
    "id": "java-type-casting-wrappers",
    "order": 3,
    "title": "Type Casting, Wrapper Classes & Autoboxing",
    "category": "Variables & Types",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "12 min",
    "icon": "🔄",
    "concept": {
      "summary": "Convert values between types safely: automatic widening, explicit narrowing casts, parsing strings with wrapper classes, and autoboxing between int and Integer.",
      "whatIsIt": "Java is strictly typed, so converting a value from one type to another follows rules. Widening (int to double) is automatic because no data is lost. Narrowing (double to int) needs an explicit cast and may lose data. Every primitive has a wrapper class (Integer, Double, Character...) so it can be used as an object, for example inside an ArrayList.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Widening",
          "description": "Smaller to larger type happens automatically: byte -> short -> int -> long -> float -> double."
        },
        {
          "step": 2,
          "title": "Narrowing",
          "description": "Larger to smaller needs a cast like (int) 78.9, which cuts off the decimal part to give 78."
        },
        {
          "step": 3,
          "title": "Wrappers & Autoboxing",
          "description": "Integer.parseInt(\"12\") turns text into a number; list.add(45) autoboxes int to Integer, and reading it back unboxes it."
        }
      ],
      "keyTerms": [
        {
          "term": "Type Casting",
          "definition": "Converting a value of one data type into another, e.g. (int) 9.7 gives 9."
        },
        {
          "term": "Wrapper Class",
          "definition": "An object version of a primitive: Integer, Double, Character, Boolean, Long..."
        },
        {
          "term": "Autoboxing / Unboxing",
          "definition": "Automatic conversion from int to Integer (boxing) and back (unboxing)."
        },
        {
          "term": "parseInt / valueOf",
          "definition": "Static wrapper methods that convert a String into a number."
        }
      ],
      "realWorldExample": "Marks typed into a form arrive as Strings; Integer.parseInt converts them before computing totals, and ArrayList<Integer> stores them because collections cannot hold primitives.",
      "timeComplexity": "O(1) per conversion",
      "spaceComplexity": "O(1)",
      "whenToUse": "Reading numbers from text, storing numbers in collections, and mixing int/double in formulas.",
      "commonMistakes": [
        "Expecting (int) 7.9 to round to 8; casting truncates to 7",
        "Comparing Integer objects with == instead of equals()",
        "Calling Integer.parseInt on text like \"12a\", which throws NumberFormatException",
        "Integer division before widening: 5 / 2 * 1.0 gives 2.0, not 2.5"
      ],
      "diagramType": "java-type-casting-wrappers"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What does (int) 78.9 evaluate to?",
        "options": [
          "79",
          "78",
          "78.9",
          "Compile error"
        ],
        "correct": 1,
        "explanation": "Casting a double to int truncates the decimal part, so the result is 78."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Which conversion happens automatically without a cast?",
        "options": [
          "double to int",
          "long to int",
          "int to double",
          "double to float"
        ],
        "correct": 2,
        "explanation": "int to double is widening: no information is lost, so Java does it automatically."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "Integer a = 1000, b = 1000; what is the safe way to check they hold the same value?",
        "options": [
          "a == b",
          "a.equals(b)",
          "a = b",
          "a.compareTo(b) == 1"
        ],
        "correct": 1,
        "explanation": "== compares object references; equals() compares the values inside the wrappers."
      }
    ],
    "logicHints": {
      "approach": "Show each kind of conversion with a small example and print the result so the effect is visible.",
      "keySteps": [
        "Step 1: Assign an int to a double variable (widening)",
        "Step 2: Cast a double to int with (int) and print it (narrowing)",
        "Step 3: Convert a char to its ASCII code and back with (char)",
        "Step 4: Use Integer.parseInt and Double.parseDouble on Strings",
        "Step 5: Add ints to an ArrayList<Integer> and sum them (autoboxing/unboxing)"
      ],
      "pseudocode": "double p = marks          // widening\nint r = (int) avg         // narrowing\nint n = Integer.parseInt(\"1205\")\nlist.add(45)               // autoboxing\nfor (Integer s : list) total += s   // unboxing"
    },
    "referenceSolution": "// Type Casting, Wrapper Classes & Autoboxing\nimport java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 1. Widening (automatic): int -> long -> double\n        int marks = 87;\n        double percentage = marks;          // int widened to double\n        System.out.println(\"Widening int to double: \" + percentage);\n\n        // 2. Narrowing (explicit cast): double -> int drops the decimal part\n        double average = 78.9;\n        int rounded = (int) average;\n        System.out.println(\"Narrowing 78.9 to int: \" + rounded);\n\n        // 3. char <-> int using ASCII codes\n        char grade = 'A';\n        int code = grade;                   // widening char to int\n        char next = (char) (code + 1);\n        System.out.println(\"ASCII of A: \" + code + \", next char: \" + next);\n\n        // 4. Parsing strings into numbers (wrapper class methods)\n        int rollNo = Integer.parseInt(\"1205\");\n        double cgpa = Double.parseDouble(\"8.45\");\n        System.out.println(\"Parsed roll no + 1: \" + (rollNo + 1) + \", CGPA: \" + cgpa);\n\n        // 5. Autoboxing (int -> Integer) and unboxing (Integer -> int)\n        ArrayList<Integer> scores = new ArrayList<>();\n        scores.add(45);                     // autoboxing\n        scores.add(38);\n        int total = 0;\n        for (Integer s : scores) total += s; // unboxing\n        System.out.println(\"Total from ArrayList<Integer>: \" + total);\n\n        // 6. Useful wrapper constants and conversions\n        System.out.println(\"Integer.MAX_VALUE: \" + Integer.MAX_VALUE);\n        System.out.println(\"Binary of 10: \" + Integer.toBinaryString(10));\n        System.out.println(\"String of 3.5: \" + String.valueOf(3.5).length() + \" chars\");\n\n        // 7. Integer caching: == compares objects, equals() compares values\n        Integer a = 1000, b = 1000;\n        System.out.println(\"a == b: \" + (a == b) + \"  (different objects)\");\n        System.out.println(\"a.equals(b): \" + a.equals(b) + \"  (same value)\");\n    }\n}\n"
  },
  "java-operators-math": {
    "id": "java-operators-math",
    "title": "Operators & Math Methods",
    "category": "Operations",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "🔢",
    "concept": {
      "summary": "Arithmetic, relational, and Math utility methods in Java.",
      "whatIsIt": "Java provides standard mathematical operators (+, -, *, /, %) and the java.lang.Math class containing static methods like Math.sqrt, Math.pow, and Math.max.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Integer Truncation",
          "description": "Dividing two integers truncates decimals (7 / 2 evaluates to 3)."
        },
        {
          "step": 2,
          "title": "Floating Casting",
          "description": "Casting one operand to (double) produces accurate fractional division: (double) 7 / 2 = 3.5."
        },
        {
          "step": 3,
          "title": "Modulo Remainder",
          "description": "Operator % yields the integer remainder after division."
        }
      ],
      "keyTerms": [
        {
          "term": "Modulo (%)",
          "definition": "Returns division remainder (e.g. 17 % 5 = 2)."
        },
        {
          "term": "Type Casting",
          "definition": "Explicitly converting a smaller/larger type: (double) x."
        },
        {
          "term": "Math.sqrt()",
          "definition": "Returns the positive square root of a double value."
        }
      ],
      "realWorldExample": "Think of modulo % like a clock face: 13 hours % 12 hours brings you back to 1 o'clock.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Essential for financial calculations, geometry, physics, and even/odd parity checks.",
      "commonMistakes": [
        "Expecting 5 / 2 to yield 2.5 without casting (it yields 2)",
        "Confusing = (assignment) with == (equality comparison)",
        "Overlooking integer overflow on large multiplications"
      ],
      "diagramType": "java-operators"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the result of expression (5 / 2) in Java?",
        "options": [
          "2.5",
          "2",
          "3",
          "Compilation Error"
        ],
        "correct": 1,
        "explanation": "Integer division truncates the fraction, yielding 2."
      }
    ],
    "logicHints": {
      "approach": "Calculate division and square root and print the outputs.",
      "keySteps": [
        "Compute quotient with /",
        "Compute remainder with %",
        "Use Math.sqrt()"
      ],
      "pseudocode": "a = 17, b = 5; exact = (double) a / b; PRINT exact"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int a = 17;\n        int b = 5;\n\n        int quotient = a / b;\n        int remainder = a % b;\n        double exact = (double) a / b;\n\n        System.out.println(\"Quotient: \" + quotient);\n        System.out.println(\"Remainder: \" + remainder);\n        System.out.println(\"Exact division: \" + exact);\n        System.out.println(\"Square root of 25: \" + Math.sqrt(25));\n    }\n}",
    "order": 4
  },
  "java-scanner-quadratic": {
    "id": "java-scanner-quadratic",
    "order": 5,
    "title": "Scanner Input & Quadratic Equation Roots",
    "category": "Operations",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "📐",
    "concept": {
      "summary": "Read interactive console input safely using `java.util.Scanner` and classify real, equal, or complex roots of ax² + bx + c = 0.",
      "whatIsIt": "A foundational Java I/O and math problem: computing the discriminant D = b² - 4ac with Math.sqrt() and branching on D > 0, D == 0, or D < 0.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Create Scanner",
          "description": "Import java.util.Scanner to parse tokens cleanly."
        },
        {
          "step": 2,
          "title": "Compute Discriminant",
          "description": "double d = b * b - 4 * a * c determines the nature of roots."
        },
        {
          "step": 3,
          "title": "Branch on Roots",
          "description": "D > 0 gives two distinct real roots; D == 0 gives equal roots; D < 0 gives complex roots."
        }
      ],
      "keyTerms": [
        {
          "term": "Scanner",
          "definition": "Utility class in java.util for reading formatted primitives and strings from streams."
        },
        {
          "term": "Discriminant (b² - 4ac)",
          "definition": "Determines whether quadratic equation roots are real, repeated, or imaginary."
        }
      ],
      "realWorldExample": "Physics trajectory solvers calculate projectile landing times using the exact same quadratic discriminant formula.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Console input parsing and algebraic root calculations.",
      "commonMistakes": [
        "Integer division 1/2 instead of 2.0 * a in denominator",
        "Calling Math.sqrt(d) when d < 0 without checking d < 0 first (produces NaN!)"
      ],
      "diagramType": "java-scanner-quadratic"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What does `Math.sqrt(-4)` return in Java?",
        "options": [
          "Throws ArithmeticException",
          "NaN (Not-a-Number)",
          "2i",
          "-2"
        ],
        "correct": 1,
        "explanation": "In IEEE 754 floating point, taking square root of a negative double returns Double.NaN."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which package must be imported to use `Scanner` in Java?",
        "options": [
          "java.io",
          "java.lang",
          "java.util",
          "java.math"
        ],
        "correct": 2,
        "explanation": "Scanner is part of java.util.Scanner."
      }
    ],
    "logicHints": {
      "approach": "Read or initialize coefficients a, b, c; compute d = b*b - 4*a*c; handle D > 0, D == 0, and D < 0.",
      "keySteps": [
        "Step 1: Compute double d = b * b - 4 * a * c",
        "Step 2: If d > 0 compute (-b ± sqrt(d)) / (2 * a)",
        "Step 3: Else if d == 0 compute -b / (2 * a); else print real ± imag i"
      ],
      "pseudocode": "d = b*b - 4*a*c; IF d>0 two real; ELSE IF d==0 equal; ELSE complex"
    },
    "referenceSolution": "import java.util.Scanner;\nimport java.io.ByteArrayInputStream;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Scanner sc = (System.in.available() > 0)\n            ? new Scanner(System.in)\n            : new Scanner(new ByteArrayInputStream(\"1 -5 6\\n\".getBytes()));\n\n        double a = sc.nextDouble(), b = sc.nextDouble(), c = sc.nextDouble();\n        double d = b * b - 4 * a * c;\n        System.out.printf(\"Equation: %.1fx^2 + (%.1f)x + %.1f = 0%n\", a, b, c);\n\n        if (d > 0) {\n            double r1 = (-b + Math.sqrt(d)) / (2 * a);\n            double r2 = (-b - Math.sqrt(d)) / (2 * a);\n            System.out.printf(\"Distinct Real Roots: %.2f and %.2f%n\", r1, r2);\n        } else if (d == 0) {\n            double r = -b / (2 * a);\n            System.out.printf(\"Equal Real Roots: %.2f and %.2f%n\", r, r);\n        } else {\n            double real = -b / (2 * a);\n            double imag = Math.sqrt(-d) / (2 * a);\n            System.out.printf(\"Complex Roots: %.2f + %.2fi and %.2f - %.2fi%n\", real, imag, real, imag);\n        }\n    }\n}"
  },
  "java-conditionals": {
    "id": "java-conditionals",
    "title": "Conditionals (if-else & relational)",
    "category": "Control Flow",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "⚖️",
    "concept": {
      "summary": "Decision making using boolean expressions and if-else branches.",
      "whatIsIt": "Conditionals allow your Java programs to branch into alternative execution pathways based on whether a boolean condition evaluates to true or false.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Condition Evaluation",
          "description": "Evaluates the parenthesized expression to boolean true or false."
        },
        {
          "step": 2,
          "title": "Branch Execution",
          "description": "Executes the matching block and skips alternative else/else-if branches."
        },
        {
          "step": 3,
          "title": "Default Fallback",
          "description": "The optional 'else' block executes if none of the preceding conditions were satisfied."
        }
      ],
      "keyTerms": [
        {
          "term": "if statement",
          "definition": "Executes a block of statements only if its condition is true."
        },
        {
          "term": "else if",
          "definition": "Tests another condition if the previous condition evaluated to false."
        },
        {
          "term": "Logical Operators",
          "definition": "&& (AND), || (OR), and ! (NOT) combining conditions."
        }
      ],
      "realWorldExample": "A conditional is like a traffic signal: green opens traffic flow down road A, yellow prepares for caution, and red halts traffic completely.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Use conditionals for validation, grading scales, menu options, and permission checks.",
      "commonMistakes": [
        "Using single '=' inside condition: if (x = 5) causes compiler error",
        "Omitting curly braces {} on multi-line conditional bodies",
        "Using numbers instead of booleans: if (1) is illegal in Java"
      ],
      "diagramType": "java-conditionals"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Can an integer variable 'int x = 1' be used directly in 'if (x)' in Java?",
        "options": [
          "Yes, non-zero is treated as true",
          "No, Java requires an explicit boolean expression such as (x != 0)",
          "Yes, only 0 is false",
          "Only in static methods"
        ],
        "correct": 1,
        "explanation": "Java enforces strict type safety: 'if' requires an expression evaluating to type boolean."
      }
    ],
    "logicHints": {
      "approach": "Test the score with if-else-if conditions descending from 90 to 70.",
      "keySteps": [
        "Check score >= 90",
        "Check score >= 80",
        "Check score >= 70",
        "Fallback else"
      ],
      "pseudocode": "IF score >= 90 THEN 'A' ELSE IF score >= 80 THEN 'B' ELSE 'C'"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int score = 88;\n\n        if (score >= 90) {\n            System.out.println(\"Grade: A - Outstanding\");\n        } else if (score >= 80) {\n            System.out.println(\"Grade: B - Excellent\");\n        } else if (score >= 70) {\n            System.out.println(\"Grade: C - Satisfactory\");\n        } else {\n            System.out.println(\"Grade: F - Needs Improvement\");\n        }\n    }\n}",
    "order": 6
  },
  "java-even-leap-largest": {
    "id": "java-even-leap-largest",
    "order": 7,
    "title": "Even/Odd, Leap Year & Largest of Three",
    "category": "Control Flow",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "8 min",
    "icon": "⚖️",
    "concept": {
      "summary": "Combine relational operators, short-circuit `&&`/`||`, and ternary expressions (`? :`) in Java.",
      "whatIsIt": "Essential Level 1 Java exercises testing conditional logic cleanly with strict boolean types.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Strict Booleans",
          "description": "Java if() strictly requires a boolean (not int 0/1 like C)."
        },
        {
          "step": 2,
          "title": "Ternary Operator",
          "description": "String kind = (n % 2 == 0) ? \"Even\" : \"Odd\"; keeps simple choices compact."
        },
        {
          "step": 3,
          "title": "Century Leap Rule",
          "description": "(yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)."
        }
      ],
      "keyTerms": [
        {
          "term": "Short-circuit && / ||",
          "definition": "Stops evaluating the right operand once the left operand determines the outcome."
        },
        {
          "term": "Ternary (? :)",
          "definition": "Conditional expression returning one of two values inline."
        }
      ],
      "realWorldExample": "Input validation rules and calendar year checks across enterprise Java backends.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Multi-condition branching and simple inline selections.",
      "commonMistakes": [
        "Writing if (n % 2) instead of if (n % 2 != 0) (compiler error in Java)",
        "Omitting parentheses around && and || in leap-year expressions"
      ],
      "diagramType": "java-even-leap-largest"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why does `if (x = 5)` fail to compile in Java when `x` is an `int`?",
        "options": [
          "x must be final",
          "Assignment returns int, and Java if() strictly requires a boolean expression",
          "5 is too small",
          "Missing parentheses"
        ],
        "correct": 1,
        "explanation": "Java rejects non-boolean conditions in if/while statements at compile time."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which expression returns true if `yr` is a leap year?",
        "options": [
          "yr % 4 == 0",
          "(yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)",
          "yr % 100 == 0",
          "yr / 4 == 0"
        ],
        "correct": 1,
        "explanation": "Century years like 1900 are divisible by 100 and are only leap if divisible by 400."
      }
    ],
    "logicHints": {
      "approach": "Use if-else-if for largest of 3, % 2 for even/odd, and century rule for leap years.",
      "keySteps": [
        "Step 1: Compare a, b, c cleanly",
        "Step 2: Apply ternary operator for Even/Odd",
        "Step 3: Check leap year formula across test years"
      ],
      "pseudocode": "isLeap = (y%400==0) || (y%4==0 && y%100!=0)"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int a = 42, b = 78, c = 56;\n        int max = (a >= b && a >= c) ? a : (b >= c ? b : c);\n        System.out.println(\"Largest of (\" + a + \", \" + b + \", \" + c + \") = \" + max);\n\n        int num = 29;\n        System.out.println(num + \" is \" + ((num % 2 == 0) ? \"Even\" : \"Odd\"));\n\n        int[] years = {1900, 2000, 2024, 2026};\n        for (int yr : years) {\n            boolean leap = (yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0);\n            System.out.println(yr + \" -> \" + (leap ? \"Leap Year\" : \"Common Year\"));\n        }\n    }\n}"
  },
  "java-switch-statement": {
    "id": "java-switch-statement",
    "title": "Switch Statements & Multi-way Branching",
    "category": "Control Flow",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "🔀",
    "concept": {
      "summary": "Efficient multi-branch dispatch for integers, characters, and Strings.",
      "whatIsIt": "The switch statement evaluates an expression against multiple constant case values, jumping directly to the matching branch.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Expression Match",
          "description": "Jumps directly to the case label matching the selector value."
        },
        {
          "step": 2,
          "title": "Break Statement",
          "description": "Exits the switch block immediately to avoid fall-through."
        },
        {
          "step": 3,
          "title": "Default Case",
          "description": "Executes if no case constant matches the selector."
        }
      ],
      "keyTerms": [
        {
          "term": "switch",
          "definition": "Control statement selecting from multiple discrete branch targets."
        },
        {
          "term": "break",
          "definition": "Terminates the switch block and continues program flow after the closing brace."
        },
        {
          "term": "fall-through",
          "definition": "Execution continuing into subsequent cases when break is omitted."
        }
      ],
      "realWorldExample": "A switch statement is like an elevator floor selector: press 4 and the lift travels directly to Floor 4 without inspecting Floors 1, 2, or 3.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "When choosing between multiple fixed discrete options (days of week, menu commands, HTTP status codes).",
      "commonMistakes": [
        "Omitting break statements, leading to unintentional fall-through",
        "Using non-constant expressions in case labels",
        "Forgetting the default fallback branch"
      ],
      "diagramType": "java-conditionals"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What happens if a case in a classic Java switch block omits the 'break' statement?",
        "options": [
          "A compiler error is thrown",
          "Execution falls through into the next case regardless of whether its condition matches",
          "The switch block restarts from the beginning",
          "The program terminates immediately"
        ],
        "correct": 1,
        "explanation": "Without a break, execution falls through sequentially into subsequent cases until a break or the closing brace is reached."
      }
    ],
    "logicHints": {
      "approach": "Switch on an integer day (1-5) and assign the day name.",
      "keySteps": [
        "switch (dayOfWeek)",
        "case 1: ... break;",
        "default: ... break;"
      ],
      "pseudocode": "SWITCH day CASE 1: 'Mon' CASE 2: 'Tue' DEFAULT: 'Weekend'"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int dayOfWeek = 3;\n        String dayName;\n\n        switch (dayOfWeek) {\n            case 1:\n                dayName = \"Monday\";\n                break;\n            case 2:\n                dayName = \"Tuesday\";\n                break;\n            case 3:\n                dayName = \"Wednesday\";\n                break;\n            case 4:\n                dayName = \"Thursday\";\n                break;\n            case 5:\n                dayName = \"Friday\";\n                break;\n            default:\n                dayName = \"Weekend\";\n                break;\n        }\n\n        System.out.println(\"Day \" + dayOfWeek + \" is \" + dayName);\n    }\n}",
    "order": 8
  },
  "java-loops": {
    "id": "java-loops",
    "title": "Loops (for, while, do-while)",
    "category": "Iteration",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "🔄",
    "concept": {
      "summary": "Repetition constructs: definite count loops and indefinite condition loops.",
      "whatIsIt": "Loops repeat execution of a block of statements while a boolean condition remains true.",
      "howItWorks": [
        {
          "step": 1,
          "title": "For Loop",
          "description": "for (init; condition; update) controls loop counter iterations with fixed boundaries."
        },
        {
          "step": 2,
          "title": "While Loop",
          "description": "Tests the condition before every iteration pass."
        },
        {
          "step": 3,
          "title": "Do-While Loop",
          "description": "Guarantees at least one execution because the condition check is at the bottom."
        }
      ],
      "keyTerms": [
        {
          "term": "for-loop",
          "definition": "Iteration construct with initializer, termination condition, and step increment."
        },
        {
          "term": "while-loop",
          "definition": "Loops indefinitely until condition flips to false."
        },
        {
          "term": "do-while",
          "definition": "Loop evaluated at the exit point, guaranteeing minimum 1 run."
        }
      ],
      "realWorldExample": "A loop is like laps on a track: you jog lap after lap, checking if you reached your lap target after each pass.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Use for-loops when iteration count is known; use while-loops when termination depends on runtime state.",
      "commonMistakes": [
        "Off-by-one errors: using '<' instead of '<='",
        "Forgetting counter increments, creating infinite loops",
        "Accidental semicolon after for header: for(int i=0; i<10; i++);"
      ],
      "diagramType": "java-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How many times does a 'do-while' loop execute if its condition starts as false?",
        "options": [
          "0 times",
          "At least 1 time",
          "Infinite times",
          "Throws exception"
        ],
        "correct": 1,
        "explanation": "Because do-while checks its condition after the body executes, it always runs at least once."
      }
    ],
    "logicHints": {
      "approach": "Iterate from 1 to 5 with a for loop and double a number with while.",
      "keySteps": [
        "Run for (int i = 1; i <= 5; i++)",
        "Run while (val <= 16) val *= 2"
      ],
      "pseudocode": "FOR i=1 TO 5 PRINT i; WHILE v <= 16 v = v * 2;"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Counting with standard for-loop:\");\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(\"Count: \" + i);\n        }\n\n        System.out.println(\"\\nDoubling with while-loop:\");\n        int val = 1;\n        while (val <= 16) {\n            System.out.println(\"Val: \" + val);\n            val *= 2;\n        }\n    }\n}",
    "order": 9
  },
  "java-break-continue": {
    "id": "java-break-continue",
    "title": "Loop Control (break & continue)",
    "category": "Iteration",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "🛑",
    "concept": {
      "summary": "Altering normal loop flow using break, continue, and labeled statements.",
      "whatIsIt": "break immediately terminates the current loop; continue skips the rest of the current iteration and advances to the update/condition step.",
      "howItWorks": [
        {
          "step": 1,
          "title": "break",
          "description": "Jumps directly to the first line following the loop's closing brace."
        },
        {
          "step": 2,
          "title": "continue",
          "description": "Immediately bypasses subsequent code in the current iteration, triggering counter increment."
        },
        {
          "step": 3,
          "title": "Labeled Loops",
          "description": "Java supports labels (e.g. outerLoop:) to break out of multiple nested loops."
        }
      ],
      "keyTerms": [
        {
          "term": "break",
          "definition": "Unconditionally exits the innermost enclosing loop or switch."
        },
        {
          "term": "continue",
          "definition": "Skips remaining statements in the current iteration pass."
        }
      ],
      "realWorldExample": "break is pulling the emergency brake on the train; continue is skipping a closed station and continuing to the next.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Use break to stop searching once a target is found; use continue to skip invalid or filtered items.",
      "commonMistakes": [
        "Confusing break with return (break leaves the loop, return leaves the method)",
        "Placing continue after all statements in a loop where it has no effect",
        "Infinite loops when continue skips counter increment in while loops"
      ],
      "diagramType": "java-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What does 'continue' do in a Java for-loop?",
        "options": [
          "Exits the entire program",
          "Skips the rest of current pass and advances to the loop increment step",
          "Restarts the loop with counter 0",
          "Breaks the outer loop"
        ],
        "correct": 1,
        "explanation": "'continue' immediately ends the current pass and advances directly to the update expression (e.g. i++)."
      }
    ],
    "logicHints": {
      "approach": "Iterate 1 to 10; skip evens with continue and stop at 8 with break.",
      "keySteps": [
        "if (i % 2 == 0) continue;",
        "if (i > 7) break;"
      ],
      "pseudocode": "FOR i=1 TO 10 IF i is even CONTINUE IF i > 7 BREAK PRINT i"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Printing odd numbers up to 10, skipping 5:\");\n        for (int i = 1; i <= 10; i++) {\n            if (i % 2 == 0) continue; // Skip evens\n            if (i == 5) continue;      // Skip 5\n            if (i > 7) break;          // Stop early\n            System.out.println(\"Number: \" + i);\n        }\n    }\n}",
    "order": 10
  },
  "java-prime-fibonacci": {
    "id": "java-prime-fibonacci",
    "order": 11,
    "title": "Prime Numbers & Fibonacci Sequence",
    "category": "Iteration",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "🐚",
    "concept": {
      "summary": "Generate Fibonacci sequences iteratively without overflow using `long` and check primality up to √n.",
      "whatIsIt": "Core iterative problems demonstrating integer divisor checks and iterative rolling sums.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Prime Check",
          "description": "Return false if n < 2; test d * d <= n with d++."
        },
        {
          "step": 2,
          "title": "Rolling State",
          "description": "Use long a = 0, b = 1; next = a + b; a = b; b = next."
        },
        {
          "step": 3,
          "title": "Avoid Overflow",
          "description": "Use long instead of int for larger Fibonacci terms."
        }
      ],
      "keyTerms": [
        {
          "term": "d * d <= n",
          "definition": "Avoids floating-point Math.sqrt() inside prime-check loop condition."
        },
        {
          "term": "long (64-bit)",
          "definition": "Supports Fibonacci numbers up to F(92) without integer overflow."
        }
      ],
      "realWorldExample": "Iterative Fibonacci avoids O(2^N) exponential slowdowns common in naive recursive implementations.",
      "timeComplexity": "O(sqrt(N)) prime, O(N) fib",
      "spaceComplexity": "O(1)",
      "whenToUse": "Math utilities and foundational loop labs.",
      "commonMistakes": [
        "Assuming 1 is prime",
        "Writing int next instead of long when generating > 46 Fibonacci terms"
      ],
      "diagramType": "java-prime-fibonacci"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why is `d * d <= n` preferred over `d < n` in prime checks?",
        "options": [
          "Because d*d skips odd numbers",
          "Because it reduces complexity from O(N) to O(sqrt(N))",
          "Java loops cannot compare to n",
          "It uses recursion automatically"
        ],
        "correct": 1,
        "explanation": "Every composite number has at least one factor <= sqrt(n)."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which Java primitive holds larger Fibonacci numbers safely beyond 2 billion?",
        "options": [
          "short",
          "int",
          "long",
          "byte"
        ],
        "correct": 2,
        "explanation": "long is 64-bit signed integer (max ~9.22 × 10^18)."
      }
    ],
    "logicHints": {
      "approach": "Write helper isPrime(int n) checking d * d <= n and loop N times for Fibonacci.",
      "keySteps": [
        "Step 1: isPrime returns false for n < 2, else checks n % d == 0 up to d*d <= n",
        "Step 2: Print first 10 Fibonacci terms with a=0, b=1"
      ],
      "pseudocode": "FOR d=2; d*d<=n; d++: IF n%d==0 RETURN false"
    },
    "referenceSolution": "public class Main {\n    static boolean isPrime(int n) {\n        if (n < 2) return false;\n        for (int d = 2; d * d <= n; d++) {\n            if (n % d == 0) return false;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.print(\"Primes (1..40): \");\n        for (int i = 1; i <= 40; i++) {\n            if (isPrime(i)) System.out.print(i + \" \");\n        }\n        System.out.println();\n\n        long a = 0, b = 1;\n        System.out.print(\"Fibonacci (10 terms): \");\n        for (int i = 0; i < 10; i++) {\n            System.out.print(a + \" \");\n            long next = a + b;\n            a = b;\n            b = next;\n        }\n        System.out.println();\n    }\n}"
  },
  "java-palindrome-armstrong": {
    "id": "java-palindrome-armstrong",
    "order": 12,
    "title": "Palindrome, Reverse & Armstrong Number",
    "category": "Iteration",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "🪞",
    "concept": {
      "summary": "Extract digits with `% 10` and `/ 10` using `while` loops to reverse integers, verify palindromes, and test Armstrong numbers.",
      "whatIsIt": "Classic number manipulation lab pairing integer arithmetic (`/` drops remainder automatically on `int`) with loop state tracking.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Extract Digit",
          "description": "int digit = temp % 10 isolates rightmost digit."
        },
        {
          "step": 2,
          "title": "Accumulate Reverse",
          "description": "rev = rev * 10 + digit shifts digits left."
        },
        {
          "step": 3,
          "title": "Power Sum",
          "description": "Sum Math.pow(digit, count) to validate Armstrong numbers like 153 or 1634."
        }
      ],
      "keyTerms": [
        {
          "term": "Integer Division (/)",
          "definition": "In Java, 153 / 10 automatically truncates to 15."
        },
        {
          "term": "Armstrong Number",
          "definition": "Sum of each digit raised to total digit count equals original integer."
        }
      ],
      "realWorldExample": "Digit extraction powers ISBN, Aadhar Verhoeff, and Luhn credit card checksum validators.",
      "timeComplexity": "O(digits)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Numeric verification and digit-by-digit processing.",
      "commonMistakes": [
        "Forgetting to save original number before dividing temp /= 10 to zero",
        "Ignoring Math.pow returning double without casting/summing cleanly"
      ],
      "diagramType": "java-palindrome-armstrong"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is `153 / 10` in Java when 153 and 10 are `int`?",
        "options": [
          "15.3",
          "15",
          "16",
          "3"
        ],
        "correct": 1,
        "explanation": "Integer division in Java discards the fractional remainder."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which number below is an Armstrong number?",
        "options": [
          "123",
          "153",
          "200",
          "412"
        ],
        "correct": 1,
        "explanation": "1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153."
      }
    ],
    "logicHints": {
      "approach": "Write reverseNumber(n) and isArmstrong(n) keeping original value unchanged.",
      "keySteps": [
        "Step 1: int rev = 0; while (t > 0) { rev = rev * 10 + t % 10; t /= 10; }",
        "Step 2: Count digits via String.valueOf(n).length() or loop, sum Math.pow(d, len)"
      ],
      "pseudocode": "WHILE t > 0: rev = rev*10 + t%10; t /= 10"
    },
    "referenceSolution": "public class Main {\n    static boolean isPalindrome(int n) {\n        int t = n, rev = 0;\n        while (t > 0) {\n            rev = rev * 10 + (t % 10);\n            t /= 10;\n        }\n        return n >= 0 && rev == n;\n    }\n\n    static boolean isArmstrong(int n) {\n        int digits = String.valueOf(n).length();\n        int t = n, sum = 0;\n        while (t > 0) {\n            sum += (int) Math.pow(t % 10, digits);\n            t /= 10;\n        }\n        return sum == n;\n    }\n\n    public static void main(String[] args) {\n        for (int n : new int[]{121, 153, 1634, 245}) {\n            System.out.println(n + \" -> Palindrome=\" + isPalindrome(n) + \", Armstrong=\" + isArmstrong(n));\n        }\n    }\n}"
  },
  "java-patterns-nested-loops": {
    "id": "java-patterns-nested-loops",
    "order": 13,
    "title": "Nested Loop Star & Number Patterns",
    "category": "Iteration",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "⭐",
    "concept": {
      "summary": "Master nested `for` loops to print right triangles, centered pyramids, and Floyd's triangle cleanly.",
      "whatIsIt": "Builds mental models of 2D iteration (rows × columns) needed before tackling 2D arrays and matrix multiplication.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Row Loop",
          "description": "Outer loop controls current row r from 1 to N."
        },
        {
          "step": 2,
          "title": "Spacing Loop",
          "description": "Inner loop prints (N - r) spaces before stars."
        },
        {
          "step": 3,
          "title": "Symbol/Number Loop",
          "description": "Print stars or incremented counter, ending each row with System.out.println()."
        }
      ],
      "keyTerms": [
        {
          "term": "print() vs println()",
          "definition": "Use print() for elements on the same row and println() once per completed row."
        },
        {
          "term": "Nested Iteration",
          "definition": "Inner loop resets completely for every single step of the outer loop."
        }
      ],
      "realWorldExample": "Grid traversal, calendar rendering, and seat-map UI drawing rely on row/column nested loops.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Building nested loop confidence and grid indexing intuition.",
      "commonMistakes": [
        "Calling println() inside the inner loop (prints vertically instead of triangles)",
        "Resetting Floyd counter inside outer loop"
      ],
      "diagramType": "java-patterns-nested-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "In a nested loop with outer `i = 1..5` and inner `j = 1..i`, how many total `*` characters print?",
        "options": [
          "5",
          "10",
          "15",
          "25"
        ],
        "correct": 2,
        "explanation": "1 + 2 + 3 + 4 + 5 = 15 stars."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which print method keeps output on the same line?",
        "options": [
          "System.out.println()",
          "System.out.print()",
          "System.out.next()",
          "System.out.line()"
        ],
        "correct": 1,
        "explanation": "System.out.print() outputs without appending a trailing newline."
      }
    ],
    "logicHints": {
      "approach": "Print a centered star pyramid and Floyd's continuous number triangle using nested for loops.",
      "keySteps": [
        "Step 1: For pyramid row r: print (N-r) spaces, then (2*r - 1) stars",
        "Step 2: For Floyd row r: print r numbers incrementing persistent num++"
      ],
      "pseudocode": "FOR r=1..N: spaces(N-r); symbols(2*r-1); newline"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int rows = 4;\n        System.out.println(\"--- Pyramid Pattern ---\");\n        for (int r = 1; r <= rows; r++) {\n            for (int s = 0; s < rows - r; s++) System.out.print(\" \");\n            for (int k = 0; k < 2 * r - 1; k++) System.out.print(\"*\");\n            System.out.println();\n        }\n\n        System.out.println(\"\\n--- Floyd's Triangle ---\");\n        int num = 1;\n        for (int r = 1; r <= rows; r++) {\n            for (int c = 1; c <= r; c++) {\n                System.out.printf(\"%2d \", num++);\n            }\n            System.out.println();\n        }\n    }\n}"
  },
  "java-methods-static": {
    "id": "java-methods-static",
    "title": "Static Methods, Parameters & Return Values",
    "category": "Methods & Modularity",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "⚡",
    "concept": {
      "summary": "Decomposing problems into reusable, callable static subroutines.",
      "whatIsIt": "Methods encapsulate a block of statements that perform a specific task, accept input arguments, and optionally return a calculated result.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Method Signature",
          "description": "Defines return type, method name, and typed parameter list."
        },
        {
          "step": 2,
          "title": "Stack Frame",
          "description": "Invoking a method creates an isolated stack frame holding local variables."
        },
        {
          "step": 3,
          "title": "Return Value",
          "description": "Passes the calculated result back to the caller and destroys the stack frame."
        }
      ],
      "keyTerms": [
        {
          "term": "static method",
          "definition": "A method associated with the class itself rather than any specific instance."
        },
        {
          "term": "Pass-by-value",
          "definition": "Java always copies argument values (primitives copy bits; references copy pointers)."
        },
        {
          "term": "Method Overloading",
          "definition": "Defining multiple methods with the same name but different parameter signatures."
        }
      ],
      "realWorldExample": "A method is like a coffee grinder: pour whole beans into the input chute, press start, and collect fine ground coffee from the dispenser.",
      "timeComplexity": "O(1) to O(N)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Whenever code is repeated or when breaking a complex procedure into modular, testable steps.",
      "commonMistakes": [
        "Trying to call a non-static method directly from static main without creating an instance",
        "Missing a return statement on one execution path in a non-void method",
        "Expecting method modifications on primitive arguments to alter the caller's variable"
      ],
      "diagramType": "java-methods"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Does Java support pass-by-reference?",
        "options": [
          "Yes, for all objects and arrays",
          "No, Java is strictly pass-by-value for everything (references are copied by value)",
          "Yes, when using the 'ref' keyword",
          "Only in static methods"
        ],
        "correct": 1,
        "explanation": "Java is strictly pass-by-value. When an object is passed, its reference memory address is copied by value."
      }
    ],
    "logicHints": {
      "approach": "Implement a static method for Euclidean GCD and a primality test method.",
      "keySteps": [
        "while (b != 0) { temp = b; b = a % b; a = temp; }",
        "return a;"
      ],
      "pseudocode": "FUNCTION gcd(a, b) WHILE b != 0: temp = b, b = a % b, a = temp RETURN a"
    },
    "referenceSolution": "public class Main {\n    public static int calculateGCD(int a, int b) {\n        while (b != 0) {\n            int temp = b;\n            b = a % b;\n            a = temp;\n        }\n        return a;\n    }\n\n    public static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        for (int i = 2; i * i <= n; i++) {\n            if (n % i == 0) return false;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"GCD(48, 18) = \" + calculateGCD(48, 18));\n        System.out.println(\"Is 29 prime? \" + isPrime(29));\n    }\n}",
    "order": 14
  },
  "java-method-overloading": {
    "id": "java-method-overloading",
    "order": 15,
    "title": "Method Overloading & Varargs (...)",
    "category": "Methods & Modularity",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "🔧",
    "concept": {
      "summary": "Define multiple methods with the same name but different parameter signatures (compile-time polymorphism) plus variable-length varargs (`int... nums`).",
      "whatIsIt": "Core Object-Oriented Java concept: Java resolves overloaded methods at compile time based on parameter count or types (NOT return type alone).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Distinct Signatures",
          "description": "Overloads differ in parameter count, parameter types, or parameter type order."
        },
        {
          "step": 2,
          "title": "Compile-Time Binding",
          "description": "The Java compiler picks area(5) vs area(4.0, 6.0) statically."
        },
        {
          "step": 3,
          "title": "Varargs (...)",
          "description": "int... values receives any number of ints as an int[] array."
        }
      ],
      "keyTerms": [
        {
          "term": "Compile-Time Polymorphism",
          "definition": "Method overloading resolved by javac from argument types."
        },
        {
          "term": "Varargs (T...)",
          "definition": "Trailing parameter syntax accepting zero or more arguments of type T."
        }
      ],
      "realWorldExample": "System.out.println() is heavily overloaded to accept int, double, boolean, char, or String seamlessly.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Offering convenient API variants like area(square), area(rect), or flexible sum(nums...).",
      "commonMistakes": [
        "Trying to overload solely by changing return type (int foo() vs double foo() causes compiler error!)",
        "Putting varargs (int... nums) before another parameter (varargs MUST be last)"
      ],
      "diagramType": "java-method-overloading"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "Can two methods in the same Java class differ ONLY in return type (`int calc(int x)` vs `double calc(int x)`)?",
        "options": [
          "Yes, always",
          "No, that causes a duplicate method compile error",
          "Only if declared static",
          "Only in abstract classes"
        ],
        "correct": 1,
        "explanation": "Method overloading requires different parameter lists; return type alone is NOT part of the signature."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Where must a varargs parameter (`int... nums`) appear in a method parameter list?",
        "options": [
          "First",
          "Last",
          "Anywhere",
          "Only in constructors"
        ],
        "correct": 1,
        "explanation": "Varargs must be the final parameter in the method signature."
      }
    ],
    "logicHints": {
      "approach": "Overload area() for circle, rectangle, triangle and add a varargs sumAll(int... nums).",
      "keySteps": [
        "Step 1: double area(double r), int area(int l, int w)",
        "Step 2: static int sumAll(int... nums) looping with for-each"
      ],
      "pseudocode": "area(r); area(l, w); sumAll(1, 2, 3, 4)"
    },
    "referenceSolution": "public class Main {\n    static double area(double radius) {\n        return Math.PI * radius * radius;\n    }\n\n    static int area(int length, int width) {\n        return length * width;\n    }\n\n    static double area(double base, double height, boolean isTriangle) {\n        return isTriangle ? 0.5 * base * height : base * height;\n    }\n\n    static int sumAll(int... nums) {\n        int total = 0;\n        for (int n : nums) total += n;\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.printf(\"Circle area: %.2f%n\", area(5.0));\n        System.out.println(\"Rectangle area: \" + area(6, 4));\n        System.out.printf(\"Triangle area: %.2f%n\", area(8.0, 3.0, true));\n        System.out.println(\"Varargs sum: \" + sumAll(10, 20, 30, 40));\n    }\n}"
  },
  "java-arrays": {
    "id": "java-arrays",
    "title": "1D Arrays & Enhanced For-Each",
    "category": "Data Structures",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "📊",
    "concept": {
      "summary": "Fixed-size, typed collections stored contiguously in heap memory.",
      "whatIsIt": "In Java, an array is an object holding a fixed number of values of a single type. Indexing is zero-based (0 to length - 1).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Heap Allocation",
          "description": "new int[size] creates the array on the heap, initializing elements to 0."
        },
        {
          "step": 2,
          "title": "O(1) Index Access",
          "description": "Computes direct memory offsets via array[index]."
        },
        {
          "step": 3,
          "title": "Enhanced For-Each",
          "description": "for (int item : array) iterates elements cleanly without managing index bounds."
        }
      ],
      "keyTerms": [
        {
          "term": "array.length",
          "definition": "A final property returning the total allocated capacity of the array."
        },
        {
          "term": "ArrayIndexOutOfBoundsException",
          "definition": "Runtime exception thrown when accessing negative index or >= length."
        }
      ],
      "realWorldExample": "An array is like a row of numbered mailboxes in an apartment lobby: box 0, box 1, box 2, each holding identical envelopes.",
      "timeComplexity": "O(1) access, O(N) traversal",
      "spaceComplexity": "O(N)",
      "whenToUse": "When you have a known, fixed number of items requiring fast, index-based access.",
      "commonMistakes": [
        "Calling array.length() with parentheses (it is a property, not a method)",
        "Trying to change the size of an array after creation (Java arrays have fixed sizes)",
        "Accessing index equal to array.length (throws ArrayIndexOutOfBoundsException)"
      ],
      "diagramType": "java-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What happens if code accesses an index equal to 'arr.length'?",
        "options": [
          "It returns null",
          "It returns 0",
          "It throws ArrayIndexOutOfBoundsException at runtime",
          "The array automatically expands"
        ],
        "correct": 2,
        "explanation": "Valid indices range from 0 to length - 1. Accessing index length throws ArrayIndexOutOfBoundsException."
      }
    ],
    "logicHints": {
      "approach": "Iterate through an integer array, track the maximum and accumulate sum.",
      "keySteps": [
        "for (int s : scores)",
        "if (s > max) max = s;",
        "average = (double) sum / scores.length;"
      ],
      "pseudocode": "max = arr[0], sum = 0; FOR item IN arr: IF item > max: max = item; sum += item; PRINT max, sum/len"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {85, 92, 78, 96, 89};\n\n        int max = scores[0];\n        int sum = 0;\n\n        for (int s : scores) {\n            if (s > max) max = s;\n            sum += s;\n        }\n\n        double average = (double) sum / scores.length;\n        System.out.println(\"Highest Score: \" + max);\n        System.out.println(\"Average Score: \" + average);\n    }\n}",
    "order": 16
  },
  "java-array-search-sort": {
    "id": "java-array-search-sort",
    "order": 17,
    "title": "Binary Search, Bubble & Selection Sort",
    "category": "Data Structures",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "15 min",
    "icon": "🔍",
    "concept": {
      "summary": "Sort 1D `int[]` arrays using Bubble/Selection Sort and search sorted arrays in O(log N) time with Binary Search.",
      "whatIsIt": "Essential 1D array algorithms teaching array indexing, swaps, sorted invariants, and mid calculation without overflow (`low + (high - low) / 2`).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Bubble Sort",
          "description": "Repeatedly swap adjacent out-of-order elements; stop early if a pass makes 0 swaps."
        },
        {
          "step": 2,
          "title": "Binary Search",
          "description": "Compare target against arr[mid]; discard left or right half each step."
        },
        {
          "step": 3,
          "title": "Overflow-Safe Mid",
          "description": "low + (high - low) / 2 avoids int overflow for massive arrays."
        }
      ],
      "keyTerms": [
        {
          "term": "Binary Search Precondition",
          "definition": "Input array MUST already be sorted."
        },
        {
          "term": "Arrays.toString()",
          "definition": "Prints readable array contents instead of Object@hashcode."
        }
      ],
      "realWorldExample": "Used across JDK `Arrays.binarySearch()` and database index lookups.",
      "timeComplexity": "O(N^2) sort / O(log N) search",
      "spaceComplexity": "O(1)",
      "whenToUse": "Implementing array searching & sorting fundamentals.",
      "commonMistakes": [
        "Running Binary Search on an unsorted array",
        "Printing `System.out.println(arr)` directly (prints `[I@15db9742` instead of `Arrays.toString(arr)`)"
      ],
      "diagramType": "java-array-search-sort"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What prerequisite must hold before calling Binary Search?",
        "options": [
          "All values must be positive",
          "Array must be sorted",
          "Array length must be even",
          "Array must be an ArrayList"
        ],
        "correct": 1,
        "explanation": "Binary Search discards half the search space relying on sorted ordering."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Why write `mid = low + (high - low) / 2` instead of `(low + high) / 2`?",
        "options": [
          "It runs twice as fast",
          "Prevents signed 32-bit int overflow when low + high > Integer.MAX_VALUE",
          "Java rejects parentheses",
          "To handle negative indices"
        ],
        "correct": 1,
        "explanation": "Adding two huge ints can overflow into a negative number before dividing by 2."
      }
    ],
    "logicHints": {
      "approach": "Sort int[] with bubbleSort, print with Arrays.toString, and locate target via binarySearch.",
      "keySteps": [
        "Step 1: Nested loop bubbleSort with swapped boolean early-exit",
        "Step 2: binarySearch loop while (low <= high) narrowing [low, high]"
      ],
      "pseudocode": "WHILE low<=high: mid=low+(high-low)/2; compare a[mid] to key"
    },
    "referenceSolution": "import java.util.Arrays;\n\npublic class Main {\n    static void bubbleSort(int[] a) {\n        for (int i = 0; i < a.length - 1; i++) {\n            boolean swapped = false;\n            for (int j = 0; j < a.length - 1 - i; j++) {\n                if (a[j] > a[j + 1]) {\n                    int tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;\n                    swapped = true;\n                }\n            }\n            if (!swapped) break;\n        }\n    }\n\n    static int binarySearch(int[] a, int key) {\n        int low = 0, high = a.length - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (a[mid] == key) return mid;\n            if (a[mid] < key) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {64, 25, 12, 22, 11};\n        bubbleSort(nums);\n        System.out.println(\"Sorted array: \" + Arrays.toString(nums));\n        System.out.println(\"Index of 25: \" + binarySearch(nums, 25));\n        System.out.println(\"Index of 99: \" + binarySearch(nums, 99));\n    }\n}"
  },
  "java-2d-arrays": {
    "id": "java-2d-arrays",
    "title": "2D Matrices & Nested Iteration",
    "category": "Data Structures",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "🗄️",
    "concept": {
      "summary": "Multi-dimensional arrays structured as arrays of array references.",
      "whatIsIt": "Java does not allocate contiguous 2D grid blocks; it implements 2D arrays as an array of row references, allowing rectangular grids as well as jagged (ragged) arrays.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Row Array",
          "description": "The primary reference array stores pointers to individual row arrays."
        },
        {
          "step": 2,
          "title": "Nested Traversal",
          "description": "Outer loop visits each row r; inner loop visits each column c in row[r]."
        },
        {
          "step": 3,
          "title": "Matrix Coordinate",
          "description": "matrix[r][c] accesses the item at row r, column c."
        }
      ],
      "keyTerms": [
        {
          "term": "Ragged Array",
          "definition": "A 2D array where different rows have varying lengths."
        },
        {
          "term": "matrix.length",
          "definition": "Number of rows in the matrix."
        },
        {
          "term": "matrix[r].length",
          "definition": "Number of columns in row r."
        }
      ],
      "realWorldExample": "A 2D array is like a spreadsheet with rows and columns, or a chessboard with 8 ranks and 8 files.",
      "timeComplexity": "O(R * C)",
      "spaceComplexity": "O(R * C)",
      "whenToUse": "Image processing, game boards (chess, tic-tac-toe), coordinate planes, and tabular datasets.",
      "commonMistakes": [
        "Inverting indices: matrix[c][r] instead of matrix[r][c]",
        "Assuming all rows have identical length without verifying matrix[r].length",
        "Index out of bounds on square vs non-square matrices"
      ],
      "diagramType": "java-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Can rows in a Java 2D array have different numbers of elements?",
        "options": [
          "No, all dimensions must be identical rectangular sizes",
          "Yes, because Java 2D arrays are arrays of references to independent row arrays",
          "Only if the matrix is declared with float",
          "Only in static methods"
        ],
        "correct": 1,
        "explanation": "Java creates arrays of arrays, so each row can have an independent size, forming a ragged array."
      }
    ],
    "logicHints": {
      "approach": "Iterate nested rows and columns, printing the grid and computing main diagonal sum (where r == c).",
      "keySteps": [
        "for (int r = 0; r < matrix.length; r++)",
        "for (int c = 0; c < matrix[r].length; c++)",
        "if (r == c) diag += matrix[r][c]"
      ],
      "pseudocode": "FOR r IN rows: FOR c IN cols: IF r == c: sum += m[r][c]"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        int[][] matrix = {\n            {1, 2, 3},\n            {4, 5, 6},\n            {7, 8, 9}\n        };\n\n        int mainDiagonalSum = 0;\n        for (int r = 0; r < matrix.length; r++) {\n            for (int c = 0; c < matrix[r].length; c++) {\n                if (r == c) mainDiagonalSum += matrix[r][c];\n                System.out.print(matrix[r][c] + \" \");\n            }\n            System.out.println();\n        }\n\n        System.out.println(\"Diagonal Sum: \" + mainDiagonalSum);\n    }\n}",
    "order": 18
  },
  "java-matrix-multiplication": {
    "id": "java-matrix-multiplication",
    "order": 19,
    "title": "Matrix Addition, Transpose & Multiplication",
    "category": "Data Structures",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "15 min",
    "icon": "📊",
    "concept": {
      "summary": "Multiply two 2D `int[][]` matrices and compute matrix transpose with dimension checks (`A[0].length == B.length`).",
      "whatIsIt": "Standard engineering lab program testing triple-nested loops (`i`, `j`, `k`) over rectangular 2D arrays.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Dimension Check",
          "description": "Verify A[0].length == B.length before multiplying."
        },
        {
          "step": 2,
          "title": "Dot Product Loop",
          "description": "C[i][j] += A[i][k] * B[k][j] sums products across shared index k."
        },
        {
          "step": 3,
          "title": "Transpose",
          "description": "T[c][r] = A[r][c] flips rows and columns."
        }
      ],
      "keyTerms": [
        {
          "term": "A.length / A[0].length",
          "definition": "Gives number of rows and columns of a non-empty 2D Java array."
        },
        {
          "term": "Dimension Mismatch",
          "definition": "Throws logic/bounds errors if cols(A) != rows(B)."
        }
      ],
      "realWorldExample": "Used in 3D game camera projections, image convolution, and scientific simulations.",
      "timeComplexity": "O(N^3)",
      "spaceComplexity": "O(R * C)",
      "whenToUse": "Linear algebra and grid transformation problems.",
      "commonMistakes": [
        "Assuming square matrices and confusing A.length vs B[0].length",
        "Overwriting C[i][j] = A[i][k] * B[k][j] instead of +="
      ],
      "diagramType": "java-matrix-multiplication"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "In a 2D Java array `int[][] m = new int[3][5];`, what is `m[0].length`?",
        "options": [
          "3",
          "5",
          "15",
          "Compile error"
        ],
        "correct": 1,
        "explanation": "m.length is rows (3) and m[0].length is columns (5)."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What happens if you assign `C[i][j] = A[i][k] * B[k][j]` instead of `+=`?",
        "options": [
          "Only keeps the final term k = n-1 instead of summing products",
          "Throws ArrayIndexOutOfBoundsException",
          "Computes transpose automatically",
          "Faster matrix multiplication"
        ],
        "correct": 0,
        "explanation": "Matrix multiplication accumulates the sum across k with +=."
      }
    ],
    "logicHints": {
      "approach": "Check colsA == rowsB, allocate new int[rowsA][colsB], and compute += dot products.",
      "keySteps": [
        "Step 1: Validate A[0].length == B.length",
        "Step 2: Compute prod[i][j] += A[i][k] * B[k][j]",
        "Step 3: Print formatted matrix rows"
      ],
      "pseudocode": "FOR i, j, k: prod[i][j] += A[i][k] * B[k][j]"
    },
    "referenceSolution": "import java.util.Arrays;\n\npublic class Main {\n    static int[][] multiply(int[][] A, int[][] B) {\n        int rA = A.length, cA = A[0].length, cB = B[0].length;\n        if (cA != B.length) throw new IllegalArgumentException(\"Incompatible dimensions\");\n        int[][] C = new int[rA][cB];\n        for (int i = 0; i < rA; i++) {\n            for (int j = 0; j < cB; j++) {\n                for (int k = 0; k < cA; k++) {\n                    C[i][j] += A[i][k] * B[k][j];\n                }\n            }\n        }\n        return C;\n    }\n\n    public static void main(String[] args) {\n        int[][] A = {{1, 2, 3}, {4, 5, 6}};\n        int[][] B = {{7, 8}, {9, 10}, {11, 12}};\n        int[][] prod = multiply(A, B);\n        System.out.println(\"Product (2x2):\");\n        for (int[] row : prod) System.out.println(\"  \" + Arrays.toString(row));\n    }\n}"
  },
  "java-stack-queue-arrays": {
    "id": "java-stack-queue-arrays",
    "order": 20,
    "title": "Stack & Queue Using Arrays",
    "category": "Data Structures",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "15 min",
    "icon": "📚",
    "concept": {
      "summary": "Build the two most common data structures from a plain array: a stack (last in, first out) and a circular queue (first in, first out), with overflow and underflow checks.",
      "whatIsIt": "A stack only lets you add and remove at one end, called the top, like a pile of plates. A queue adds at the rear and removes from the front, like a line at a ticket counter. A circular queue wraps the rear index back to 0 so slots freed by dequeue can be reused.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Stack with top index",
          "description": "top starts at -1. push does data[++top] = x; pop returns data[top--]. Check top == size-1 (overflow) and top == -1 (underflow)."
        },
        {
          "step": 2,
          "title": "Queue with front/rear",
          "description": "enqueue moves rear forward and stores x; dequeue reads data[front] and moves front forward."
        },
        {
          "step": 3,
          "title": "Circular wrap-around",
          "description": "rear = (rear + 1) % size reuses empty slots at the start; a count variable tells full from empty."
        }
      ],
      "keyTerms": [
        {
          "term": "LIFO",
          "definition": "Last In, First Out: the stack order. The last pushed item is popped first."
        },
        {
          "term": "FIFO",
          "definition": "First In, First Out: the queue order. The first added item leaves first."
        },
        {
          "term": "Overflow / Underflow",
          "definition": "Adding to a full structure / removing from an empty one."
        },
        {
          "term": "Circular Queue",
          "definition": "A queue whose indexes wrap around with % size so no space is wasted."
        }
      ],
      "realWorldExample": "Undo in an editor and the method call stack use a stack; printer jobs and CPU scheduling use a queue.",
      "timeComplexity": "O(1) for push, pop, enqueue and dequeue",
      "spaceComplexity": "O(n) for the array",
      "whenToUse": "Bracket matching, reversing data, recursion simulation (stack); scheduling and BFS (queue).",
      "commonMistakes": [
        "Forgetting the overflow check, causing ArrayIndexOutOfBoundsException",
        "Using top++ instead of ++top when pushing, which overwrites the wrong slot",
        "In a linear queue, saying it is full when free slots exist at the front (use a circular queue)",
        "Telling full from empty only by front == rear without a count"
      ],
      "diagramType": "java-stack-queue-arrays"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Push 10, 20, 30 onto a stack, then pop once. What is returned?",
        "options": [
          "10",
          "20",
          "30",
          "Stack Underflow"
        ],
        "correct": 2,
        "explanation": "A stack is LIFO: the last pushed value, 30, comes out first."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "In an array stack of size 5, when does overflow happen?",
        "options": [
          "top == 0",
          "top == -1",
          "top == 4",
          "top == 5"
        ],
        "correct": 2,
        "explanation": "Indexes go from 0 to 4, so the stack is full when top == size - 1 = 4."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "Why does a circular queue use rear = (rear + 1) % size?",
        "options": [
          "To sort the queue",
          "To reuse slots freed at the front",
          "To make dequeue O(n)",
          "To allow duplicate values"
        ],
        "correct": 1,
        "explanation": "The modulo wraps rear back to 0, so empty slots at the front are reused."
      }
    ],
    "logicHints": {
      "approach": "Keep an array plus index variables; check the full/empty condition before every operation.",
      "keySteps": [
        "Step 1: Stack: int[] data, int top = -1",
        "Step 2: push: if top == size-1 print overflow, else data[++top] = x",
        "Step 3: pop: if top == -1 print underflow, else return data[top--]",
        "Step 4: Queue: front = 0, rear = -1, count = 0",
        "Step 5: enqueue: rear = (rear+1) % size; dequeue: front = (front+1) % size; update count"
      ],
      "pseudocode": "push(x): IF top == n-1 -> overflow ELSE data[++top] = x\npop(): IF top == -1 -> underflow ELSE return data[top--]\nenqueue(x): IF count == n -> full ELSE rear = (rear+1)%n; data[rear] = x; count++\ndequeue(): IF count == 0 -> empty ELSE x = data[front]; front = (front+1)%n; count--"
    },
    "referenceSolution": "// Stack (LIFO) and Linear Queue (FIFO) implemented with arrays\npublic class Main {\n    static class Stack {\n        private final int[] data;\n        private int top = -1;\n        Stack(int size) { data = new int[size]; }\n\n        void push(int x) {\n            if (top == data.length - 1) { System.out.println(\"Stack Overflow: cannot push \" + x); return; }\n            data[++top] = x;\n            System.out.println(\"Pushed \" + x);\n        }\n        int pop() {\n            if (top == -1) { System.out.println(\"Stack Underflow\"); return -1; }\n            return data[top--];\n        }\n        int peek() { return top == -1 ? -1 : data[top]; }\n        boolean isEmpty() { return top == -1; }\n    }\n\n    static class Queue {\n        private final int[] data;\n        private int front = 0, rear = -1, count = 0;\n        Queue(int size) { data = new int[size]; }\n\n        void enqueue(int x) {\n            if (count == data.length) { System.out.println(\"Queue Full: cannot add \" + x); return; }\n            rear = (rear + 1) % data.length;   // circular: reuse freed slots\n            data[rear] = x;\n            count++;\n            System.out.println(\"Enqueued \" + x);\n        }\n        int dequeue() {\n            if (count == 0) { System.out.println(\"Queue Empty\"); return -1; }\n            int x = data[front];\n            front = (front + 1) % data.length;\n            count--;\n            return x;\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"--- Stack (size 3) ---\");\n        Stack st = new Stack(3);\n        st.push(10); st.push(20); st.push(30); st.push(40);\n        System.out.println(\"Top element: \" + st.peek());\n        while (!st.isEmpty()) System.out.println(\"Popped \" + st.pop());\n        st.pop();\n\n        System.out.println(\"--- Circular Queue (size 3) ---\");\n        Queue q = new Queue(3);\n        q.enqueue(1); q.enqueue(2); q.enqueue(3); q.enqueue(4);\n        System.out.println(\"Dequeued \" + q.dequeue());\n        q.enqueue(4);\n        System.out.println(\"Dequeued \" + q.dequeue() + \", \" + q.dequeue() + \", \" + q.dequeue());\n        q.dequeue();\n    }\n}\n"
  },
  "java-strings": {
    "id": "java-strings",
    "title": "String Immutability & Methods",
    "category": "Strings",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "🔤",
    "concept": {
      "summary": "String objects, String Constant Pool, and string manipulation methods.",
      "whatIsIt": "In Java, String is an immutable object. Any operation that appears to modify a String actually creates and returns an entirely new String object.",
      "howItWorks": [
        {
          "step": 1,
          "title": "String Constant Pool",
          "description": "Literal strings like \"Java\" are stored in an intern pool on the heap to save memory."
        },
        {
          "step": 2,
          "title": "Value Equality",
          "description": "Use .equals() to compare character contents. The == operator only checks if memory reference pointers match!"
        },
        {
          "step": 3,
          "title": "Transformation Methods",
          "description": ".toUpperCase(), .trim(), and .substring() return newly allocated String instances."
        }
      ],
      "keyTerms": [
        {
          "term": "Immutability",
          "definition": "An object whose state cannot be modified after construction."
        },
        {
          "term": ".equals()",
          "definition": "Compares the actual character contents of two strings for equality."
        },
        {
          "term": "String Pool",
          "definition": "A dedicated memory area in the heap where literal strings are cached and deduplicated."
        }
      ],
      "realWorldExample": "A Java String is like a monument carved in stone: you cannot edit the inscription; to make a change, you must carve an entirely new monument.",
      "timeComplexity": "O(N) for transformations",
      "spaceComplexity": "O(N)",
      "whenToUse": "Text storage, IDs, messages, file paths, and wherever safe, thread-safe values are needed.",
      "commonMistakes": [
        "Using == instead of .equals() to compare string values",
        "Expecting s.toUpperCase() to change s in-place (must assign: s = s.toUpperCase())",
        "Concatenating strings inside large loops with + operator (creates O(N^2) temporary objects)"
      ],
      "diagramType": "java-variables-types"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why does 'new String(\"test\") == \"test\"' evaluate to false in Java?",
        "options": [
          "The strings have different lengths",
          "The '==' operator checks if both references point to the exact same memory address on the heap",
          "Java strings cannot be compared",
          "The String constructor modifies casing"
        ],
        "correct": 1,
        "explanation": "'==' checks memory identity. Use .equals() to compare the actual character contents."
      }
    ],
    "logicHints": {
      "approach": "Demonstrate == reference comparison vs .equals() content comparison, then use trim and upper.",
      "keySteps": [
        "Compare s1 == s2 vs s1.equals(s2)",
        "Clean phrase with trim()",
        "Inspect uppercase"
      ],
      "pseudocode": "PRINT (s1 == s2), PRINT s1.equals(s2), PRINT phrase.trim().toUpperCase()"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        String s1 = \"Java\";\n        String s2 = new String(\"Java\");\n\n        System.out.println(\"Reference equality (==): \" + (s1 == s2));\n        System.out.println(\"Value equality (.equals): \" + s1.equals(s2));\n\n        String phrase = \"  Hello OpenJDK Platform  \";\n        System.out.println(\"Cleaned: [\" + phrase.trim() + \"]\");\n        System.out.println(\"Upper: \" + phrase.toUpperCase().trim());\n        System.out.println(\"Contains 'Platform': \" + phrase.contains(\"Platform\"));\n    }\n}",
    "order": 21
  },
  "java-stringbuilder": {
    "id": "java-stringbuilder",
    "title": "StringBuilder & Efficient Manipulation",
    "category": "Strings",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "🔨",
    "concept": {
      "summary": "High-performance mutable character sequence for dynamic string construction.",
      "whatIsIt": "StringBuilder provides a mutable buffer of characters that can be modified, appended, inserted, and reversed in-place without creating intermediate String objects.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Dynamic Buffer",
          "description": "Maintains an internal char[] array that doubles capacity when filled."
        },
        {
          "step": 2,
          "title": "In-Place Modification",
          "description": "Appends or modifies characters in O(1) amortized time."
        },
        {
          "step": 3,
          "title": "Final Export",
          "description": "Calling sb.toString() packages the final character array into an immutable String."
        }
      ],
      "keyTerms": [
        {
          "term": "StringBuilder",
          "definition": "A non-thread-safe, high-performance mutable string builder."
        },
        {
          "term": ".append()",
          "definition": "Appends the string representation of any type to the buffer end."
        },
        {
          "term": ".reverse()",
          "definition": "Reverses the sequence of characters directly in-place."
        }
      ],
      "realWorldExample": "If String is a carved stone tablet, StringBuilder is a whiteboard: you can write, erase, and append notes rapidly before photographing the final result.",
      "timeComplexity": "O(1) amortized append, O(N) reverse",
      "spaceComplexity": "O(N)",
      "whenToUse": "Whenever building strings inside loops, formatting CSVs, or constructing SQL/JSON dynamically.",
      "commonMistakes": [
        "Using StringBuilder for trivial two-word literals where \"a\" + \"b\" is optimized at compile-time",
        "Forgetting to call .toString() when passing the result to methods expecting String",
        "Using slower StringBuffer when single-threaded execution is sufficient"
      ],
      "diagramType": "java-variables-types"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "When should you prefer StringBuilder over String concatenation with '+'?",
        "options": [
          "Always, even for 2 simple literal words",
          "When appending characters or strings repeatedly inside loops to avoid O(N^2) heap allocations",
          "Only when multi-threading is required",
          "Never, StringBuilder is deprecated"
        ],
        "correct": 1,
        "explanation": "StringBuilder prevents allocating thousands of short-lived immutable String objects inside loops."
      }
    ],
    "logicHints": {
      "approach": "Instantiate StringBuilder, append parts, print, then reverse in-place.",
      "keySteps": [
        "StringBuilder sb = new StringBuilder();",
        "sb.append(...);",
        "sb.reverse();"
      ],
      "pseudocode": "sb = NEW StringBuilder(); sb.append('Java'); sb.append(' Platform'); PRINT sb.reverse();"
    },
    "referenceSolution": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder();\n        sb.append(\"Java\");\n        sb.append(\" Virtual \");\n        sb.append(\"Machine\");\n\n        System.out.println(\"Built: \" + sb.toString());\n\n        sb.reverse();\n        System.out.println(\"Reversed: \" + sb.toString());\n    }\n}",
    "order": 22
  },
  "java-string-tokenizer-palindrome": {
    "id": "java-string-tokenizer-palindrome",
    "order": 23,
    "title": "String Palindrome, Anagram & StringTokenizer",
    "category": "Strings",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "✂️",
    "concept": {
      "summary": "Tokenize lines of text/numbers using `java.util.StringTokenizer` (and `String.split`), test two-pointer palindromes, and check anagrams.",
      "whatIsIt": "Classic Java string-processing technique demonstrating `StringTokenizer` token counting/summing alongside classic String interview checks.",
      "howItWorks": [
        {
          "step": 1,
          "title": "StringTokenizer",
          "description": "StringTokenizer st = new StringTokenizer(line); iterates st.hasMoreTokens() / st.nextToken()."
        },
        {
          "step": 2,
          "title": "Two-Pointer Palindrome",
          "description": "Compare charAt(left++) and charAt(right--) in O(N) time, O(1) space."
        },
        {
          "step": 3,
          "title": "Anagram Check",
          "description": "Sort char[] arrays from both normalized strings and compare via Arrays.equals()."
        }
      ],
      "keyTerms": [
        {
          "term": "StringTokenizer",
          "definition": "Legacy java.util tokenizer splitting strings cleanly by whitespace or custom delimiters."
        },
        {
          "term": "Arrays.equals(a, b)",
          "definition": "Compares contents of two arrays element-by-element (never use a == b!)."
        }
      ],
      "realWorldExample": "Tokenizers split CSV lines and space-separated integer lists rapidly in competitive programming and compilers.",
      "timeComplexity": "O(N log N) anagram / O(N) palindrome",
      "spaceComplexity": "O(N)",
      "whenToUse": "Splitting inputs, validating palindromes/anagrams, and word counting.",
      "commonMistakes": [
        "Comparing Strings with == instead of .equals()",
        "Calling Arrays.equals without converting Strings via toCharArray() first"
      ],
      "diagramType": "java-string-tokenizer-palindrome"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which method retrieves the next piece from a `StringTokenizer st`?",
        "options": [
          "st.next()",
          "st.nextToken()",
          "st.read()",
          "st.pop()"
        ],
        "correct": 1,
        "explanation": "StringTokenizer uses hasMoreTokens() and nextToken()."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Why must you compare Java Strings using `.equals()` instead of `==`?",
        "options": [
          "Strings cannot use ==",
          "== checks object reference equality in memory rather than character contents",
          ".equals() ignores case automatically",
          "== is slower"
        ],
        "correct": 1,
        "explanation": "== tests whether two references point to the exact same String object."
      }
    ],
    "logicHints": {
      "approach": "Use StringTokenizer to count/sum integer tokens, two-pointer loop for palindrome, and sorted char[] for anagrams.",
      "keySteps": [
        "Step 1: StringTokenizer st = new StringTokenizer(\"10 20 35 45\"); sum Integer.parseInt(st.nextToken())",
        "Step 2: Two-pointer check s.charAt(l) != s.charAt(r)",
        "Step 3: Sort char arrays for anagram comparison"
      ],
      "pseudocode": "WHILE st.hasMoreTokens(): sum += Integer.parseInt(st.nextToken())"
    },
    "referenceSolution": "import java.util.*;\n\npublic class Main {\n    static boolean isPalindrome(String s) {\n        String clean = s.toLowerCase();\n        int l = 0, r = clean.length() - 1;\n        while (l < r) {\n            if (clean.charAt(l++) != clean.charAt(r--)) return false;\n        }\n        return true;\n    }\n\n    static boolean isAnagram(String a, String b) {\n        char[] ca = a.toLowerCase().replaceAll(\"\\\\s+\", \"\").toCharArray();\n        char[] cb = b.toLowerCase().replaceAll(\"\\\\s+\", \"\").toCharArray();\n        Arrays.sort(ca); Arrays.sort(cb);\n        return Arrays.equals(ca, cb);\n    }\n\n    public static void main(String[] args) {\n        StringTokenizer st = new StringTokenizer(\"12 25 38 45\");\n        int sum = 0;\n        while (st.hasMoreTokens()) sum += Integer.parseInt(st.nextToken());\n        System.out.println(\"Token sum: \" + sum);\n        System.out.println(\"isPalindrome('Madam'): \" + isPalindrome(\"Madam\"));\n        System.out.println(\"isAnagram('Listen', 'Silent'): \" + isAnagram(\"Listen\", \"Silent\"));\n    }\n}"
  },
  "java-classes-objects": {
    "id": "java-classes-objects",
    "title": "Classes, Objects & Constructors",
    "category": "Object-Oriented Programming",
    "level": "advanced",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🏛️",
    "concept": {
      "summary": "Blueprints, heap object instantiation, constructors, and instance fields.",
      "whatIsIt": "A class defines a new reference type specifying fields (data/state) and methods (behavior). An object is a concrete instance allocated on the heap.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Constructor Invocation",
          "description": "new BankAccount(...) allocates heap memory and runs the constructor initialization."
        },
        {
          "step": 2,
          "title": "this Reference",
          "description": "The 'this' keyword refers to the current executing instance object."
        },
        {
          "step": 3,
          "title": "Encapsulated State",
          "description": "Instance fields store independent values per object instance."
        }
      ],
      "keyTerms": [
        {
          "term": "Constructor",
          "definition": "A special method matching the class name invoked upon new instantiation."
        },
        {
          "term": "this",
          "definition": "Reference to the current object executing the method."
        },
        {
          "term": "Instance Variable",
          "definition": "A variable declared inside a class but outside methods, owned by each object."
        }
      ],
      "realWorldExample": "A Class is an architectural blueprint for a house; an Object is the physical brick-and-mortar home built on an address in town.",
      "timeComplexity": "O(1) instantiation",
      "spaceComplexity": "O(1) per instance",
      "whenToUse": "Modeling real-world entities (users, accounts, orders, game entities, data models).",
      "commonMistakes": [
        "Adding a return type to a constructor (turning it into a regular method: void BankAccount() is not a constructor!)",
        "Confusing class static fields with instance fields",
        "Calling methods on a reference that is null (NullPointerException)"
      ],
      "diagramType": "java-classes-objects"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the role of the 'this' keyword in Java?",
        "options": [
          "It refers to the parent superclass",
          "It refers to the current instance of the class",
          "It imports packages",
          "It allocates new heap memory"
        ],
        "correct": 1,
        "explanation": "'this' refers to the calling object instance, resolving ambiguities between fields and parameter names."
      }
    ],
    "logicHints": {
      "approach": "Define BankAccount with owner and balance, constructor, deposit and withdraw methods.",
      "keySteps": [
        "Define fields owner & balance",
        "Add constructor with this.owner = owner",
        "Add deposit and withdraw methods"
      ],
      "pseudocode": "CLASS BankAccount: constructor(owner, balance): this.owner=owner; this.balance=balance"
    },
    "referenceSolution": "public class Main {\n    static class BankAccount {\n        private String owner;\n        private double balance;\n\n        public BankAccount(String owner, double initialDeposit) {\n            this.owner = owner;\n            this.balance = initialDeposit;\n        }\n\n        public void deposit(double amount) {\n            if (amount > 0) balance += amount;\n        }\n\n        public boolean withdraw(double amount) {\n            if (amount <= balance) {\n                balance -= amount;\n                return true;\n            }\n            return false;\n        }\n\n        public void printSummary() {\n            System.out.println(\"Account: \" + owner + \" | Balance: $\" + balance);\n        }\n    }\n\n    public static void main(String[] args) {\n        BankAccount acc = new BankAccount(\"Alice\", 500.0);\n        acc.deposit(250.0);\n        acc.withdraw(100.0);\n        acc.printSummary();\n    }\n}",
    "order": 24
  },
  "java-constructors-this-static": {
    "id": "java-constructors-this-static",
    "order": 25,
    "title": "Constructor Overloading, this & static Members",
    "category": "Object-Oriented Programming",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "12 min",
    "icon": "🏗️",
    "concept": {
      "summary": "Chain constructors cleanly using `this(...)`, resolve field shadowing with `this.field`, and share class-wide state via `static` counters/blocks.",
      "whatIsIt": "Core OOP foundation distinguishing per-instance memory (fields) from shared class-level memory (`static` fields and `static` methods).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Constructor Chaining",
          "description": "this(args...) delegates from a simpler constructor to the full constructor (must be line 1)."
        },
        {
          "step": 2,
          "title": "this Reference",
          "description": "this.name = name disambiguates instance field from constructor parameter."
        },
        {
          "step": 3,
          "title": "static Counter",
          "description": "static int count increments across every created instance."
        }
      ],
      "keyTerms": [
        {
          "term": "this(...)",
          "definition": "Invokes another constructor in the same class; must be the first statement."
        },
        {
          "term": "static Field",
          "definition": "Class-level variable shared by all instances (exists even with 0 objects)."
        }
      ],
      "realWorldExample": "Auto-generating sequential IDs or tracking active connection counts across objects.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Providing default + full constructors and tracking class-level metadata.",
      "commonMistakes": [
        "Putting `this(...)` after another statement inside a constructor (compile error)",
        "Accessing non-static instance fields directly inside a static method without an object"
      ],
      "diagramType": "java-constructors-this-static"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Where must a `this(...)` constructor call appear inside another constructor?",
        "options": [
          "Anywhere",
          "As the very first statement",
          "At the very end",
          "Inside a try block"
        ],
        "correct": 1,
        "explanation": "Java requires `this(...)` or `super(...)` to be the very first statement in a constructor."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Can a `static` method directly access an instance field `this.name` without an object?",
        "options": [
          "Yes",
          "No, static methods have no `this` instance reference",
          "Only if public",
          "Only inside main()"
        ],
        "correct": 1,
        "explanation": "Static methods belong to the class, not any individual object."
      }
    ],
    "logicHints": {
      "approach": "Build a Student class with chained constructors, static studentCount, and this.name assignment.",
      "keySteps": [
        "Step 1: Add private static int count = 0",
        "Step 2: Add Student() calling this(\"Guest\", 0) and Student(String name, int roll)",
        "Step 3: Increment count++ inside the primary constructor"
      ],
      "pseudocode": "CLASS Student: static count++; Student() -> this(\"Guest\", 0)"
    },
    "referenceSolution": "public class Main {\n    static class Student {\n        private static int count = 0;\n        private final String name;\n        private final int roll;\n\n        Student() {\n            this(\"Unnamed\", 0);\n        }\n\n        Student(String name, int roll) {\n            this.name = name;\n            this.roll = roll;\n            count++;\n        }\n\n        static int getCount() { return count; }\n        void print() { System.out.println(\"Roll \" + roll + \": \" + name); }\n    }\n\n    public static void main(String[] args) {\n        Student s1 = new Student(\"Aarav\", 101);\n        Student s2 = new Student(\"Diya\", 102);\n        Student s3 = new Student();\n        s1.print(); s2.print(); s3.print();\n        System.out.println(\"Total Student objects created: \" + Student.getCount());\n    }\n}"
  },
  "java-encapsulation": {
    "id": "java-encapsulation",
    "title": "Encapsulation & Access Modifiers",
    "category": "Object-Oriented Programming",
    "level": "advanced",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🛡️",
    "concept": {
      "summary": "Data hiding with private fields and controlled getters/setters.",
      "whatIsIt": "Encapsulation bundles data and methods operating on that data within a class while restricting direct access to internal state from outside the class.",
      "howItWorks": [
        {
          "step": 1,
          "title": "private Fields",
          "description": "Hides fields so external code cannot corrupt values directly."
        },
        {
          "step": 2,
          "title": "Public Getters",
          "description": "Provides controlled read access to private variables."
        },
        {
          "step": 3,
          "title": "Public Setters with Validation",
          "description": "Validates incoming values before updating internal state."
        }
      ],
      "keyTerms": [
        {
          "term": "private",
          "definition": "Access modifier restricting visibility strictly to the enclosing class."
        },
        {
          "term": "public",
          "definition": "Access modifier granting universal visibility across all classes."
        },
        {
          "term": "Setter validation",
          "definition": "Business logic ensuring invalid values are rejected before altering fields."
        }
      ],
      "realWorldExample": "Encapsulation is like an ATM machine: cash drawers are secured inside an armored vault; customers interact only via keypad and screen.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Always practice encapsulation for class fields to maintain object integrity.",
      "commonMistakes": [
        "Making fields public for convenience (violating encapsulation)",
        "Writing setters that do no validation when business rules exist",
        "Returning direct references to mutable internal arrays or collections in getters"
      ],
      "diagramType": "java-classes-objects"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why should instance fields usually be declared as 'private'?",
        "options": [
          "Because Java requires all fields to be private",
          "To enforce encapsulation, hiding internal state and preventing corrupt direct modifications",
          "To make them run faster in memory",
          "To automatically generate database tables"
        ],
        "correct": 1,
        "explanation": "Private fields protect internal state, allowing setters to enforce validation rules."
      }
    ],
    "logicHints": {
      "approach": "Create Employee with private id & salary, add getter and validated setter.",
      "keySteps": [
        "private double salary;",
        "public void setSalary(double s) { if (s >= 30000) salary = s; }"
      ],
      "pseudocode": "CLASS Employee: PRIVATE salary; SET_SALARY(val): IF val >= 30000: salary = val"
    },
    "referenceSolution": "public class Main {\n    static class Employee {\n        private String id;\n        private double salary;\n\n        public Employee(String id, double salary) {\n            this.id = id;\n            setSalary(salary);\n        }\n\n        public String getId() { return id; }\n\n        public double getSalary() { return salary; }\n\n        public void setSalary(double salary) {\n            if (salary >= 30000.0) {\n                this.salary = salary;\n            } else {\n                System.out.println(\"Salary must meet minimum threshold ($30,000)\");\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        Employee emp = new Employee(\"EMP-402\", 65000.0);\n        System.out.println(\"Emp ID: \" + emp.getId() + \" | Salary: $\" + emp.getSalary());\n        emp.setSalary(20000.0); // Rejected\n    }\n}",
    "order": 26
  },
  "java-inheritance": {
    "id": "java-inheritance",
    "title": "Inheritance & Polymorphism",
    "category": "Object-Oriented Programming",
    "level": "advanced",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🧬",
    "concept": {
      "summary": "Class hierarchy, super keyword, method overriding, and polymorphic dispatch.",
      "whatIsIt": "Inheritance allows a subclass to inherit fields and methods from a superclass using extends. Polymorphism allows a superclass variable to refer to any subclass instance.",
      "howItWorks": [
        {
          "step": 1,
          "title": "extends Keyword",
          "description": "Declares that the child class inherits capabilities from the parent."
        },
        {
          "step": 2,
          "title": "super() Call",
          "description": "Invokes the parent constructor to initialize inherited fields."
        },
        {
          "step": 3,
          "title": "@Override & Dynamic Dispatch",
          "description": "Subclass overrides parent methods; JVM calls the actual runtime object's method."
        }
      ],
      "keyTerms": [
        {
          "term": "extends",
          "definition": "Java keyword establishing single inheritance between classes."
        },
        {
          "term": "super",
          "definition": "Keyword referring to the immediate superclass members or constructor."
        },
        {
          "term": "Dynamic Polymorphism",
          "definition": "Resolving method calls at runtime based on the actual object type on the heap."
        }
      ],
      "realWorldExample": "A Vehicle is a general concept; a Car is a specific Vehicle. A Car inherits wheels and engine, but adds air conditioning and headlights.",
      "timeComplexity": "O(1) method dispatch",
      "spaceComplexity": "O(1)",
      "whenToUse": "Modeling 'is-a' relationships and designing extensible frameworks.",
      "commonMistakes": [
        "Trying to extend multiple classes with extends A, B (Java only allows single class inheritance)",
        "Forgetting to call super() when parent constructor has parameters",
        "Changing method parameter types when attempting to override (which creates an overload instead of an override)"
      ],
      "diagramType": "java-classes-objects"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Can a Java class inherit from multiple superclasses simultaneously using 'extends'?",
        "options": [
          "Yes, using comma separation: extends ClassA, ClassB",
          "No, Java only allows single class inheritance to avoid the diamond problem",
          "Yes, if both classes are abstract",
          "Only in static nested classes"
        ],
        "correct": 1,
        "explanation": "Java restricts class inheritance to a single parent to prevent ambiguities (the diamond problem)."
      }
    ],
    "logicHints": {
      "approach": "Define base Vehicle and subclass ElectricCar that overrides startEngine.",
      "keySteps": [
        "class Vehicle { ... }",
        "class ElectricCar extends Vehicle { super(brand); @Override startEngine() }"
      ],
      "pseudocode": "CLASS Vehicle: method startEngine(); CLASS ElectricCar EXTENDS Vehicle: OVERRIDE startEngine()"
    },
    "referenceSolution": "public class Main {\n    static class Vehicle {\n        protected String brand;\n\n        public Vehicle(String brand) { this.brand = brand; }\n\n        public void startEngine() {\n            System.out.println(brand + \" engine starts humming.\");\n        }\n    }\n\n    static class ElectricCar extends Vehicle {\n        private int batteryPercent;\n\n        public ElectricCar(String brand, int batteryPercent) {\n            super(brand);\n            this.batteryPercent = batteryPercent;\n        }\n\n        @Override\n        public void startEngine() {\n            System.out.println(brand + \" silently powers on with \" + batteryPercent + \"% battery.\");\n        }\n    }\n\n    public static void main(String[] args) {\n        Vehicle myVehicle = new ElectricCar(\"Tesla\", 88);\n        myVehicle.startEngine(); // Polymorphic method dispatch\n    }\n}",
    "order": 27
  },
  "java-method-overriding-super": {
    "id": "java-method-overriding-super",
    "order": 28,
    "title": "Method Overriding, super & Dynamic Dispatch",
    "category": "Object-Oriented Programming",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "14 min",
    "icon": "🎭",
    "concept": {
      "summary": "Achieve runtime polymorphism when a base class reference invokes an overridden subclass method dynamically at runtime.",
      "whatIsIt": "While overloading is resolved at compile time, overriding (`@Override`) uses Dynamic Method Dispatch via the JVM vtable based on the runtime object type.",
      "howItWorks": [
        {
          "step": 1,
          "title": "super(...) & super.method()",
          "description": "Invoke parent constructors or extend parent behavior inside subclass overrides."
        },
        {
          "step": 2,
          "title": "@Override Annotation",
          "description": "Tells javac to verify you actually matched a parent method signature."
        },
        {
          "step": 3,
          "title": "Upcasting & Dispatch",
          "description": "Payment p = new UPIPayment(); calls UPIPayment.pay() dynamically at runtime."
        }
      ],
      "keyTerms": [
        {
          "term": "Dynamic Method Dispatch",
          "definition": "JVM selects overridden method based on the actual object type at runtime, not reference type."
        },
        {
          "term": "@Override",
          "definition": "Compile-time check preventing accidental typo bugs in method signatures."
        }
      ],
      "realWorldExample": "Payment gateways define `Payment.pay(amt)` and dispatch dynamically to CreditCard, UPI, or NetBanking handlers.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Extensibility via polymorphic base references without long if-else chains.",
      "commonMistakes": [
        "Reducing visibility in subclass override (e.g. parent `public` overridden as `private` -> compile error)",
        "Omitting `@Override` and accidentally overloading with a slightly different parameter type"
      ],
      "diagramType": "java-method-overriding-super"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "Given `Animal a = new Dog(); a.sound();`, which `sound()` runs if `Dog` overrides `Animal.sound()`?",
        "options": [
          "Animal.sound()",
          "Dog.sound() via Dynamic Method Dispatch",
          "Compile error",
          "Depends on return type"
        ],
        "correct": 1,
        "explanation": "At runtime, JVM dispatches overridden instance methods using the actual object type (Dog)."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What does `@Override` check at compile time?",
        "options": [
          "Performance speed",
          "That the method truly matches an inherited or interface method signature",
          "That fields are private",
          "That method is static"
        ],
        "correct": 1,
        "explanation": "@Override catches mismatched names or parameter lists immediately during compilation."
      }
    ],
    "logicHints": {
      "approach": "Define base Employee with bonus(), subclass Developer/Manager overriding bonus() using super, iterate Employee[].",
      "keySteps": [
        "Step 1: Parent Employee with calculateBonus()",
        "Step 2: Subclass Manager calling super.calculateBonus() + extra",
        "Step 3: Loop Employee[] demonstrating dynamic dispatch"
      ],
      "pseudocode": "Employee[] team = {new Developer(), new Manager()}; CALL e.bonus()"
    },
    "referenceSolution": "public class Main {\n    static class Employee {\n        protected String name;\n        protected double base;\n        Employee(String name, double base) { this.name = name; this.base = base; }\n        double totalPay() { return base; }\n    }\n\n    static class Manager extends Employee {\n        private final double bonus;\n        Manager(String name, double base, double bonus) { super(name, base); this.bonus = bonus; }\n        @Override double totalPay() { return super.totalPay() + bonus; }\n    }\n\n    static class Developer extends Employee {\n        Developer(String name, double base) { super(name, base); }\n        @Override double totalPay() { return super.totalPay() * 1.15; }\n    }\n\n    public static void main(String[] args) {\n        Employee[] team = { new Manager(\"Kavya\", 80000, 15000), new Developer(\"Rohan\", 60000) };\n        for (Employee e : team) {\n            System.out.printf(\"%s (%s) -> Pay: %.2f%n\", e.name, e.getClass().getSimpleName(), e.totalPay());\n        }\n    }\n}"
  },
  "java-abstract-shape-area": {
    "id": "java-abstract-shape-area",
    "order": 29,
    "title": "Abstract Class Shape (Rectangle, Triangle, Circle)",
    "category": "Object-Oriented Programming",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "14 min",
    "icon": "🔶",
    "concept": {
      "summary": "Create an `abstract class Shape` with `abstract void printArea()` implemented by `Rectangle`, `Triangle`, and `Circle` subclasses.",
      "whatIsIt": "Classic Object-Oriented polymorphism design! Abstract classes mix concrete shared fields/methods with mandatory abstract contracts.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Abstract Contract",
          "description": "abstract class Shape defines dim1, dim2 and abstract void printArea();."
        },
        {
          "step": 2,
          "title": "Concrete Subclasses",
          "description": "Rectangle (dim1 * dim2), Triangle (0.5 * dim1 * dim2), Circle (PI * r * r)."
        },
        {
          "step": 3,
          "title": "Cannot Instantiate Abstract",
          "description": "new Shape() is rejected by javac; hold Shape references to concrete shapes."
        }
      ],
      "keyTerms": [
        {
          "term": "abstract class",
          "definition": "Class that may declare abstract (bodyless) methods and cannot be instantiated directly."
        },
        {
          "term": "Concrete Subclass",
          "definition": "Non-abstract subclass that implements all inherited abstract methods."
        }
      ],
      "realWorldExample": "CAD editors store `List<Shape>` so each shape draws and calculates its own area uniformly.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Sharing partial state/implementation across a close family of subclasses.",
      "commonMistakes": [
        "Trying to write `Shape s = new Shape(...)` (compile error!)",
        "Forgetting to implement `printArea()` inside one concrete subclass"
      ],
      "diagramType": "java-abstract-shape-area"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Can you directly instantiate an `abstract class Shape` using `new Shape()`?",
        "options": [
          "Yes",
          "No, Java forbids direct instantiation of abstract classes",
          "Only if it has a constructor",
          "Only inside main()"
        ],
        "correct": 1,
        "explanation": "Abstract classes serve as incomplete blueprints for concrete subclasses."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Can an abstract class contain concrete methods WITH a body as well as constructors?",
        "options": [
          "No",
          "Yes, unlike pure legacy interfaces, abstract classes can have fields, constructors, and concrete methods",
          "Only static methods",
          "Only private constructors"
        ],
        "correct": 1,
        "explanation": "Abstract classes share fields, constructors, and helper logic with their subclasses."
      }
    ],
    "logicHints": {
      "approach": "Define abstract class Shape with dim1, dim2 and abstract printArea(); extend Rectangle, Triangle, Circle.",
      "keySteps": [
        "Step 1: abstract class Shape { int dim1, dim2; abstract void printArea(); }",
        "Step 2: Implement Rectangle, Triangle, Circle overriding printArea()"
      ],
      "pseudocode": "ABSTRACT Shape -> Rectangle, Triangle, Circle override printArea()"
    },
    "referenceSolution": "public class Main {\n    static abstract class Shape {\n        protected double dim1, dim2;\n        Shape(double d1, double d2) { this.dim1 = d1; this.dim2 = d2; }\n        abstract void printArea();\n    }\n\n    static class Rectangle extends Shape {\n        Rectangle(double l, double b) { super(l, b); }\n        @Override void printArea() { System.out.printf(\"Rectangle Area: %.2f%n\", dim1 * dim2); }\n    }\n\n    static class Triangle extends Shape {\n        Triangle(double b, double h) { super(b, h); }\n        @Override void printArea() { System.out.printf(\"Triangle Area: %.2f%n\", 0.5 * dim1 * dim2); }\n    }\n\n    static class Circle extends Shape {\n        Circle(double r) { super(r, 0); }\n        @Override void printArea() { System.out.printf(\"Circle Area: %.2f%n\", Math.PI * dim1 * dim1); }\n    }\n\n    public static void main(String[] args) {\n        Shape[] shapes = { new Rectangle(10, 5), new Triangle(8, 6), new Circle(4) };\n        for (Shape s : shapes) s.printArea();\n    }\n}"
  },
  "java-interfaces": {
    "id": "java-interfaces",
    "title": "Interfaces & Abstract Classes",
    "category": "Object-Oriented Programming",
    "level": "advanced",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "📜",
    "concept": {
      "summary": "Contractual programming and multiple interface implementation.",
      "whatIsIt": "An interface defines a contract of method signatures that implementing classes must fulfill. Unlike classes, a Java class can implement multiple interfaces.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Interface Contract",
          "description": "Declares public abstract method signatures without implementation bodies."
        },
        {
          "step": 2,
          "title": "implements Keyword",
          "description": "Class pledges to supply concrete code for all declared interface methods."
        },
        {
          "step": 3,
          "title": "Multiple Contracts",
          "description": "class Duck implements Flyable, Swimmable satisfies multiple distinct capabilities."
        }
      ],
      "keyTerms": [
        {
          "term": "interface",
          "definition": "A 100% abstract contract specifying method signatures."
        },
        {
          "term": "implements",
          "definition": "Keyword connecting a concrete class to one or more interfaces."
        },
        {
          "term": "Default method",
          "definition": "Interface method providing a default body using the 'default' keyword."
        }
      ],
      "realWorldExample": "An electrical wall socket is an interface: anything with a standard two-prong plug (lamp, laptop charger, toaster) can connect and receive power.",
      "timeComplexity": "O(1) dispatch",
      "spaceComplexity": "O(1)",
      "whenToUse": "Decoupling systems, designing APIs, and defining common behaviors across unrelated classes.",
      "commonMistakes": [
        "Trying to instantiate an interface directly: new Flyable() (compiler error)",
        "Forgetting public modifier when implementing interface methods",
        "Confusing abstract class (which can have instance state) with interface"
      ],
      "diagramType": "java-classes-objects"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Can a single Java class implement more than one interface?",
        "options": [
          "No, only one interface is allowed",
          "Yes, Java supports multiple interface implementation via comma separation",
          "Only if the interfaces have the same method signatures",
          "Only when using abstract classes"
        ],
        "correct": 1,
        "explanation": "Java permits implementing multiple interfaces ('implements A, B'), achieving multiple inheritance of specifications."
      }
    ],
    "logicHints": {
      "approach": "Define Flyable and Swimmable interfaces and implement both in Duck.",
      "keySteps": [
        "interface Flyable { void fly(); }",
        "class Duck implements Flyable, Swimmable"
      ],
      "pseudocode": "INTERFACE Flyable; INTERFACE Swimmable; CLASS Duck IMPLEMENTS Flyable, Swimmable"
    },
    "referenceSolution": "public class Main {\n    interface Flyable {\n        void fly();\n    }\n\n    interface Swimmable {\n        void swim();\n    }\n\n    static class Duck implements Flyable, Swimmable {\n        @Override\n        public void fly() {\n            System.out.println(\"Duck is soaring over the lake.\");\n        }\n\n        @Override\n        public void swim() {\n            System.out.println(\"Duck is paddling on water.\");\n        }\n    }\n\n    public static void main(String[] args) {\n        Duck donald = new Duck();\n        donald.fly();\n        donald.swim();\n    }\n}",
    "order": 30
  },
  "java-inner-anonymous-classes": {
    "id": "java-inner-anonymous-classes",
    "order": 31,
    "title": "Inner, Static Nested & Anonymous Classes",
    "category": "Object-Oriented Programming",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "12 min",
    "icon": "🪆",
    "concept": {
      "summary": "Define classes inside other classes: member inner classes, static nested classes, local classes inside methods, and anonymous classes that implement an interface on the spot.",
      "whatIsIt": "Java lets you nest a class when it only makes sense together with its outer class. A member inner class belongs to an outer object and can use its private fields. A static nested class does not need an outer object. An anonymous class has no name and is created once, usually to implement an interface or override a method inline.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Member inner class",
          "description": "Create it through an outer object: outer.new Department(\"CSE\"). It can read the outer class's private fields."
        },
        {
          "step": 2,
          "title": "Static nested class",
          "description": "Use it like a normal class: Main.Counter.add(). It can only use static members of the outer class."
        },
        {
          "step": 3,
          "title": "Anonymous class / lambda",
          "description": "new Greeting() { public void greet(...) {...} } implements the interface inline; for one-method interfaces a lambda is shorter."
        }
      ],
      "keyTerms": [
        {
          "term": "Inner Class",
          "definition": "A non-static class declared inside another class; each object is tied to an outer object."
        },
        {
          "term": "Static Nested Class",
          "definition": "A static class inside another class; it needs no outer object."
        },
        {
          "term": "Local Class",
          "definition": "A class declared inside a method and visible only there."
        },
        {
          "term": "Anonymous Class",
          "definition": "A class with no name, declared and instantiated in one expression."
        }
      ],
      "realWorldExample": "Event listeners in Swing/AWT (a JNTUH GUI unit topic) are usually written as anonymous classes, e.g. button.addActionListener(new ActionListener() {...}).",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Helper classes used by only one class, event handlers, and quick one-time interface implementations.",
      "commonMistakes": [
        "Writing new Department() from static main without an outer object (compile error)",
        "Trying to read instance fields from a static nested class",
        "Forgetting the semicolon after the closing brace of an anonymous class",
        "Using a lambda for an interface that has more than one abstract method"
      ],
      "diagramType": "java-inner-anonymous-classes"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How do you create an object of a member inner class Dept from static main?",
        "options": [
          "new Dept()",
          "Main.new Dept()",
          "outer.new Dept()",
          "Dept.create()"
        ],
        "correct": 2,
        "explanation": "A member inner class needs an outer object, so you write outer.new Dept()."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Which nested class can be used without creating an outer object?",
        "options": [
          "Member inner class",
          "Static nested class",
          "Local class",
          "None of them"
        ],
        "correct": 1,
        "explanation": "A static nested class is not tied to an outer instance."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What does an anonymous class do?",
        "options": [
          "Declares a class with a hidden name to reuse many times",
          "Declares and creates a one-time class in a single expression",
          "Makes a class private",
          "Prevents inheritance"
        ],
        "correct": 1,
        "explanation": "An anonymous class is defined and instantiated at the same place, usually used once."
      }
    ],
    "logicHints": {
      "approach": "Write one small example of each kind of nested class and call it from main.",
      "keySteps": [
        "Step 1: Add a private field to Main and an inner class that prints it",
        "Step 2: Create the inner object with outer.new Inner()",
        "Step 3: Add a static nested class with a static method and call it",
        "Step 4: Declare a local class inside a method",
        "Step 5: Implement an interface with an anonymous class, then with a lambda"
      ],
      "pseudocode": "class Main {\n  private String college\n  class Department { show() uses college }\n  static class Counter { static add() }\n}\nGreeting g = new Greeting() { greet(name) {...} }"
    },
    "referenceSolution": "// Inner, Static Nested, Local & Anonymous Classes\ninterface Greeting {\n    void greet(String name);\n}\n\npublic class Main {\n    private String college = \"JNTUH\";\n    private static int studentCount = 0;\n\n    // 1. Member inner class: needs an outer object, can read its private fields\n    class Department {\n        String name;\n        Department(String name) { this.name = name; }\n        void show() { System.out.println(name + \" department of \" + college); }\n    }\n\n    // 2. Static nested class: no outer object needed, sees only static members\n    static class Counter {\n        static void add() { studentCount++; }\n    }\n\n    void localClassDemo() {\n        // 3. Local class: declared inside a method, visible only here\n        class Topper {\n            void announce(String n, double cgpa) { System.out.println(\"Topper: \" + n + \" (\" + cgpa + \")\"); }\n        }\n        new Topper().announce(\"Anjali\", 9.6);\n    }\n\n    public static void main(String[] args) {\n        Main outer = new Main();\n        Main.Department cse = outer.new Department(\"CSE\");\n        cse.show();\n\n        Counter.add();\n        Counter.add();\n        System.out.println(\"Students registered: \" + studentCount);\n\n        outer.localClassDemo();\n\n        // 4. Anonymous class: implements an interface inline, used once\n        Greeting telugu = new Greeting() {\n            @Override\n            public void greet(String name) { System.out.println(\"Namaskaram, \" + name + \"!\"); }\n        };\n        telugu.greet(\"Ravi\");\n\n        // 5. Same interface with a lambda (only works for one-method interfaces)\n        Greeting english = name -> System.out.println(\"Hello, \" + name + \"!\");\n        english.greet(\"Sita\");\n    }\n}\n"
  },
  "java-final-nested-enums": {
    "id": "java-final-nested-enums",
    "order": 32,
    "title": "final Keyword, Packages Scope & enum",
    "category": "Object-Oriented Programming",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "12 min",
    "icon": "🔒",
    "concept": {
      "summary": "Lock constants, methods, and classes using `final`, understand package-private vs public access, and model fixed sets cleanly with Java `enum`.",
      "whatIsIt": "Essential Java modifier and enum semantics: `final` variable (immutable value), `final` method (cannot override), `final` class (cannot extend, like `String`), and type-safe `enum` constants.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Three Uses of final",
          "description": "final var = constant; final method = no override; final class = no subclass."
        },
        {
          "step": 2,
          "title": "Package Access Rules",
          "description": "Classes without modifiers have package-private visibility; protected adds subclass access."
        },
        {
          "step": 3,
          "title": "Rich Java Enums",
          "description": "Enums can hold fields, constructors, and methods cleanly (not just integer numbers!)."
        }
      ],
      "keyTerms": [
        {
          "term": "final Class",
          "definition": "Prevents inheritance (e.g. java.lang.String, Integer)."
        },
        {
          "term": "enum",
          "definition": "Type-safe fixed set of singleton constants that work seamlessly in switch statements."
        }
      ],
      "realWorldExample": "Order statuses (PENDING, PAID, SHIPPED) and HTTP status categories use `enum` with associated metadata instead of brittle magic integers.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Modeling fixed states, immutability guarantees, and preventing unintended inheritance.",
      "commonMistakes": [
        "Trying to extend a `final` class or reassign a `final` reference",
        "Confusing `final` (cannot reassign/override) with `finally` (exception cleanup) or `finalize()`"
      ],
      "diagramType": "java-final-nested-enums"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What happens if a method is declared `final` in a parent class?",
        "options": [
          "It runs only once",
          "Subclasses cannot override it",
          "It becomes static automatically",
          "It cannot return values"
        ],
        "correct": 1,
        "explanation": "final on a method forbids overriding in subclasses."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which standard Java class is `final` so nobody can subclass it?",
        "options": [
          "ArrayList",
          "Object",
          "String",
          "Exception"
        ],
        "correct": 2,
        "explanation": "java.lang.String is declared final for security, caching, and immutability."
      }
    ],
    "logicHints": {
      "approach": "Define a Grade or Priority enum with fields/methods and demonstrate final constants + switch on enum.",
      "keySteps": [
        "Step 1: enum Grade with score threshold & description",
        "Step 2: final double PASS_MARK = 40.0",
        "Step 3: Loop Grade.values() printing each constant"
      ],
      "pseudocode": "ENUM Grade { O(90), A(80), B(60) } -> Grade.values()"
    },
    "referenceSolution": "public class Main {\n    enum Priority {\n        LOW(1, \"Routine\"), MEDIUM(2, \"Normal\"), HIGH(3, \"Urgent\");\n        final int level;\n        final String label;\n        Priority(int level, String label) { this.level = level; this.label = label; }\n    }\n\n    static final class Config {\n        static final String COLLEGE = \"SmartCompiler CS\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"Config: \" + Config.COLLEGE);\n        for (Priority p : Priority.values()) {\n            System.out.println(p + \" -> level=\" + p.level + \" (\" + p.label + \")\");\n        }\n    }\n}"
  },
  "java-exceptions-try-catch": {
    "id": "java-exceptions-try-catch",
    "title": "Exception Handling (try-catch-finally)",
    "category": "Robustness & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🛡️",
    "concept": {
      "summary": "Handling runtime errors safely using try, catch, finally, and custom exceptions.",
      "whatIsIt": "Java uses exception objects derived from Throwable to signal errors. Checked exceptions must be handled or declared; unchecked exceptions represent runtime bugs.",
      "howItWorks": [
        {
          "step": 1,
          "title": "try Block",
          "description": "Encloses statements that may throw an exception during execution."
        },
        {
          "step": 2,
          "title": "catch Block",
          "description": "Catches matching exception types and executes recovery logic."
        },
        {
          "step": 3,
          "title": "finally Block",
          "description": "Always executes regardless of whether an exception occurred, ensuring resource cleanup."
        }
      ],
      "keyTerms": [
        {
          "term": "ArithmeticException",
          "definition": "Unchecked exception thrown on illegal math like division by zero."
        },
        {
          "term": "finally",
          "definition": "Guaranteed cleanup block executed after try/catch exits."
        },
        {
          "term": "throw vs throws",
          "definition": "throw triggers an exception object; throws declares potential exceptions in a method signature."
        }
      ],
      "realWorldExample": "A try-catch block is like a trapeze safety net: you attempt the aerial maneuver in 'try'; if you slip, the net catches you before hitting the floor.",
      "timeComplexity": "O(1) regular, O(stack depth) on throw",
      "spaceComplexity": "O(1)",
      "whenToUse": "File I/O, network requests, user input parsing, and arithmetic division guards.",
      "commonMistakes": [
        "Catching generic Exception or Throwable and leaving the catch block empty (swallowing errors)",
        "Expecting code after an unhandled exception to execute",
        "Putting catch(Exception) before more specific subclass catches"
      ],
      "diagramType": "java-exceptions-try-catch"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "When does the 'finally' block execute in Java?",
        "options": [
          "Only when an exception is thrown",
          "Only when no exception is thrown",
          "Always, whether an exception is caught or not thrown at all",
          "Only if System.exit is called"
        ],
        "correct": 2,
        "explanation": "'finally' is guaranteed to execute following try/catch completion."
      }
    ],
    "logicHints": {
      "approach": "Wrap division a / b in try block and catch ArithmeticException.",
      "keySteps": [
        "try { return a / b; }",
        "catch (ArithmeticException e) { ... return 0; }",
        "finally { System.out.println(...); }"
      ],
      "pseudocode": "TRY result = a / b CATCH ArithmeticException RETURN 0 FINALLY cleanup()"
    },
    "referenceSolution": "public class Main {\n    public static int safeDivide(int a, int b) {\n        try {\n            return a / b;\n        } catch (ArithmeticException e) {\n            System.out.println(\"Caught division error: \" + e.getMessage());\n            return 0;\n        } finally {\n            System.out.println(\"Execution cleanup completed.\");\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"10 / 2 = \" + safeDivide(10, 2));\n        System.out.println(\"10 / 0 = \" + safeDivide(10, 0));\n    }\n}",
    "order": 33
  },
  "java-multi-catch-nested-try": {
    "id": "java-multi-catch-nested-try",
    "order": 34,
    "title": "Multiple catch, Nested try & Built-in Exceptions",
    "category": "Robustness & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "12 min",
    "icon": "🧯",
    "concept": {
      "summary": "Handle different errors differently: several catch blocks for one try, multi-catch with |, nested try blocks, and the built-in exceptions students meet most often.",
      "whatIsIt": "One block of code can fail in several ways. Java checks catch blocks from top to bottom and runs the first one whose type matches. Multi-catch (catch (A | B e)) shares one handler. A nested try lets an inner block handle its own errors while the outer block handles the rest. finally always runs.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Order the catch blocks",
          "description": "Put specific exceptions (NumberFormatException) before general ones (Exception), or the compiler reports unreachable code."
        },
        {
          "step": 2,
          "title": "Multi-catch",
          "description": "catch (NullPointerException | IllegalArgumentException e) handles unrelated exceptions with one block."
        },
        {
          "step": 3,
          "title": "Nested try",
          "description": "An inner try/catch handles its own error; anything it does not catch moves outward to the outer try."
        }
      ],
      "keyTerms": [
        {
          "term": "ArithmeticException",
          "definition": "Integer division or modulo by zero."
        },
        {
          "term": "ArrayIndexOutOfBoundsException",
          "definition": "Using an index below 0 or at least the array length."
        },
        {
          "term": "NumberFormatException",
          "definition": "Parsing text that is not a valid number, e.g. Integer.parseInt(\"abc\")."
        },
        {
          "term": "NullPointerException",
          "definition": "Calling a method or field on a null reference."
        },
        {
          "term": "ClassCastException",
          "definition": "Casting an object to a type it is not, e.g. (Integer) \"text\"."
        }
      ],
      "realWorldExample": "A results portal reads a roll number, looks up marks and divides by subjects; each failure (bad input, missing record, zero subjects) gets its own clear message instead of a crash.",
      "timeComplexity": "O(1) extra cost per handler",
      "spaceComplexity": "O(1)",
      "whenToUse": "Any code where input, indexes, conversions or division can fail in more than one way.",
      "commonMistakes": [
        "Putting catch (Exception e) first, which makes later catch blocks unreachable (compile error)",
        "Using multi-catch with types where one is a subclass of the other (compile error)",
        "Swallowing exceptions with an empty catch block, hiding the real problem",
        "Assuming finally is skipped when an exception occurs (it always runs)"
      ],
      "diagramType": "java-multi-catch-nested-try"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which exception does Integer.parseInt(\"12a\") throw?",
        "options": [
          "ArithmeticException",
          "NumberFormatException",
          "ClassCastException",
          "NullPointerException"
        ],
        "correct": 1,
        "explanation": "Text that is not a valid integer gives NumberFormatException."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Why must catch (Exception e) come after catch (ArithmeticException e)?",
        "options": [
          "It runs faster",
          "Otherwise the specific block is unreachable and the code does not compile",
          "Exception cannot be caught",
          "Order never matters"
        ],
        "correct": 1,
        "explanation": "Exception would match everything first, so Java rejects the unreachable specific catch block."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "In catch (NullPointerException | ArithmeticException e), what is this called?",
        "options": [
          "Nested try",
          "Multi-catch",
          "Chained exception",
          "Rethrow"
        ],
        "correct": 1,
        "explanation": "The | syntax (Java 7+) is multi-catch: one handler for several exception types."
      }
    ],
    "logicHints": {
      "approach": "Write one method whose try block can fail in three different ways, then call it with inputs that trigger each one.",
      "keySteps": [
        "Step 1: Inside try, parse a String, index an array and divide",
        "Step 2: Add separate catch blocks for NumberFormatException, ArrayIndexOutOfBoundsException and ArithmeticException",
        "Step 3: Add a finally block that prints a message",
        "Step 4: Call the method with a valid case and one bad case for each exception",
        "Step 5: Add a multi-catch example and a nested try example"
      ],
      "pseudocode": "try {\n  n = parseInt(input); print(marks[i] / n)\n} catch (NumberFormatException) {...}\n  catch (ArrayIndexOutOfBoundsException) {...}\n  catch (ArithmeticException) {...}\n  finally { print(\"always runs\") }"
    },
    "referenceSolution": "// Multiple catch blocks, nested try and common built-in exceptions\npublic class Main {\n    static void test(String label, String input, int index) {\n        System.out.println(\"Case: \" + label);\n        try {\n            int[] marks = {70, 85, 90};\n            int n = Integer.parseInt(input);          // NumberFormatException\n            System.out.println(\"  marks[\" + index + \"] / n = \" + (marks[index] / n)); // AIOOBE or ArithmeticException\n        } catch (NumberFormatException e) {\n            System.out.println(\"  NumberFormatException: '\" + input + \"' is not a number\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"  ArrayIndexOutOfBoundsException: index \" + index + \" is outside 0..2\");\n        } catch (ArithmeticException e) {\n            System.out.println(\"  ArithmeticException: \" + e.getMessage());\n        } finally {\n            System.out.println(\"  finally: always runs\");\n        }\n    }\n\n    public static void main(String[] args) {\n        test(\"valid\", \"5\", 1);\n        test(\"bad number\", \"abc\", 0);\n        test(\"bad index\", \"2\", 5);\n        test(\"divide by zero\", \"0\", 2);\n\n        // Multi-catch (Java 7+): one block for several unrelated exceptions\n        String s = null;\n        try {\n            System.out.println(s.length());\n        } catch (NullPointerException | IllegalArgumentException e) {\n            System.out.println(\"Multi-catch handled: \" + e.getClass().getSimpleName());\n        }\n\n        // Nested try: the inner handler deals with its own error, the outer one with the rest\n        try {\n            try {\n                Object o = \"text\";\n                Integer i = (Integer) o;              // ClassCastException\n            } catch (ClassCastException e) {\n                System.out.println(\"Inner try caught ClassCastException\");\n            }\n            int[] a = new int[-1];                    // NegativeArraySizeException\n        } catch (NegativeArraySizeException e) {\n            System.out.println(\"Outer try caught NegativeArraySizeException\");\n        }\n    }\n}\n"
  },
  "java-custom-exception": {
    "id": "java-custom-exception",
    "order": 35,
    "title": "throw, throws & Custom Exceptions",
    "category": "Robustness & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "14 min",
    "icon": "🚨",
    "concept": {
      "summary": "Differentiate checked vs unchecked exceptions, declare propagation with `throws`, and build custom exception classes.",
      "whatIsIt": "Java Exception Hierarchy in practice: extending `Exception` creates a checked exception forcing callers to handle or declare `throws`.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Custom Class",
          "description": "class InsufficientBalanceException extends Exception { super(msg); }."
        },
        {
          "step": 2,
          "title": "throw vs throws",
          "description": "`throw` explicitly creates/throws an exception object; `throws` goes in method header."
        },
        {
          "step": 3,
          "title": "Multiple catch",
          "description": "Handle NumberFormatException, ArithmeticException, and custom exceptions distinctly."
        }
      ],
      "keyTerms": [
        {
          "term": "Checked Exception",
          "definition": "Subclass of Exception (not RuntimeException) enforced at compile time."
        },
        {
          "term": "throw vs throws",
          "definition": "throw fires an exception instance inside code; throws declares potential exceptions in signature."
        }
      ],
      "realWorldExample": "Banking APIs declare `throws InsufficientFundsException` so callers must explicitly recover from low balance.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Domain errors requiring explicit caller handling.",
      "commonMistakes": [
        "Catching generic `Exception` BEFORE specific `ArithmeticException` (unreachable catch block compile error!)",
        "Confusing `throw` and `throws` syntax"
      ],
      "diagramType": "java-custom-exception"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which keyword is used inside a method body to actually fire an exception object?",
        "options": [
          "throws",
          "throw",
          "raise",
          "catch"
        ],
        "correct": 1,
        "explanation": "`throw new MyException(\"...\")` throws an instance; `throws` declares it in the signature."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "In multi-catch blocks, in what order must exception subclasses appear?",
        "options": [
          "Parent class Exception first, subclass second",
          "Most specific subclass first, broader parent class last",
          "Alphabetical order",
          "Order does not matter"
        ],
        "correct": 1,
        "explanation": "Putting Exception before ArithmeticException makes the specific catch unreachable -> compile error."
      }
    ],
    "logicHints": {
      "approach": "Define InsufficientFundsException extends Exception, throw in withdraw() with throws declaration, catch cleanly.",
      "keySteps": [
        "Step 1: static class InsufficientFundsException extends Exception",
        "Step 2: withdraw(amt) throws InsufficientFundsException",
        "Step 3: Test ArithmeticException/NumberFormatException alongside custom exception"
      ],
      "pseudocode": "withdraw(amt) THROWS InsufficientFundsException"
    },
    "referenceSolution": "public class Main {\n    static class InsufficientFundsException extends Exception {\n        InsufficientFundsException(String msg) { super(msg); }\n    }\n\n    static int withdraw(int balance, int amt) throws InsufficientFundsException {\n        if (amt <= 0) throw new IllegalArgumentException(\"Amount must be positive\");\n        if (amt > balance) throw new InsufficientFundsException(\"Need \" + amt + \", balance is \" + balance);\n        return balance - amt;\n    }\n\n    public static void main(String[] args) {\n        int bal = 5000;\n        for (int amt : new int[]{1200, 4500, -10}) {\n            try {\n                bal = withdraw(bal, amt);\n                System.out.println(\"Withdrew \" + amt + \" -> Balance: \" + bal);\n            } catch (InsufficientFundsException | IllegalArgumentException e) {\n                System.out.println(\"Blocked: \" + e.getMessage());\n            }\n        }\n    }\n}"
  },
  "java-multithreading-sync": {
    "id": "java-multithreading-sync",
    "order": 36,
    "title": "Multithreading (Thread, Runnable & synchronized)",
    "category": "Multithreading & Files",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🧵",
    "concept": {
      "summary": "Run concurrent tasks using `Runnable`/`Thread`, coordinate completion with `join()`, and protect shared state via `synchronized`.",
      "whatIsIt": "Concurrent Java programming pattern: worker threads processing numbers (even square / odd cube) safely without race conditions.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Thread vs Runnable",
          "description": "Prefer implementing Runnable so your class remains free to extend another class."
        },
        {
          "step": 2,
          "title": "start() vs run()",
          "description": "Always call t.start() to spawn a new OS/JVM thread; calling t.run() runs synchronously on main thread!"
        },
        {
          "step": 3,
          "title": "synchronized & join()",
          "description": "synchronized prevents interleaved race corruption; join() waits for threads to finish cleanly."
        }
      ],
      "keyTerms": [
        {
          "term": "start() vs run()",
          "definition": "start() creates a separate call stack and calls run(); direct run() executes on caller thread."
        },
        {
          "term": "synchronized",
          "definition": "Acquires an intrinsic object monitor lock ensuring mutual exclusion."
        }
      ],
      "realWorldExample": "Smart Compiler executes multiple student programs concurrently while protecting shared cache structures.",
      "timeComplexity": "Concurrent execution",
      "spaceComplexity": "O(T) thread stacks",
      "whenToUse": "Background workers, parallel I/O, and thread-safe shared counters.",
      "commonMistakes": [
        "Calling `t.run()` instead of `t.start()` (does NOT start concurrency!)",
        "Modifying shared counters without `synchronized` or `AtomicInteger`"
      ],
      "diagramType": "java-multithreading-sync"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which method MUST be called on a `Thread` object to actually start concurrent execution on a new thread?",
        "options": [
          "t.run()",
          "t.start()",
          "t.execute()",
          "t.fork()"
        ],
        "correct": 1,
        "explanation": "t.start() registers a new thread with the JVM scheduler and invokes run() asynchronously."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What does calling `t.join()` do in `main()`?",
        "options": [
          "Destroys thread t immediately",
          "Pauses main thread until thread t finishes execution",
          "Merges two Runnables into one class",
          "Prevents synchronization"
        ],
        "correct": 1,
        "explanation": "join() blocks the caller until the target thread completes."
      }
    ],
    "logicHints": {
      "approach": "Build a synchronized shared counter/printer and two worker Threads (even -> square, odd -> cube), join() both.",
      "keySteps": [
        "Step 1: Create synchronized Printer / Counter helper",
        "Step 2: Launch two threads (Thread/Runnable), call start() and join()"
      ],
      "pseudocode": "Thread t1 = new Thread(...); t1.start(); t1.join()"
    },
    "referenceSolution": "public class Main {\n    static class SafeCounter {\n        private int count = 0;\n        synchronized void addAndLog(String worker, int val) {\n            count++;\n            int res = (val % 2 == 0) ? val * val : val * val * val;\n            String op = (val % 2 == 0) ? \"square\" : \"cube\";\n            System.out.println(\"[\" + worker + \"] n=\" + val + \" (\" + op + \") -> \" + res + \" | total=\" + count);\n        }\n    }\n\n    public static void main(String[] args) throws InterruptedException {\n        SafeCounter counter = new SafeCounter();\n        Thread evenWorker = new Thread(() -> {\n            for (int n : new int[]{2, 4, 6}) counter.addAndLog(\"EvenThread\", n);\n        });\n        Thread oddWorker = new Thread(() -> {\n            for (int n : new int[]{3, 5, 7}) counter.addAndLog(\"OddThread\", n);\n        });\n        evenWorker.start(); oddWorker.start();\n        evenWorker.join(); oddWorker.join();\n    }\n}"
  },
  "java-thread-priority-communication": {
    "id": "java-thread-priority-communication",
    "order": 37,
    "title": "Thread Life Cycle, Priorities & Inter-thread Communication",
    "category": "Multithreading & Files",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "18 min",
    "icon": "🧵",
    "concept": {
      "summary": "Coordinate threads with wait() and notify() in the classic producer-consumer problem, and understand thread states and priorities.",
      "whatIsIt": "When one thread must wait for another (a consumer waiting for data), busy-looping wastes CPU. Inside a synchronized method, wait() releases the lock and sleeps until another thread calls notify() on the same object. A thread moves through states NEW, RUNNABLE, BLOCKED/WAITING and TERMINATED. Priorities (1 to 10) are hints to the scheduler, not guarantees.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Shared buffer with a flag",
          "description": "available tells whether an item is waiting. put() waits while it is true; get() waits while it is false."
        },
        {
          "step": 2,
          "title": "wait() and notify()",
          "description": "wait() releases the lock and pauses the thread; notify() wakes one waiting thread on the same object."
        },
        {
          "step": 3,
          "title": "Always wait in a loop",
          "description": "while (!available) wait(); re-checks the condition after waking, which protects against spurious wake-ups."
        }
      ],
      "keyTerms": [
        {
          "term": "Inter-thread Communication",
          "definition": "Threads signalling each other using wait(), notify() and notifyAll()."
        },
        {
          "term": "wait()",
          "definition": "Releases the object's lock and waits until notified. Must be called inside synchronized code."
        },
        {
          "term": "notify() / notifyAll()",
          "definition": "Wakes one / all threads waiting on the same object."
        },
        {
          "term": "Thread Priority",
          "definition": "A number from 1 (MIN) to 10 (MAX), default 5; a scheduling hint only."
        },
        {
          "term": "Thread States",
          "definition": "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED."
        }
      ],
      "realWorldExample": "A food-delivery app: the kitchen (producer) prepares orders and the delivery staff (consumer) wait until an order is ready instead of checking every second.",
      "timeComplexity": "O(n) for n items passed through the buffer",
      "spaceComplexity": "O(1) for a one-slot buffer",
      "whenToUse": "Producer-consumer pipelines, task queues, and any thread that must wait for another thread's result.",
      "commonMistakes": [
        "Calling wait() or notify() outside synchronized code (IllegalMonitorStateException)",
        "Using if instead of while around wait(), so the condition is not re-checked",
        "Expecting MAX_PRIORITY to make a thread always run first",
        "Calling run() instead of start(), which runs the code on the current thread"
      ],
      "diagramType": "java-thread-priority-communication"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What happens if wait() is called outside a synchronized block?",
        "options": [
          "Nothing",
          "The thread stops forever",
          "IllegalMonitorStateException is thrown",
          "It becomes notify()"
        ],
        "correct": 2,
        "explanation": "A thread must own the object's lock to call wait(), otherwise Java throws IllegalMonitorStateException."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What does wait() do with the lock?",
        "options": [
          "Keeps it",
          "Releases it while waiting",
          "Gives it to the main thread only",
          "Deletes it"
        ],
        "correct": 1,
        "explanation": "wait() releases the lock so the other thread can enter the synchronized method and call notify()."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What is the state of a thread after it has finished run()?",
        "options": [
          "NEW",
          "RUNNABLE",
          "WAITING",
          "TERMINATED"
        ],
        "correct": 3,
        "explanation": "A thread that has completed its work is TERMINATED."
      }
    ],
    "logicHints": {
      "approach": "Make a one-slot buffer class with synchronized put() and get() that wait and notify using a boolean flag.",
      "keySteps": [
        "Step 1: Buffer fields: int item; boolean available = false",
        "Step 2: put(v): while (available) wait(); store v; available = true; notify()",
        "Step 3: get(): while (!available) wait(); available = false; notify(); return item",
        "Step 4: Create producer and consumer threads that call put/get 4 times",
        "Step 5: Set priorities, print states, start both and join them"
      ],
      "pseudocode": "synchronized put(v): WHILE available: wait()\n  item = v; available = true; notify()\nsynchronized get(): WHILE NOT available: wait()\n  available = false; notify(); RETURN item"
    },
    "referenceSolution": "// Producer-Consumer using wait() / notify(), thread priorities and states\npublic class Main {\n    static class Buffer {\n        private int item;\n        private boolean available = false;   // true when an item is waiting to be consumed\n\n        synchronized void put(int value) throws InterruptedException {\n            while (available) wait();          // wait until the consumer takes the old item\n            item = value;\n            available = true;\n            System.out.println(\"Produced: \" + value);\n            notify();                          // wake the consumer\n        }\n\n        synchronized int get() throws InterruptedException {\n            while (!available) wait();         // wait until the producer puts an item\n            available = false;\n            System.out.println(\"Consumed: \" + item);\n            notify();                          // wake the producer\n            return item;\n        }\n    }\n\n    public static void main(String[] args) throws InterruptedException {\n        Buffer buffer = new Buffer();\n\n        Thread producer = new Thread(() -> {\n            try { for (int i = 1; i <= 4; i++) buffer.put(i); }\n            catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        }, \"Producer\");\n\n        Thread consumer = new Thread(() -> {\n            try { for (int i = 1; i <= 4; i++) buffer.get(); }\n            catch (InterruptedException e) { Thread.currentThread().interrupt(); }\n        }, \"Consumer\");\n\n        producer.setPriority(Thread.MAX_PRIORITY);   // 10 (a hint to the scheduler, not a guarantee)\n        consumer.setPriority(Thread.MIN_PRIORITY);   // 1\n        System.out.println(\"Priorities: \" + producer.getPriority() + \", \" + consumer.getPriority());\n        System.out.println(\"State before start: \" + producer.getState());\n\n        producer.start();\n        consumer.start();\n        producer.join();\n        consumer.join();\n\n        System.out.println(\"State after join: \" + producer.getState());\n    }\n}\n"
  },
  "java-file-io-word-count": {
    "id": "java-file-io-word-count",
    "order": 38,
    "title": "File I/O (FileWriter, BufferedReader & Counts)",
    "category": "Multithreading & Files",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "14 min",
    "icon": "📄",
    "concept": {
      "summary": "Read and write text files cleanly using Java try-with-resources (`FileWriter`, `BufferedReader`) and count lines, words, and characters.",
      "whatIsIt": "Safe Java File I/O pattern: streams close automatically via `try (BufferedReader br = ...)` implementing `AutoCloseable`.",
      "howItWorks": [
        {
          "step": 1,
          "title": "try-with-resources",
          "description": "Any stream declared inside `try (...)` closes automatically without a manual finally close."
        },
        {
          "step": 2,
          "title": "Buffered Line Read",
          "description": "while ((line = br.readLine()) != null) processes large files efficiently."
        },
        {
          "step": 3,
          "title": "Count Stats",
          "description": "Increment lines++, chars += line.length(), words += trimmed split."
        }
      ],
      "keyTerms": [
        {
          "term": "try-with-resources",
          "definition": "Java 7+ syntax automatically closing AutoCloseable resources when leaving try."
        },
        {
          "term": "BufferedReader",
          "definition": "Reads character streams with an internal buffer providing fast readLine()."
        }
      ],
      "realWorldExample": "Config readers and log analyzers wrap FileReader inside BufferedReader for fast line-by-line scanning.",
      "timeComplexity": "O(bytes)",
      "spaceComplexity": "O(line length)",
      "whenToUse": "Safe file processing in Java backends.",
      "commonMistakes": [
        "Counting empty blank lines as 1 word with line.split(\"\\\\s+\") without checking !trimmed.isEmpty()",
        "Forgetting to close FileWriter before reading (buffer not flushed yet!)"
      ],
      "diagramType": "java-file-io-word-count"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why must a `FileWriter` be closed (or flushed) before opening a `BufferedReader` on that same file?",
        "options": [
          "Java throws SecurityException",
          "Buffered bytes may still sit in memory until flush/close writes them to disk",
          "BufferedReader clears the file otherwise",
          "It changes file permissions"
        ],
        "correct": 1,
        "explanation": "Closing or try-with-resources flushes output buffers to disk so the reader sees all data."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What does `br.readLine()` return when the end of the file is reached?",
        "options": [
          "\"\" (empty string)",
          "null",
          "-1",
          "Throws EOFException"
        ],
        "correct": 1,
        "explanation": "BufferedReader.readLine() returns null on EOF."
      }
    ],
    "logicHints": {
      "approach": "Create temp file with FileWriter inside try-with-resources, read with BufferedReader counting lines, words, chars.",
      "keySteps": [
        "Step 1: Path tmp = Files.createTempFile(\"lab\", \".txt\"); write sample lines",
        "Step 2: try (BufferedReader br = Files.newBufferedReader(tmp)) count lines, words, chars",
        "Step 3: Delete temp file cleanly"
      ],
      "pseudocode": "TRY (br = BufferedReader): WHILE (line=br.readLine())!=null count stats"
    },
    "referenceSolution": "import java.io.*;\nimport java.nio.file.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path tmp = Files.createTempFile(\"java_lab_\", \".txt\");\n        try (BufferedWriter bw = Files.newBufferedWriter(tmp)) {\n            bw.write(\"Smart Compiler Java Lab\\n\");\n            bw.write(\"Try with resources closes streams\\n\");\n            bw.write(\"Lines words and characters\");\n        }\n\n        int lines = 0, words = 0, chars = 0;\n        try (BufferedReader br = Files.newBufferedReader(tmp)) {\n            String line;\n            while ((line = br.readLine()) != null) {\n                lines++;\n                chars += line.length();\n                String trimmed = line.trim();\n                if (!trimmed.isEmpty()) words += trimmed.split(\"\\\\s+\").length;\n            }\n        } finally {\n            Files.deleteIfExists(tmp);\n        }\n        System.out.println(\"Lines: \" + lines + \", Words: \" + words + \", Characters: \" + chars);\n    }\n}"
  },
  "java-byte-char-streams-serialization": {
    "id": "java-byte-char-streams-serialization",
    "order": 39,
    "title": "Byte & Character Streams and Object Serialization",
    "category": "Multithreading & Files",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "💾",
    "concept": {
      "summary": "Use byte streams for raw data, character streams for text, and serialization to save whole objects to a file and load them back.",
      "whatIsIt": "Java I/O is built on streams. Byte streams (InputStream/OutputStream) move raw bytes and work for any file. Character streams (Reader/Writer) handle text and encodings. Serialization converts an object into bytes with ObjectOutputStream so it can be stored and later rebuilt with ObjectInputStream.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Byte stream copy",
          "description": "FileInputStream.read() returns one byte (0-255) or -1 at the end; write each byte to a FileOutputStream."
        },
        {
          "step": 2,
          "title": "Character stream",
          "description": "BufferedReader.readLine() reads text line by line; PrintWriter.println() writes lines."
        },
        {
          "step": 3,
          "title": "Serialization",
          "description": "The class implements Serializable; writeObject saves it, readObject restores it. transient fields are not saved."
        }
      ],
      "keyTerms": [
        {
          "term": "Byte Stream",
          "definition": "FileInputStream / FileOutputStream: reads and writes 8-bit bytes."
        },
        {
          "term": "Character Stream",
          "definition": "FileReader / FileWriter / BufferedReader: reads and writes 16-bit characters (text)."
        },
        {
          "term": "Serializable",
          "definition": "A marker interface that allows objects of a class to be serialized."
        },
        {
          "term": "transient",
          "definition": "A field modifier meaning 'do not save this field during serialization'."
        },
        {
          "term": "try-with-resources",
          "definition": "try (stream...) { } closes the streams automatically."
        }
      ],
      "realWorldExample": "A game saves the player's progress object to disk with serialization; a password field marked transient is never written to the save file.",
      "timeComplexity": "O(n) in the size of the data",
      "spaceComplexity": "O(1) extra with streaming (one byte or line at a time)",
      "whenToUse": "Byte streams for images/binary files, character streams for text, serialization to store or send Java objects.",
      "commonMistakes": [
        "Forgetting to close streams (use try-with-resources)",
        "Serializing a class that does not implement Serializable (NotSerializableException)",
        "Comparing read() with 0 instead of -1 to detect end of file",
        "Using a character stream to copy an image, which can corrupt the bytes"
      ],
      "diagramType": "java-byte-char-streams-serialization"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What does FileInputStream.read() return at the end of the file?",
        "options": [
          "0",
          "null",
          "-1",
          "It throws EOFException"
        ],
        "correct": 2,
        "explanation": "read() returns -1 when there are no more bytes."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "A Student field is marked transient. After serializing and deserializing, its value is:",
        "options": [
          "The original value",
          "The default value (null/0)",
          "A random value",
          "A compile error"
        ],
        "correct": 1,
        "explanation": "transient fields are skipped, so they come back with their default value."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "Which stream is best for reading a text file line by line?",
        "options": [
          "FileInputStream",
          "ObjectInputStream",
          "BufferedReader",
          "DataOutputStream"
        ],
        "correct": 2,
        "explanation": "BufferedReader (a character stream) has readLine() for text."
      }
    ],
    "logicHints": {
      "approach": "Do three short experiments: copy bytes, write and read text lines, then serialize and deserialize one object.",
      "keySteps": [
        "Step 1: Write bytes with FileOutputStream, then copy them with a read()/write() loop until -1",
        "Step 2: Write two lines with PrintWriter and read them with BufferedReader.readLine()",
        "Step 3: Make a Student class implement Serializable and mark password transient",
        "Step 4: writeObject to a file, then readObject and cast back to Student",
        "Step 5: Print the fields and the File size"
      ],
      "pseudocode": "WHILE (b = in.read()) != -1: out.write(b)\nWHILE (line = br.readLine()) != null: print(line)\noos.writeObject(student)\nStudent s = (Student) ois.readObject()"
    },
    "referenceSolution": "// Byte streams, character streams and object serialization\nimport java.io.*;\n\npublic class Main {\n    static class Student implements Serializable {\n        private static final long serialVersionUID = 1L;\n        String name;\n        int rollNo;\n        transient String password;   // transient fields are NOT saved\n        Student(String name, int rollNo, String password) {\n            this.name = name; this.rollNo = rollNo; this.password = password;\n        }\n    }\n\n    public static void main(String[] args) throws IOException, ClassNotFoundException {\n        // 1. Byte stream: copy raw bytes (works for any file: images, audio, text)\n        try (FileOutputStream out = new FileOutputStream(\"data.bin\")) {\n            out.write(new byte[]{65, 66, 67, 10});      // \"ABC\\n\"\n        }\n        try (FileInputStream in = new FileInputStream(\"data.bin\");\n             FileOutputStream copy = new FileOutputStream(\"copy.bin\")) {\n            int b, count = 0;\n            while ((b = in.read()) != -1) { copy.write(b); count++; }\n            System.out.println(\"Byte stream copied \" + count + \" bytes\");\n        }\n\n        // 2. Character stream: reads and writes text (handles encodings)\n        try (PrintWriter pw = new PrintWriter(new FileWriter(\"notes.txt\"))) {\n            pw.println(\"Unit 3: Streams\");\n            pw.println(\"Unit 4: Collections\");\n        }\n        try (BufferedReader br = new BufferedReader(new FileReader(\"notes.txt\"))) {\n            String line;\n            while ((line = br.readLine()) != null) System.out.println(\"Read line: \" + line);\n        }\n\n        // 3. Serialization: save a whole object to a file, then read it back\n        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(\"student.ser\"))) {\n            oos.writeObject(new Student(\"Kiran\", 42, \"secret123\"));\n        }\n        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(\"student.ser\"))) {\n            Student s = (Student) ois.readObject();\n            System.out.println(\"Deserialized: \" + s.name + \", roll \" + s.rollNo + \", password = \" + s.password);\n        }\n\n        // 4. File class: information about a file\n        File f = new File(\"notes.txt\");\n        System.out.println(\"notes.txt exists: \" + f.exists() + \", size: \" + f.length() + \" bytes\");\n    }\n}\n"
  },
  "java-arraylist-collections": {
    "id": "java-arraylist-collections",
    "title": "ArrayList & Dynamic Collections",
    "category": "Collections Framework",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "📚",
    "concept": {
      "summary": "Dynamic-size arrays from the Java Collections Framework.",
      "whatIsIt": "ArrayList<E> is a resizable array implementation of the List interface. It grows dynamically as elements are added, eliminating fixed array size limits.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Generics",
          "description": "ArrayList<String> restricts elements to String at compile time."
        },
        {
          "step": 2,
          "title": "Dynamic Growth",
          "description": "When the internal buffer reaches capacity, it allocates a 50% larger array and copies elements."
        },
        {
          "step": 3,
          "title": "Rich Methods",
          "description": "Provides .add(), .remove(), .contains(), .size(), and Collections.sort()."
        }
      ],
      "keyTerms": [
        {
          "term": "ArrayList",
          "definition": "Resizable array implementation of the List interface."
        },
        {
          "term": "Autoboxing",
          "definition": "Automatic conversion between primitive types (int) and their wrapper classes (Integer)."
        },
        {
          "term": "Collections.sort()",
          "definition": "Static method sorting elements in natural ascending order."
        }
      ],
      "realWorldExample": "An ArrayList is like an expanding accordion folder: whenever you acquire a new document, the folder expands without needing to replace it.",
      "timeComplexity": "O(1) amortized add/get, O(N) remove/contains",
      "spaceComplexity": "O(N)",
      "whenToUse": "Whenever you need a list of objects whose count changes dynamically during program execution.",
      "commonMistakes": [
        "Declaring ArrayList<int> (generics require reference wrapper types like ArrayList<Integer>)",
        "Using .length instead of .size() to get list size",
        "Removing elements during index loops without adjusting loop counters"
      ],
      "diagramType": "java-arraylist-collections"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why cannot an ArrayList be declared as 'ArrayList<int>' directly?",
        "options": [
          "Because int is too slow",
          "Java Generics only support Reference Objects, requiring the boxed wrapper class 'Integer'",
          "ArrayList only holds strings",
          "Because Java arrays are faster"
        ],
        "correct": 1,
        "explanation": "Generics require reference objects extending Object; primitives must use wrapper types like Integer."
      }
    ],
    "logicHints": {
      "approach": "Create an ArrayList<String>, add items, sort with Collections.sort, and remove one.",
      "keySteps": [
        "ArrayList<String> list = new ArrayList<>();",
        "Collections.sort(list);",
        "list.remove(\"...\");"
      ],
      "pseudocode": "list = NEW ArrayList(); list.add('Java'); list.add('Python'); SORT list; REMOVE item;"
    },
    "referenceSolution": "import java.util.ArrayList;\nimport java.util.Collections;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> languages = new ArrayList<>();\n        languages.add(\"Java\");\n        languages.add(\"Python\");\n        languages.add(\"C++\");\n        languages.add(\"Rust\");\n\n        System.out.println(\"Initial list size: \" + languages.size());\n        Collections.sort(languages);\n\n        for (String lang : languages) {\n            System.out.println(\"- \" + lang);\n        }\n\n        languages.remove(\"C++\");\n        System.out.println(\"After removal: \" + languages);\n    }\n}",
    "order": 40
  },
  "java-linkedlist-iterator-legacy": {
    "id": "java-linkedlist-iterator-legacy",
    "order": 41,
    "title": "LinkedList, Iterator & Legacy Classes (Vector, Stack, Hashtable)",
    "category": "Collections Framework",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🗂️",
    "concept": {
      "summary": "Use LinkedList for fast insertion at both ends, Iterator and ListIterator to traverse and remove safely, and the legacy synchronized classes Vector, Stack, Hashtable and Enumeration.",
      "whatIsIt": "The Collections Framework gives ready-made data structures. LinkedList is a doubly linked list. Iterator walks any collection and is the only safe way to remove while looping. Before Java 1.2, Java had Vector, Stack, Hashtable and Enumeration; they still exist, are synchronized (thread-safe) and appear in the JNTUH collections unit.",
      "howItWorks": [
        {
          "step": 1,
          "title": "LinkedList",
          "description": "addFirst/addLast/removeFirst work in O(1) because only links change."
        },
        {
          "step": 2,
          "title": "Iterator / ListIterator",
          "description": "hasNext() and next() walk forward; it.remove() deletes safely; ListIterator can also go backwards with hasPrevious()/previous()."
        },
        {
          "step": 3,
          "title": "Legacy classes",
          "description": "Vector is a synchronized ArrayList, Stack extends Vector with push/pop, Hashtable is a synchronized map that rejects null keys, Enumeration is the old iterator."
        }
      ],
      "keyTerms": [
        {
          "term": "Iterator",
          "definition": "An object to traverse a collection: hasNext(), next(), remove()."
        },
        {
          "term": "ListIterator",
          "definition": "An Iterator for lists that can move in both directions and modify elements."
        },
        {
          "term": "Vector",
          "definition": "A growable, synchronized array (legacy)."
        },
        {
          "term": "Hashtable",
          "definition": "A synchronized key-value map that does not allow null keys or values (legacy)."
        },
        {
          "term": "Enumeration",
          "definition": "The legacy iterator with hasMoreElements() and nextElement()."
        }
      ],
      "realWorldExample": "A music playlist uses a LinkedList so songs can be added to the front or end quickly, and an Iterator to skip and remove songs while playing.",
      "timeComplexity": "LinkedList add/remove at ends O(1), get(i) O(n); Hashtable get/put O(1) average",
      "spaceComplexity": "O(n)",
      "whenToUse": "LinkedList for frequent insertions at the ends; Iterator whenever you remove during traversal; legacy classes when maintaining old code or needing simple built-in synchronization.",
      "commonMistakes": [
        "Removing with list.remove() inside a for-each loop (ConcurrentModificationException)",
        "Calling next() twice in one loop iteration and skipping elements",
        "Putting a null key or value in a Hashtable (NullPointerException)",
        "Using LinkedList.get(i) in a loop, which is O(n) each time"
      ],
      "diagramType": "java-linkedlist-iterator-legacy"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "How do you safely remove elements while traversing a list?",
        "options": [
          "list.remove() in a for-each loop",
          "Iterator.remove()",
          "Set the element to null",
          "It is impossible"
        ],
        "correct": 1,
        "explanation": "Iterator.remove() deletes the current element without causing ConcurrentModificationException."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which legacy class is a LIFO structure?",
        "options": [
          "Vector",
          "Hashtable",
          "Stack",
          "Enumeration"
        ],
        "correct": 2,
        "explanation": "Stack extends Vector and provides push(), pop() and peek()."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What happens on hashtable.put(null, 1)?",
        "options": [
          "Stores it",
          "Returns false",
          "Throws NullPointerException",
          "Replaces all keys"
        ],
        "correct": 2,
        "explanation": "Hashtable does not allow null keys or values; HashMap does allow one null key."
      }
    ],
    "logicHints": {
      "approach": "Create each collection, perform two or three operations, and print the result after each step.",
      "keySteps": [
        "Step 1: LinkedList: addFirst, addLast, removeFirst, getFirst",
        "Step 2: Iterator: remove every subject that starts with 'D'",
        "Step 3: ListIterator from the end: print backwards with previous()",
        "Step 4: Vector + Enumeration: add values and sum them",
        "Step 5: Stack push/pop a word; Hashtable put/get and try a null key"
      ],
      "pseudocode": "it = list.iterator()\nWHILE it.hasNext(): IF it.next() starts with \"D\": it.remove()\nli = list.listIterator(size)\nWHILE li.hasPrevious(): print(li.previous())"
    },
    "referenceSolution": "// LinkedList, Iterator/ListIterator and legacy classes (Vector, Stack, Hashtable, Enumeration)\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 1. LinkedList: fast insert/remove at both ends\n        LinkedList<String> subjects = new LinkedList<>(List.of(\"DS\", \"Java\", \"DBMS\"));\n        subjects.addFirst(\"Maths\");\n        subjects.addLast(\"OS\");\n        subjects.removeFirst();\n        System.out.println(\"LinkedList: \" + subjects + \", first = \" + subjects.getFirst());\n\n        // 2. Iterator: the safe way to remove while looping\n        Iterator<String> it = subjects.iterator();\n        while (it.hasNext()) {\n            if (it.next().startsWith(\"D\")) it.remove();\n        }\n        System.out.println(\"After removing D-subjects: \" + subjects);\n\n        // 3. ListIterator: move both directions\n        ListIterator<String> li = subjects.listIterator(subjects.size());\n        StringBuilder reverse = new StringBuilder();\n        while (li.hasPrevious()) reverse.append(li.previous()).append(' ');\n        System.out.println(\"Backwards: \" + reverse.toString().trim());\n\n        // 4. Vector: synchronized (thread-safe) growable array\n        Vector<Integer> v = new Vector<>();\n        for (int i = 1; i <= 5; i++) v.add(i * 10);\n        v.removeElementAt(0);\n        System.out.println(\"Vector: \" + v + \", capacity >= size: \" + (v.capacity() >= v.size()));\n\n        // 5. Enumeration: the older iterator used by Vector and Hashtable\n        Enumeration<Integer> en = v.elements();\n        int sum = 0;\n        while (en.hasMoreElements()) sum += en.nextElement();\n        System.out.println(\"Sum via Enumeration: \" + sum);\n\n        // 6. Stack: LIFO, extends Vector\n        Stack<Character> stack = new Stack<>();\n        for (char c : \"JNTU\".toCharArray()) stack.push(c);\n        StringBuilder popped = new StringBuilder();\n        while (!stack.isEmpty()) popped.append(stack.pop());\n        System.out.println(\"Stack pop order: \" + popped);\n\n        // 7. Hashtable: synchronized map, no null keys or values\n        Hashtable<String, Integer> seats = new Hashtable<>();\n        seats.put(\"CSE\", 180);\n        seats.put(\"ECE\", 120);\n        seats.put(\"EEE\", 60);\n        System.out.println(\"CSE seats: \" + seats.get(\"CSE\") + \", total branches: \" + seats.size());\n        try {\n            seats.put(null, 0);\n        } catch (NullPointerException e) {\n            System.out.println(\"Hashtable rejects null keys\");\n        }\n    }\n}\n"
  },
  "java-doubly-linked-list": {
    "id": "java-doubly-linked-list",
    "order": 42,
    "title": "Doubly Linked List (Insert, Delete & Display)",
    "category": "Data Structures",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "16 min",
    "icon": "🔗",
    "concept": {
      "summary": "Implement a Doubly Linked List with `prev` and `next` node links, supporting insertion, deletion by value, and bidirectional display.",
      "whatIsIt": "Classic linked data structure design! Shows how `Node` references rewire in O(1) once a node is located, plus Java's built-in `java.util.LinkedList` intuition.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Node Structure",
          "description": "Each Node stores `int data`, `Node prev`, and `Node next`."
        },
        {
          "step": 2,
          "title": "Insert at Tail",
          "description": "Link tail.next = node; node.prev = tail; tail = node."
        },
        {
          "step": 3,
          "title": "Delete Node",
          "description": "Bridge neighbor pointers: if (cur.prev != null) cur.prev.next = cur.next; else head = cur.next."
        }
      ],
      "keyTerms": [
        {
          "term": "Bidirectional Traversal",
          "definition": "Traverse head -> tail via next, or tail -> head via prev."
        },
        {
          "term": "Edge Pointer Update",
          "definition": "Deleting head or tail requires updating head/tail references cleanly."
        }
      ],
      "realWorldExample": "Browser Back/Forward history and music playlists maintain prev/next doubly-linked nodes.",
      "timeComplexity": "O(N) search / O(1) unlink",
      "spaceComplexity": "O(N)",
      "whenToUse": "O(1) deletions from both ends or middle when holding node references.",
      "commonMistakes": [
        "Forgetting to check `cur.prev != null` or `cur.next != null` when deleting head/tail (NullPointerException!)",
        "Updating only `next` and leaving `prev` dangling"
      ],
      "diagramType": "java-doubly-linked-list"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which standard collection in `java.util` is implemented internally as a Doubly Linked List?",
        "options": [
          "ArrayList",
          "LinkedList",
          "Vector",
          "HashSet"
        ],
        "correct": 1,
        "explanation": "java.util.LinkedList is backed by a doubly-linked node structure."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "When deleting the ONLY node in a Doubly Linked List (`head == tail`), what must `head` and `tail` become?",
        "options": [
          "Point to each other",
          "Both become null",
          "Stay unchanged",
          "Throw Exception"
        ],
        "correct": 1,
        "explanation": "After removing the sole node, the list is empty so both head and tail must be null."
      }
    ],
    "logicHints": {
      "approach": "Build Node { data, prev, next }, DoublyLinkedList with addLast, deleteValue, and displayForward/displayBackward.",
      "keySteps": [
        "Step 1: addLast updates head (if empty) or links tail <-> newNode",
        "Step 2: delete(key) finds node and updates prev.next / next.prev carefully handling head and tail"
      ],
      "pseudocode": "IF node.prev != null: node.prev.next = node.next ELSE head = node.next"
    },
    "referenceSolution": "public class Main {\n    static class DoublyLinkedList {\n        static class Node { int data; Node prev, next; Node(int d) { data = d; } }\n        Node head, tail;\n\n        void addLast(int d) {\n            Node n = new Node(d);\n            if (head == null) { head = tail = n; return; }\n            tail.next = n; n.prev = tail; tail = n;\n        }\n\n        boolean deleteValue(int key) {\n            Node cur = head;\n            while (cur != null && cur.data != key) cur = cur.next;\n            if (cur == null) return false;\n            if (cur.prev != null) cur.prev.next = cur.next; else head = cur.next;\n            if (cur.next != null) cur.next.prev = cur.prev; else tail = cur.prev;\n            return true;\n        }\n\n        void display() {\n            for (Node c = head; c != null; c = c.next) System.out.print(c.data + (c.next != null ? \" <-> \" : \"\"));\n            System.out.println();\n        }\n    }\n\n    public static void main(String[] args) {\n        DoublyLinkedList dll = new DoublyLinkedList();\n        for (int x : new int[]{10, 20, 30, 40}) dll.addLast(x);\n        System.out.print(\"Initial: \"); dll.display();\n        dll.deleteValue(20);\n        System.out.print(\"After deleting 20: \"); dll.display();\n    }\n}"
  },
  "java-hashmap": {
    "id": "java-hashmap",
    "title": "HashMap & Key-Value Lookup",
    "category": "Collections Framework",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🗺️",
    "concept": {
      "summary": "Hash table-based key-value mapping with O(1) average lookup time.",
      "whatIsIt": "HashMap<K, V> implements the Map interface. It uses hash codes to store and retrieve associations between unique keys and their corresponding values in constant time.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Hash Computation",
          "description": "Calls key.hashCode() to determine which bucket index stores the entry."
        },
        {
          "step": 2,
          "title": "Key Uniqueness",
          "description": "Uses .equals() to detect duplicate keys; existing keys have their values overwritten."
        },
        {
          "step": 3,
          "title": "O(1) Retrieval",
          "description": "map.get(key) jumps directly to the bucket for instantaneous lookup."
        }
      ],
      "keyTerms": [
        {
          "term": "HashMap",
          "definition": "Hash table based implementation of the Map interface."
        },
        {
          "term": ".getOrDefault()",
          "definition": "Retrieves value for key, or fallback default if key is absent."
        },
        {
          "term": "Map.Entry",
          "definition": "A key-value pair entry stored inside the map."
        }
      ],
      "realWorldExample": "A HashMap is like a digital phone directory: instead of reading through 10,000 pages, you enter a friend's name and see their phone number immediately.",
      "timeComplexity": "O(1) average get/put",
      "spaceComplexity": "O(N)",
      "whenToUse": "Word frequency counting, caches, user registries, lookups by unique ID or username.",
      "commonMistakes": [
        "Using mutable objects as keys and then altering their properties (corrupts hash lookup)",
        "Overriding .equals() without also overriding .hashCode() on custom key classes",
        "Confusing .get(key) returning null with a key that maps to null"
      ],
      "diagramType": "java-hashmap"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the average time complexity for retrieving a value from a HashMap by its key?",
        "options": [
          "O(1)",
          "O(log N)",
          "O(N)",
          "O(N^2)"
        ],
        "correct": 0,
        "explanation": "HashMaps use hashing to jump directly to the target bucket, providing O(1) average lookup."
      }
    ],
    "logicHints": {
      "approach": "Count word frequency in a sentence using getOrDefault(w, 0) + 1.",
      "keySteps": [
        "Map<String, Integer> map = new HashMap<>();",
        "map.put(w, map.getOrDefault(w, 0) + 1);",
        "Iterate map.entrySet()"
      ],
      "pseudocode": "FOR word IN words: map.put(word, map.getOrDefault(word, 0) + 1); PRINT map"
    },
    "referenceSolution": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        String sentence = \"apple banana apple orange banana apple\";\n        String[] words = sentence.split(\" \");\n\n        Map<String, Integer> frequencyMap = new HashMap<>();\n\n        for (String w : words) {\n            frequencyMap.put(w, frequencyMap.getOrDefault(w, 0) + 1);\n        }\n\n        for (Map.Entry<String, Integer> entry : frequencyMap.entrySet()) {\n            System.out.println(entry.getKey() + \": \" + entry.getValue());\n        }\n    }\n}",
    "order": 43
  },
  "java-hashset-treemap-sort": {
    "id": "java-hashset-treemap-sort",
    "order": 44,
    "title": "HashSet, TreeMap & Comparable Sorting",
    "category": "Collections Framework",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "📚",
    "concept": {
      "summary": "Store unique items with `HashSet`, keep sorted keys via `TreeMap`, and sort custom `Student` objects using `Comparable` / `Comparator`.",
      "whatIsIt": "Java Collections sorting & uniqueness: managing and sorting custom records using Java Collection Framework ordering contracts.",
      "howItWorks": [
        {
          "step": 1,
          "title": "HashSet",
          "description": "Guarantees zero duplicates with O(1) contains() lookup."
        },
        {
          "step": 2,
          "title": "TreeMap",
          "description": "Maintains keys in sorted Red-Black tree order automatically (O(log N))."
        },
        {
          "step": 3,
          "title": "Comparable / Comparator",
          "description": "Collections.sort(list, Comparator.comparingInt(...)) ranks records cleanly."
        }
      ],
      "keyTerms": [
        {
          "term": "Comparable<T>",
          "definition": "Interface defining natural ordering via compareTo(T other)."
        },
        {
          "term": "TreeMap vs HashMap",
          "definition": "HashMap is O(1) unordered; TreeMap keeps keys sorted in O(log N)."
        }
      ],
      "realWorldExample": "Leaderboards rank students descending by XP and tie-break alphabetically using multi-key Comparators.",
      "timeComplexity": "O(N log N) sort / O(1) HashSet",
      "spaceComplexity": "O(N)",
      "whenToUse": "Deduplicating items, sorted maps, and ranking custom domain objects.",
      "commonMistakes": [
        "Mutating objects in a HashSet after inserting (corrupts hashCode bucket!)",
        "Returning `a.score - b.score` when subtraction could overflow large ints (prefer Integer.compare)"
      ],
      "diagramType": "java-hashset-treemap-sort"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which Map implementation automatically maintains keys in ascending sorted order?",
        "options": [
          "HashMap",
          "LinkedHashMap",
          "TreeMap",
          "ArrayList"
        ],
        "correct": 2,
        "explanation": "TreeMap uses a Red-Black Tree to keep all keys sorted."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Which method must a class implement when adopting `Comparable<Student>`?",
        "options": [
          "equals()",
          "compareTo(Student other)",
          "sort()",
          "hashCode()"
        ],
        "correct": 1,
        "explanation": "Comparable<T> defines a single abstract method: int compareTo(T other)."
      }
    ],
    "logicHints": {
      "approach": "Implement Student implementing Comparable<Student>, sort with Collections.sort, also demo HashSet & TreeMap.",
      "keySteps": [
        "Step 1: class Student implements Comparable<Student> ordering by score desc, then name asc",
        "Step 2: Sort List<Student> via Collections.sort",
        "Step 3: Deduplicate tags with HashSet and count branches with TreeMap"
      ],
      "pseudocode": "compareTo(o): compare scores DESC; TreeMap keeps keys sorted"
    },
    "referenceSolution": "import java.util.*;\n\npublic class Main {\n    static class Student implements Comparable<Student> {\n        String name; int score;\n        Student(String name, int score) { this.name = name; this.score = score; }\n        @Override public int compareTo(Student o) {\n            int cmp = Integer.compare(o.score, this.score);\n            return (cmp != 0) ? cmp : this.name.compareTo(o.name);\n        }\n    }\n\n    public static void main(String[] args) {\n        List<Student> list = Arrays.asList(\n            new Student(\"Rohan\", 88), new Student(\"Ananya\", 95), new Student(\"Diya\", 95)\n        );\n        Collections.sort(list);\n        System.out.println(\"Ranked Students:\");\n        for (Student s : list) System.out.println(\"  \" + s.name + \" -> \" + s.score);\n\n        Set<String> uniqueDepts = new HashSet<>(Arrays.asList(\"CSE\", \"IT\", \"CSE\", \"AI\"));\n        System.out.println(\"Unique Depts (\" + uniqueDepts.size() + \"): \" + uniqueDepts);\n\n        Map<String, Integer> tree = new TreeMap<>();\n        tree.put(\"Python\", 40); tree.put(\"C\", 80); tree.put(\"Java\", 55);\n        System.out.println(\"Sorted TreeMap: \" + tree);\n    }\n}"
  },
  "java-util-random-date": {
    "id": "java-util-random-date",
    "order": 45,
    "title": "java.util Utility Classes: Random, Calendar, StringTokenizer & Arrays",
    "category": "Collections Framework",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "10 min",
    "icon": "🧰",
    "concept": {
      "summary": "Use the java.util helper classes from the syllabus: Random for random numbers, Date and Calendar for dates, StringTokenizer for splitting text, and Arrays/Collections for sorting and searching.",
      "whatIsIt": "java.util contains ready-made utility classes so you do not have to write common logic yourself. Random generates numbers (a fixed seed repeats the same sequence). Calendar builds and changes dates. StringTokenizer breaks a string into tokens. Arrays and Collections provide sort, binarySearch, max and toString.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Random",
          "description": "new Random(seed).nextInt(n) gives 0 to n-1, so nextInt(6) + 1 is a dice roll."
        },
        {
          "step": 2,
          "title": "Calendar",
          "description": "set(year, month, day) where months start at 0 (Calendar.AUGUST is 7); add() moves the date forward."
        },
        {
          "step": 3,
          "title": "Helpers",
          "description": "StringTokenizer(text, \",\") splits by commas; Arrays.sort and Collections.sort order data; Arrays.binarySearch needs sorted input."
        }
      ],
      "keyTerms": [
        {
          "term": "Random",
          "definition": "Pseudo-random number generator; the same seed gives the same sequence."
        },
        {
          "term": "Calendar",
          "definition": "Class for reading and changing date fields like DAY_OF_MONTH and MONTH."
        },
        {
          "term": "StringTokenizer",
          "definition": "Splits a string into tokens using delimiter characters."
        },
        {
          "term": "Arrays / Collections",
          "definition": "Static helper methods for arrays and collections (sort, search, max, fill)."
        }
      ],
      "realWorldExample": "An exam app generates a 4-digit OTP with Random, sets the exam date with Calendar, and sorts student marks with Arrays.sort before ranking.",
      "timeComplexity": "Random/Calendar O(1); sorting O(n log n); binarySearch O(log n)",
      "spaceComplexity": "O(1) extra (sorting arrays of primitives is in place)",
      "whenToUse": "Games and OTPs (Random), deadlines and age calculation (Calendar), parsing simple text (StringTokenizer), sorting and searching (Arrays/Collections).",
      "commonMistakes": [
        "Forgetting Calendar months start at 0 (January is 0)",
        "Expecting nextInt(6) to include 6 (its range is 0 to 5)",
        "Calling Arrays.binarySearch on an unsorted array",
        "Creating a new Random inside a loop with the same seed, repeating the same number"
      ],
      "diagramType": "java-util-random-date"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What range does rnd.nextInt(6) + 1 produce?",
        "options": [
          "0 to 6",
          "1 to 6",
          "1 to 7",
          "0 to 5"
        ],
        "correct": 1,
        "explanation": "nextInt(6) gives 0 to 5; adding 1 gives 1 to 6."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "cal.get(Calendar.MONTH) for 15 August returns:",
        "options": [
          "8",
          "7",
          "August",
          "15"
        ],
        "correct": 1,
        "explanation": "Calendar months are 0-based, so August is 7."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What must be true before calling Arrays.binarySearch?",
        "options": [
          "The array is sorted",
          "The array has no duplicates",
          "The array length is even",
          "The array holds Strings"
        ],
        "correct": 0,
        "explanation": "Binary search only works on sorted data."
      }
    ],
    "logicHints": {
      "approach": "Try each utility class in a few lines and print the result; use a seed so the output repeats.",
      "keySteps": [
        "Step 1: Random(42): print 5 dice rolls and a 4-digit OTP",
        "Step 2: Calendar: set 15 August 2026, print its parts, add 30 days",
        "Step 3: StringTokenizer: split a comma-separated list of cities",
        "Step 4: Arrays.sort marks and binarySearch a value",
        "Step 5: Collections.sort and Collections.max on a list of names"
      ],
      "pseudocode": "rnd = Random(42); roll = rnd.nextInt(6) + 1\ncal.set(2026, AUGUST, 15); cal.add(DAY_OF_MONTH, 30)\nst = StringTokenizer(text, \",\"); WHILE st.hasMoreTokens(): print(st.nextToken())\nArrays.sort(marks); Arrays.binarySearch(marks, 88)"
    },
    "referenceSolution": "// java.util utility classes: Random, Date/Calendar, StringTokenizer, Arrays and Collections\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 1. Random with a fixed seed gives the same sequence every run (useful for testing)\n        Random rnd = new Random(42);\n        System.out.print(\"Dice rolls (seed 42): \");\n        for (int i = 0; i < 5; i++) System.out.print((rnd.nextInt(6) + 1) + \" \");\n        System.out.println();\n\n        // 2. Generate a 4-digit OTP in range 1000..9999\n        int otp = 1000 + rnd.nextInt(9000);\n        System.out.println(\"OTP is 4 digits: \" + (String.valueOf(otp).length() == 4));\n\n        // 3. Calendar: build a date and read its parts (months start at 0!)\n        Calendar cal = Calendar.getInstance();\n        cal.set(2026, Calendar.AUGUST, 15);\n        System.out.println(\"Day: \" + cal.get(Calendar.DAY_OF_MONTH)\n            + \", Month (0-based): \" + cal.get(Calendar.MONTH)\n            + \", Year: \" + cal.get(Calendar.YEAR));\n        cal.add(Calendar.DAY_OF_MONTH, 30);\n        System.out.println(\"30 days later month index: \" + cal.get(Calendar.MONTH));\n\n        // 4. Date: current time in milliseconds since 1 Jan 1970\n        Date now = new Date();\n        System.out.println(\"Date has time value: \" + (now.getTime() > 0));\n\n        // 5. StringTokenizer: split a line into words\n        StringTokenizer st = new StringTokenizer(\"Hyderabad,Warangal,Karimnagar\", \",\");\n        System.out.println(\"Cities: \" + st.countTokens());\n        while (st.hasMoreTokens()) System.out.println(\"  \" + st.nextToken());\n\n        // 6. Arrays and Collections helper methods\n        int[] marks = {72, 95, 60, 88};\n        Arrays.sort(marks);\n        System.out.println(\"Sorted marks: \" + Arrays.toString(marks)\n            + \", index of 88: \" + Arrays.binarySearch(marks, 88));\n        List<String> names = new ArrayList<>(List.of(\"Ravi\", \"Anu\", \"Kiran\"));\n        Collections.sort(names);\n        System.out.println(\"Sorted names: \" + names + \", max: \" + Collections.max(names));\n    }\n}\n"
  },
  "java-generics-stack": {
    "id": "java-generics-stack",
    "order": 46,
    "title": "Generics (<T>) & Stack Balanced Brackets",
    "category": "Collections Framework",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "📦",
    "concept": {
      "summary": "Write type-safe parameterized classes/methods with `<T>` and solve Balanced Parentheses using `ArrayDeque<Character>` as a Stack.",
      "whatIsIt": "Type-safe Java Generics combined with the classic Stack application (`()[]{}`) recommended by JDK over legacy `java.util.Stack`.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Generic Box<T>",
          "description": "Parameterized type `<T>` catches type mismatches at compile time without casts."
        },
        {
          "step": 2,
          "title": "Push Opening Brackets",
          "description": "When seeing `(`, `[`, or `{`, push onto ArrayDeque stack."
        },
        {
          "step": 3,
          "title": "Match Closing Brackets",
          "description": "When seeing `)`, `]`, `}`, verify !stack.isEmpty() and matching opener."
        }
      ],
      "keyTerms": [
        {
          "term": "Generics (<T>)",
          "definition": "Compile-time type parameterization enabling reusable type-safe containers."
        },
        {
          "term": "ArrayDeque",
          "definition": "Modern fast stack/deque replacement for legacy synchronized Vector-backed Stack."
        }
      ],
      "realWorldExample": "Compilers use stacks to validate nested `{ ... }` blocks and arithmetic expressions.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "whenToUse": "Writing generic containers, undo stacks, and expression parsers.",
      "commonMistakes": [
        "Using raw primitive `<int>` instead of wrapper `<Integer>` in Java Generics (javac forbids primitive type args!)",
        "Returning true without checking `stack.isEmpty()` at the end (e.g. `\"(()\"` fails!)"
      ],
      "diagramType": "java-generics-stack"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which is valid in Java Generics?",
        "options": [
          "ArrayList<int>",
          "ArrayList<Integer>",
          "ArrayList<double>",
          "ArrayList<char>"
        ],
        "correct": 1,
        "explanation": "Java generics only accept reference/object types (Integer, Double, Character), not primitives."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "At the end of scanning an expression for balanced brackets, what must be true?",
        "options": [
          "Stack size == 1",
          "Stack must be completely empty",
          "Stack must equal input length",
          "Nothing else"
        ],
        "correct": 1,
        "explanation": "Unclosed opening brackets like \"((\" leave items on the stack."
      }
    ],
    "logicHints": {
      "approach": "Build generic Pair<K, V> and isBalanced(String expr) using ArrayDeque<Character>.",
      "keySteps": [
        "Step 1: Push opening chars onto Deque<Character>",
        "Step 2: On closing char check empty stack or mismatched pop()",
        "Step 3: Return stack.isEmpty()"
      ],
      "pseudocode": "FOR ch IN s: IF opener push; ELSE IF empty OR mismatch RETURN false; RETURN empty"
    },
    "referenceSolution": "import java.util.*;\n\npublic class Main {\n    static class Pair<K, V> {\n        final K first; final V second;\n        Pair(K first, V second) { this.first = first; this.second = second; }\n        @Override public String toString() { return \"(\" + first + \", \" + second + \")\"; }\n    }\n\n    static boolean isBalanced(String expr) {\n        Deque<Character> stack = new ArrayDeque<>();\n        for (char ch : expr.toCharArray()) {\n            if (ch == '(' || ch == '[' || ch == '{') {\n                stack.push(ch);\n            } else if (ch == ')' || ch == ']' || ch == '}') {\n                if (stack.isEmpty()) return false;\n                char open = stack.pop();\n                if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) return false;\n            }\n        }\n        return stack.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        Pair<String, Integer> topScore = new Pair<>(\"SmartCompiler\", 100);\n        System.out.println(\"Generic Pair: \" + topScore);\n        for (String test : new String[]{\"{[()()]}\", \"([)]\", \"((()\"}) {\n            System.out.println(test + \" -> balanced=\" + isBalanced(test));\n        }\n    }\n}"
  },
  "java-recursion": {
    "id": "java-recursion",
    "title": "Recursion & Stack Frames",
    "category": "Algorithms",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🌀",
    "concept": {
      "summary": "Self-calling methods, base stopping cases, and call stack frames.",
      "whatIsIt": "Recursion is a programming technique where a method solves a problem by calling a smaller instance of itself until reaching a terminating base case.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Base Case",
          "description": "The non-recursive stopping condition that returns immediately."
        },
        {
          "step": 2,
          "title": "Recursive Step",
          "description": "Calls the same method with a smaller argument, pushing a new frame to the call stack."
        },
        {
          "step": 3,
          "title": "Stack Unwinding",
          "description": "Once the base case returns, values bubble up through previous stack frames."
        }
      ],
      "keyTerms": [
        {
          "term": "Base Case",
          "definition": "The essential condition terminating recursion to prevent stack overflow."
        },
        {
          "term": "Call Stack",
          "definition": "Thread memory tracking active method invocations and local variables."
        },
        {
          "term": "StackOverflowError",
          "definition": "Error thrown when call stack space is exhausted by infinite recursion."
        }
      ],
      "realWorldExample": "Recursion is like Russian Matryoshka nesting dolls: open one doll to reveal a smaller doll, until you reach the solid tiny base doll.",
      "timeComplexity": "O(2^N) naive Fibonacci, O(N) linear",
      "spaceComplexity": "O(N) stack frames",
      "whenToUse": "Tree traversals, divide-and-conquer algorithms (Merge Sort), graph DFS, and combinatorial search.",
      "commonMistakes": [
        "Omitting the base case or making it unreachable (causes StackOverflowError)",
        "Not reducing parameters toward the base case",
        "Using naive recursion for Fibonacci on large numbers without memoization"
      ],
      "diagramType": "java-recursion"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What fatal error occurs if a recursive Java method lacks a terminating base case?",
        "options": [
          "NullPointerException",
          "StackOverflowError",
          "OutOfMemoryError",
          "ClassCastException"
        ],
        "correct": 1,
        "explanation": "Each call allocates a stack frame; infinite recursion exhausts thread stack memory, triggering StackOverflowError."
      }
    ],
    "logicHints": {
      "approach": "Implement fibonacci(n) with base cases n <= 0 -> 0, n == 1 -> 1, else fib(n-1) + fib(n-2).",
      "keySteps": [
        "if (n <= 0) return 0;",
        "if (n == 1) return 1;",
        "return fibonacci(n - 1) + fibonacci(n - 2);"
      ],
      "pseudocode": "FUNCTION fib(n): IF n <= 0 RETURN 0; IF n == 1 RETURN 1; RETURN fib(n-1) + fib(n-2)"
    },
    "referenceSolution": "public class Main {\n    public static int fibonacci(int n) {\n        if (n <= 0) return 0;\n        if (n == 1) return 1;\n        return fibonacci(n - 1) + fibonacci(n - 2);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"Fibonacci Sequence (first 8 terms):\");\n        for (int i = 0; i < 8; i++) {\n            System.out.print(fibonacci(i) + \" \");\n        }\n        System.out.println();\n    }\n}",
    "order": 47
  },
  "java-lambda-streams": {
    "id": "java-lambda-streams",
    "order": 48,
    "title": "Lambda Expressions & Java Streams API",
    "category": "Algorithms",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "14 min",
    "icon": "🌊",
    "concept": {
      "summary": "Filter, transform, sort, and summarize Java collections declaratively using Java 8+ Lambda Expressions and `stream()`.",
      "whatIsIt": "Modern Java 8+ functional style: functional interfaces, method references (`String::toUpperCase`), `filter()`, `map()`, and terminal `collect()`.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Stream Pipeline",
          "description": "list.stream() opens a declarative pipeline without mutating the source list."
        },
        {
          "step": 2,
          "title": "Intermediate Ops",
          "description": ".filter(x -> ...), .map(x -> ...), and .sorted() compose lazily."
        },
        {
          "step": 3,
          "title": "Terminal Op",
          "description": ".collect(Collectors.toList()), .count(), or .reduce() triggers execution."
        }
      ],
      "keyTerms": [
        {
          "term": "Functional Interface",
          "definition": "Interface with exactly one abstract method (e.g. Predicate, Function, Consumer)."
        },
        {
          "term": "Stream",
          "definition": "Lazy data pipeline; cannot be reused once a terminal operation consumes it."
        }
      ],
      "realWorldExample": "Modern Spring Boot APIs aggregate DTOs and filter database entities cleanly using Streams.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N) on collect",
      "whenToUse": "Readable data filtering, mapping, and aggregation pipelines.",
      "commonMistakes": [
        "Reusing the same Stream object after a terminal operation (throws IllegalStateException)",
        "Forgetting a terminal operation so intermediate map/filter never executes"
      ],
      "diagramType": "java-lambda-streams"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which operation triggers execution of a lazy Java Stream pipeline?",
        "options": [
          ".filter()",
          ".map()",
          "A terminal operation like .collect() or .count()",
          ".sorted()"
        ],
        "correct": 2,
        "explanation": "Intermediate operations are lazy; only a terminal operation pulls items through."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What happens if you call `.forEach(...)` twice on the same `Stream` reference?",
        "options": [
          "Prints twice cleanly",
          "Throws IllegalStateException (stream has already been operated upon or closed)",
          "Returns empty stream",
          "Compile error"
        ],
        "correct": 1,
        "explanation": "Streams are single-use; create a fresh `.stream()` from the Collection each time."
      }
    ],
    "logicHints": {
      "approach": "Use list.stream().filter(...).map(...).sorted().collect(Collectors.toList()) plus mapToInt sum.",
      "keySteps": [
        "Step 1: Filter even numbers or passing marks using .filter(n -> ...)",
        "Step 2: Square/transform using .map(...) and collect to list"
      ],
      "pseudocode": "list.stream().filter(pred).map(fn).collect(Collectors.toList())"
    },
    "referenceSolution": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> marks = Arrays.asList(38, 85, 72, 94, 29, 88, 65);\n        List<Integer> passedSorted = marks.stream()\n            .filter(m -> m >= 40)\n            .sorted(Comparator.reverseOrder())\n            .collect(Collectors.toList());\n\n        double avg = marks.stream().filter(m -> m >= 40).mapToInt(Integer::intValue).average().orElse(0);\n        System.out.println(\"Passed (descending): \" + passedSorted);\n        System.out.printf(\"Passed average: %.2f%n\", avg);\n    }\n}"
  }
};
