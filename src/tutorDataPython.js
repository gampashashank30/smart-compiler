// ─── AI Tutor Curriculum Data for Python ───────────────────────────────────────
// Pre-written educational content for Python programming topics.
// Completely separate from C and Java curricula — zero shared state.
// Strictly sorted Level 1 -> Level 5 with explicit `order` per topic.

export const PYTHON_LEVELS = {
  "1": {
    "name": "Python Fundamentals",
    "color": "#10b981",
    "tag": "beginner",
    "description": "Core syntax, print statements, dynamic variables, and conditionals"
  },
  "2": {
    "name": "Loops & Iterations",
    "color": "#0ea5e9",
    "tag": "beginner",
    "description": "While loops, for-in loops with range(), digit programs, and list comprehensions"
  },
  "3": {
    "name": "Functions & Collections",
    "color": "#f59e0b",
    "tag": "intermediate",
    "description": "Reusable functions, modules, list programs, tuples, dictionaries, and sets"
  },
  "4": {
    "name": "Algorithms & Recursion",
    "color": "#6366f1",
    "tag": "intermediate",
    "description": "String algorithms, search, sorting, stacks, queues, linked lists, and recursion"
  },
  "5": {
    "name": "OOP & Error Handling",
    "color": "#8b5cf6",
    "tag": "advanced",
    "description": "Classes, abstract classes, exceptions, files (text, CSV, JSON), threads, and unit testing"
  }
};

export const PYTHON_CATEGORIES = [
  "Fundamentals",
  "Loops & Iterations",
  "Functions & Collections",
  "Algorithms & Recursion",
  "Files & Regex",
  "OOP & Error Handling",
  "Testing & Concurrency"
];

export const PYTHON_CURRICULUM = {
  "py-hello-world": {
    "id": "py-hello-world",
    "title": "Hello World & print()",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "5 min",
    "icon": "🐍",
    "concept": {
      "summary": "Your very first Python program. Python emphasizes readability and eliminates boilerplate.",
      "whatIsIt": "Python is an interpreted, high-level programming language. Unlike C or Java, you don't need a main function, class definition, or explicit semicolons just to display text on screen.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Invoke print()",
          "description": "print(\"Hello, World!\") passes the string argument to Python's built-in print function."
        },
        {
          "step": 2,
          "title": "Automatic Newline",
          "description": "By default, print() appends a newline (end='\\n') so the next output appears on a fresh line."
        },
        {
          "step": 3,
          "title": "Direct Execution",
          "description": "The Python interpreter reads your script top-to-bottom and executes statements immediately."
        }
      ],
      "keyTerms": [
        {
          "term": "print()",
          "definition": "A built-in function that outputs text or expressions to stdout."
        },
        {
          "term": "Interpreter",
          "definition": "A program that executes Python source code line by line without manual compilation steps."
        },
        {
          "term": "String literal",
          "definition": "Characters enclosed in single quotes ('') or double quotes (\"\")."
        }
      ],
      "realWorldExample": "Think of print() like texting a message to your phone screen. You provide the text inside quotation marks, and Python delivers it instantly.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Use print() whenever you want to inspect variables, present results to users, or log program milestones.",
      "commonMistakes": [
        "Writing Print() with a capital P (Python is strictly case-sensitive)",
        "Forgetting parentheses: print \"text\" is Python 2 syntax and throws SyntaxError in Python 3",
        "Mismatched quotes: 'Hello\" causes Unterminated string literal error"
      ],
      "diagramType": "py-print-io"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which is the valid Python 3 syntax to output text?",
        "options": [
          "echo 'Hello'",
          "print('Hello')",
          "System.out.println('Hello');",
          "printf('Hello');"
        ],
        "correct": 1,
        "explanation": "Python 3 uses the built-in function print(...) with parentheses."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What happens if you type Print('Hi') with a capital P?",
        "options": [
          "Prints in bold",
          "Runs normally",
          "NameError: name 'Print' is not defined",
          "Pauses execution"
        ],
        "correct": 2,
        "explanation": "Python is case-sensitive; 'print' is defined in the standard library, but 'Print' is not."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "What does print() append to the end of output by default?",
        "options": [
          "A space",
          "A newline (\\n)",
          "A semicolon",
          "Nothing"
        ],
        "correct": 1,
        "explanation": "The default value of end in print() is '\\n'."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "Which quotation styles are valid for single-line strings in Python?",
        "options": [
          "Only double quotes (\"hello\")",
          "Only single quotes ('hello')",
          "Both single ('hello') and double (\"hello\")",
          "Backticks (`hello`) only"
        ],
        "correct": 2,
        "explanation": "Python allows both single and double quotes interchangeably."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "How do you print two strings on the same line using multiple print() calls?",
        "options": [
          "print('Hello', end=' ') then print('World')",
          "print('Hello', inline=True)",
          "print.sameLine('Hello', 'World')",
          "print('Hello') ++ print('World')"
        ],
        "correct": 0,
        "explanation": "Setting end=' ' overrides the default newline with a space."
      }
    ],
    "logicHints": {
      "approach": "Call the print() function passing your message string.",
      "keySteps": [
        "Step 1: Write print(\"Hello, Python!\")",
        "Step 2: Run to see output in terminal"
      ],
      "pseudocode": "PRINT \"Hello, Python!\""
    },
    "referenceSolution": "# Python Hello World\nprint(\"Hello, Python!\")\n",
    "order": 1
  },
  "py-variables-types": {
    "id": "py-variables-types",
    "title": "Variables & Dynamic Typing",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "📦",
    "concept": {
      "summary": "Variables in Python store references to values. Types are determined dynamically at runtime.",
      "whatIsIt": "In Python, you do not need to specify data types like int or float before a variable name. You assign a value using '=', and Python automatically infers the data type.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Assignment",
          "description": "name = 'Alice' assigns the string object to variable name."
        },
        {
          "step": 2,
          "title": "Dynamic Rebinding",
          "description": "Variables can refer to different types over their lifetime (e.g. x = 10 then x = 'ten')."
        },
        {
          "step": 3,
          "title": "f-Strings",
          "description": "Use f'Hello {name}, you have {score} points' to embed expressions cleanly inside strings."
        }
      ],
      "keyTerms": [
        {
          "term": "Dynamic Typing",
          "definition": "Types are associated with run-time values, not named variable bindings."
        },
        {
          "term": "f-String",
          "definition": "Formatted string literals prefixed with 'f' that allow inline variable interpolation."
        },
        {
          "term": "type()",
          "definition": "Built-in function returning the class type of any object."
        }
      ],
      "realWorldExample": "Think of a variable as a sticky note with a name. You can stick that label onto an integer box, and later move it onto a string box.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Every time you need to retain or transform calculations, names, or program state.",
      "commonMistakes": [
        "Concatenating str and int with + directly: 'Score: ' + 10 causes TypeError. Use f'Score: {10}'.",
        "Using variable names starting with digits (e.g. 1st_val)",
        "Shadowing built-in names like int, str, list, or print"
      ],
      "diagramType": "py-variables"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How do you declare and initialize an integer variable in Python?",
        "options": [
          "int x = 5;",
          "var x = 5",
          "x = 5",
          "integer x := 5"
        ],
        "correct": 2,
        "explanation": "In Python, write the variable name, equals sign, and value: x = 5."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What is the output of type(3.14)?",
        "options": [
          "<class 'int'>",
          "<class 'float'>",
          "<class 'double'>",
          "<class 'decimal'>"
        ],
        "correct": 1,
        "explanation": "Floating-point numbers in Python are of class 'float'."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What error occurs if you run: 'Age: ' + 25 ?",
        "options": [
          "SyntaxError",
          "TypeError: can only concatenate str to str",
          "ValueError",
          "NameError"
        ],
        "correct": 1,
        "explanation": "Python does not automatically coerce integers to strings during addition."
      },
      {
        "id": 4,
        "difficulty": "easy",
        "question": "Which is a valid formatted string (f-string) in Python?",
        "options": [
          "format('Hello %s', name)",
          "f'Hello {name}'",
          "@'Hello {name}'",
          "${Hello name}"
        ],
        "correct": 1,
        "explanation": "Prefixing quotes with 'f' creates an f-string."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "What is the boolean evaluation of the integer 0 in Python?",
        "options": [
          "True",
          "False",
          "None",
          "Error"
        ],
        "correct": 1,
        "explanation": "In Python, numeric 0 evaluates to False in a boolean context ('falsy')."
      }
    ],
    "logicHints": {
      "approach": "Create variables for name, age, and temperature, then print them using an f-string.",
      "keySteps": [
        "Step 1: Set name = 'Pythonista'",
        "Step 2: Set age = 20",
        "Step 3: Set temp = 36.6",
        "Step 4: Use print(f'...')"
      ],
      "pseudocode": "SET name TO 'Pythonista'\nSET age TO 20\nPRINT formatted string with name and age"
    },
    "referenceSolution": "# Variables and Data Types in Python\nname = \"Pythonista\"\nage = 20\ntemp = 36.6\nis_active = True\n\nprint(f\"Name: {name} ({type(name).__name__})\")\nprint(f\"Age: {age} ({type(age).__name__})\")\nprint(f\"Temp: {temp} ({type(temp).__name__})\")\nprint(f\"Active: {is_active} ({type(is_active).__name__})\")\n",
    "order": 2
  },
  "py-operators-math": {
    "id": "py-operators-math",
    "title": "Arithmetic & Math Operators",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "8 min",
    "icon": "➗",
    "concept": {
      "summary": "Perform calculations using arithmetic operators (+, -, *, /, //, %, **).",
      "whatIsIt": "Python supports standard arithmetic plus floor division (//) that truncates decimals, and power (**). Division (/) always returns a float in Python 3.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Standard Division (/)",
          "description": "7 / 2 returns 3.5 (float)."
        },
        {
          "step": 2,
          "title": "Floor Division (//)",
          "description": "7 // 2 returns 3 (integer quotient)."
        },
        {
          "step": 3,
          "title": "Modulus (%) & Power (**)",
          "description": "7 % 2 returns 1 (remainder); 2 ** 3 returns 8 (exponentiation)."
        }
      ],
      "keyTerms": [
        {
          "term": "// (Floor division)",
          "definition": "Divides and rounds down to the nearest integer."
        },
        {
          "term": "% (Modulus)",
          "definition": "Returns the remainder of a division operation."
        },
        {
          "term": "** (Power)",
          "definition": "Raises the left operand to the power of the right operand."
        }
      ],
      "realWorldExample": "Modulus (%) is like checking the minute hand on a clock: 65 minutes is 65 % 60 = 5 minutes past the hour.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "For any numeric computation, even/odd tests (num % 2 == 0), or geometric formulas.",
      "commonMistakes": [
        "Confusing / (float division) with // (integer floor division)",
        "ZeroDivisionError when dividing by 0",
        "Confusing ^ (bitwise XOR) with ** (exponentiation)"
      ],
      "diagramType": "py-variables"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the result of 9 // 2 in Python?",
        "options": [
          "4.5",
          "4",
          "5",
          "1"
        ],
        "correct": 1,
        "explanation": "// performs floor division, rounding 4.5 down to 4."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What is the operator for exponentiation (e.g., 2 to the power 3) in Python?",
        "options": [
          "^",
          "**",
          "pow",
          "^^"
        ],
        "correct": 1,
        "explanation": "Python uses '**' for exponentiation: 2 ** 3 = 8."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What is the result of 17 % 5?",
        "options": [
          "3.4",
          "3",
          "2",
          "1"
        ],
        "correct": 2,
        "explanation": "17 divided by 5 is 3 with remainder 2."
      },
      {
        "id": 4,
        "difficulty": "easy",
        "question": "What does 10 / 2 evaluate to in Python 3?",
        "options": [
          "5",
          "5.0",
          "Error",
          "5L"
        ],
        "correct": 1,
        "explanation": "Single slash '/' division always produces a float in Python 3 (5.0)."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "How do you check if a number x is even in Python?",
        "options": [
          "x / 2 == 0",
          "x % 2 == 0",
          "x // 2 == 0",
          "is_even(x)"
        ],
        "correct": 1,
        "explanation": "x % 2 == 0 checks if dividing x by 2 yields a remainder of 0."
      }
    ],
    "logicHints": {
      "approach": "Calculate area and perimeter of a rectangle with length and width.",
      "keySteps": [
        "Step 1: Set length = 10, width = 5",
        "Step 2: area = length * width",
        "Step 3: perimeter = 2 * (length + width)",
        "Step 4: Print results"
      ],
      "pseudocode": "SET length = 10, width = 5\narea = length * width\nperimeter = 2 * (length + width)\nPRINT area, perimeter"
    },
    "referenceSolution": "# Arithmetic calculations in Python\nlength = 10\nwidth = 5\n\narea = length * width\nperimeter = 2 * (length + width)\n\nprint(f\"Length: {length}, Width: {width}\")\nprint(f\"Area: {area}\")\nprint(f\"Perimeter: {perimeter}\")\nprint(f\"Floor division (17 // 5): {17 // 5}\")\nprint(f\"Modulus (17 % 5): {17 % 5}\")\nprint(f\"Exponent (2 ** 4): {2 ** 4}\")\n",
    "order": 3
  },
  "py-user-input": {
    "id": "py-user-input",
    "title": "User Input & Type Casting",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "⌨️",
    "concept": {
      "summary": "Read input from stdin using input() and convert types using int(), float(), and str().",
      "whatIsIt": "input() reads a line from stdin as a string. To perform arithmetic, you must convert the string into a numeric type like int() or float().",
      "howItWorks": [
        {
          "step": 1,
          "title": "Read String",
          "description": "text = input() reads standard input as a string."
        },
        {
          "step": 2,
          "title": "Type Cast",
          "description": "num = int(text) parses the string into an integer."
        },
        {
          "step": 3,
          "title": "Compute & Output",
          "description": "Use the converted number in calculations and display results."
        }
      ],
      "keyTerms": [
        {
          "term": "input()",
          "definition": "Built-in function that reads a line from input as a string."
        },
        {
          "term": "Type Casting",
          "definition": "Explicitly converting a value from one data type to another (e.g. int('42') -> 42)."
        },
        {
          "term": "ValueError",
          "definition": "Raised when trying to cast an incompatible string (like int('abc'))."
        }
      ],
      "realWorldExample": "A digital thermometer takes an analog sensor voltage and casts it into a human-readable decimal temperature number.",
      "timeComplexity": "O(length of input string)",
      "spaceComplexity": "O(length of input string)",
      "whenToUse": "Whenever interacting with a user or processing input piped into the script.",
      "commonMistakes": [
        "Forgetting that input() always returns str: input() + input() concatenates strings instead of adding numbers",
        "Passing a float string directly to int(): int('3.14') throws ValueError (use float('3.14') instead)"
      ],
      "diagramType": "py-print-io"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What data type does input() always return in Python?",
        "options": [
          "int",
          "str",
          "object",
          "dynamic based on content"
        ],
        "correct": 1,
        "explanation": "input() always returns a string (str)."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "If the user enters 5 and 3, what does print(a + b) output without casting?",
        "options": [
          "8",
          "53",
          "15",
          "TypeError"
        ],
        "correct": 1,
        "explanation": "Since a and b are strings '5' and '3', + concatenates them into '53'."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "Which function converts a string to an integer?",
        "options": [
          "to_int()",
          "int()",
          "Integer.parse()",
          "cast_int()"
        ],
        "correct": 1,
        "explanation": "int() converts valid numeric strings to integers."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "What error is raised by int('hello')?",
        "options": [
          "TypeError",
          "ValueError",
          "KeyError",
          "CastError"
        ],
        "correct": 1,
        "explanation": "Converting non-numeric strings to int raises a ValueError."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "How do you convert float 3.99 into an integer?",
        "options": [
          "int(3.99) -> 3",
          "round(3.99) -> 3",
          "floor(3.99) -> 4",
          "toInt(3.99)"
        ],
        "correct": 0,
        "explanation": "int() truncates the decimal portion, resulting in 3."
      }
    ],
    "logicHints": {
      "approach": "Read a number from input or set a default, square it, and print the result.",
      "keySteps": [
        "Step 1: Read val = input() or use a fallback",
        "Step 2: Cast n = int(val)",
        "Step 3: Compute square = n * n",
        "Step 4: Print the squared value"
      ],
      "pseudocode": "val = INPUT\nn = CAST val TO INT\nPRINT n * n"
    },
    "referenceSolution": "# User Input and Type Casting\nimport sys\n\nraw = sys.stdin.read().strip()\nif not raw:\n    raw = \"7\"\n\nnum = int(raw.split()[0])\nsquare = num ** 2\n\nprint(f\"Input number: {num}\")\nprint(f\"{num} squared is: {square}\")\n",
    "order": 4
  },
  "py-swap-conversions": {
    "id": "py-swap-conversions",
    "order": 5,
    "title": "Swap Numbers & Unit Conversions",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "8 min",
    "icon": "🔄",
    "concept": {
      "summary": "Swap variables cleanly with tuple unpacking (a, b = b, a) and compute Celsius/Fahrenheit and compound interest formulas.",
      "whatIsIt": "In introductory Python programming, swapping two numbers without a temporary variable and evaluating scientific formulas (temperature conversion, compound interest) introduce Python expressions and tuple packing/unpacking.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Tuple Swap",
          "description": "a, b = b, a evaluates the right-hand tuple first and unpacks values simultaneously."
        },
        {
          "step": 2,
          "title": "Formula Evaluation",
          "description": "Apply operator precedence cleanly: F = (C * 9 / 5) + 32."
        },
        {
          "step": 3,
          "title": "Formatted Output",
          "description": "Use round(val, 2) or :.2f inside f-strings for neat decimal precision."
        }
      ],
      "keyTerms": [
        {
          "term": "Tuple Unpacking",
          "definition": "Assigning elements from an iterable into multiple variables in a single statement."
        },
        {
          "term": ":.2f Format Specifier",
          "definition": "Formats floating-point numbers to exactly two decimal places inside f-strings."
        }
      ],
      "realWorldExample": "Like swapping two coffee cups with both hands simultaneously instead of needing an empty third cup.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Whenever swapping values in sorting algorithms or converting units in scientific calculations.",
      "commonMistakes": [
        "Writing a = b followed by b = a (loses original value of a)",
        "Omitting parentheses around (9 / 5) * c or compound interest exponents"
      ],
      "diagramType": "py-swap-conversions"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is printed after executing: a = 10; b = 25; a, b = b, a; print(a, b)?",
        "options": [
          "10 25",
          "25 25",
          "25 10",
          "SyntaxError"
        ],
        "correct": 2,
        "explanation": "Python evaluates (b, a) as (25, 10) first and then assigns a=25 and b=10."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which expression converts Celsius (c) to Fahrenheit?",
        "options": [
          "(c * 5 / 9) + 32",
          "(c * 9 / 5) + 32",
          "(c - 32) * 9 / 5",
          "c * 1.8 - 32"
        ],
        "correct": 1,
        "explanation": "The standard conversion formula is F = (C × 9/5) + 32."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "How do you format float 123.4567 to 2 decimal places in an f-string?",
        "options": [
          "f\"{x:2f}\"",
          "f\"{x:.2f}\"",
          "f\"{x.round(2)}\"",
          "f\"{%.2f:x}\""
        ],
        "correct": 1,
        "explanation": "Inside f-strings, the precision format specifier is :.2f."
      }
    ],
    "logicHints": {
      "approach": "Swap x and y with tuple unpacking, then compute Fahrenheit and compound interest.",
      "keySteps": [
        "Step 1: Initialize x = 15, y = 42 and swap using x, y = y, x",
        "Step 2: Compute f_temp = (celsius * 9 / 5) + 32",
        "Step 3: Compute amount = p * (1 + r / 100) ** t"
      ],
      "pseudocode": "SWAP(x, y)\nF = (C * 9 / 5) + 32\nCI = P * (1 + R/100)^T - P"
    },
    "referenceSolution": "# Swap Two Numbers, Temperature Conversion & Compound Interest\nx, y = 15, 42\nprint(f\"Before swap: x={x}, y={y}\")\nx, y = y, x\nprint(f\"After swap:  x={x}, y={y}\")\n\ncelsius = 37.0\nfahrenheit = (celsius * 9 / 5) + 32\nprint(f\"{celsius} C = {fahrenheit:.2f} F\")\n\np, r, t = 10000, 7.5, 3\namount = p * (1 + r / 100) ** t\nci = amount - p\nprint(f\"Compound Interest (P={p}, R={r}%, T={t}yr): {ci:.2f}\")\n"
  },
  "py-conditionals": {
    "id": "py-conditionals",
    "title": "Conditionals (if, elif, else)",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "🔀",
    "concept": {
      "summary": "Branch your code based on logical conditions using if, elif, and else with strict indentation.",
      "whatIsIt": "Python uses whitespace indentation (4 spaces) instead of curly braces to define code blocks. Conditions are evaluated from top to bottom.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Check condition",
          "description": "if score >= 90: evaluates the boolean expression. The colon ':' marks block start."
        },
        {
          "step": 2,
          "title": "Indented Block",
          "description": "All statements in that branch must be indented consistently."
        },
        {
          "step": 3,
          "title": "elif & else",
          "description": "elif handles alternative tests; else handles any fallback."
        }
      ],
      "keyTerms": [
        {
          "term": "Indentation",
          "definition": "Leading whitespace that defines block scope in Python."
        },
        {
          "term": "elif",
          "definition": "Short for 'else if' — tests another condition if previous tests were False."
        },
        {
          "term": "Logical Operators",
          "definition": "Python uses plain English words: 'and', 'or', and 'not'."
        }
      ],
      "realWorldExample": "A traffic light: IF light is green -> go; ELIF light is yellow -> prepare to stop; ELSE -> stop.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "To make decisions, validate inputs, or branch execution paths.",
      "commonMistakes": [
        "Forgetting the colon ':' at the end of if/elif/else lines",
        "Mixing tabs and spaces (IndentationError)",
        "Writing 'else if' instead of the keyword 'elif'"
      ],
      "diagramType": "py-conditionals"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What character MUST follow an if or elif condition in Python?",
        "options": [
          "Semicolon (;)",
          "Colon (:)",
          "Left brace ({)",
          "Arrow (->)"
        ],
        "correct": 1,
        "explanation": "Every if, elif, else in Python ends with a colon (:)."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "How does Python define the body of an if statement?",
        "options": [
          "Surrounding with begin/end",
          "Surrounding with { }",
          "Whitespace indentation",
          "Parentheses ( )"
        ],
        "correct": 2,
        "explanation": "Python enforces indentation to determine code block boundaries."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "Which logical operators are native to Python?",
        "options": [
          "&&, ||, !",
          "and, or, not",
          "AND, OR, NOT",
          "&, |, ~"
        ],
        "correct": 1,
        "explanation": "Python uses lowercase keywords: 'and', 'or', 'not'."
      },
      {
        "id": 4,
        "difficulty": "easy",
        "question": "What is the keyword for 'else if' in Python?",
        "options": [
          "else if",
          "elseif",
          "elif",
          "else_if"
        ],
        "correct": 2,
        "explanation": "Python uses 'elif'."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "What prints if score = 75?\nif score >= 90: print('A')\nelif score >= 70: print('B')\nelse: print('C')",
        "options": [
          "A",
          "B",
          "C",
          "B and C"
        ],
        "correct": 1,
        "explanation": "75 >= 70 is True, so 'B' is printed."
      }
    ],
    "logicHints": {
      "approach": "Check if a number is positive, negative, or zero.",
      "keySteps": [
        "Step 1: Define num = 42",
        "Step 2: if num > 0 -> Positive",
        "Step 3: elif num < 0 -> Negative",
        "Step 4: else -> Zero"
      ],
      "pseudocode": "IF num > 0 THEN PRINT 'Positive'\nELIF num < 0 THEN PRINT 'Negative'\nELSE PRINT 'Zero'"
    },
    "referenceSolution": "# Conditionals in Python\nnum = 42\n\nif num > 0:\n    print(f\"{num} is Positive\")\nelif num < 0:\n    print(f\"{num} is Negative\")\nelse:\n    print(\"Number is Zero\")\n",
    "order": 6
  },
  "py-largest-three-checks": {
    "id": "py-largest-three-checks",
    "order": 7,
    "title": "Largest of Three, Even/Odd & Leap Year",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "⚖️",
    "concept": {
      "summary": "Use compound boolean expressions (and, or, %) to find the largest of three numbers, classify even/odd, and verify leap years.",
      "whatIsIt": "A foundational conditional exercise covering nested and chained if-elif-else conditions with modular arithmetic.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Even / Odd Test",
          "description": "n % 2 == 0 is True for even integers and False for odd integers."
        },
        {
          "step": 2,
          "title": "Leap Year Rule",
          "description": "Divisible by 400 OR (divisible by 4 AND not divisible by 100)."
        },
        {
          "step": 3,
          "title": "Largest of Three",
          "description": "Compare a >= b and a >= c, then elif b >= c, else c."
        }
      ],
      "keyTerms": [
        {
          "term": "and / or",
          "definition": "Short-circuit logical operators combining boolean conditions cleanly."
        },
        {
          "term": "Century Year Rule",
          "definition": "Years like 1900 are NOT leap years unless divisible by 400 (like 2000)."
        }
      ],
      "realWorldExample": "Calendar apps use the exact (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0) rule to add Feb 29.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Form validation, calendar math, and multi-branch decision trees.",
      "commonMistakes": [
        "Checking only year % 4 == 0 and wrongly marking 1900 as a leap year",
        "Writing a > b > c instead of (a >= b and a >= c)"
      ],
      "diagramType": "py-largest-three-checks"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which condition correctly checks whether `year` is a leap year?",
        "options": [
          "year % 4 == 0",
          "(year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)",
          "year % 100 == 0 and year % 4 == 0",
          "year % 4 != 0"
        ],
        "correct": 1,
        "explanation": "Century years divisible by 100 must also be divisible by 400 to be leap years."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Is 1900 a leap year?",
        "options": [
          "Yes",
          "No, divisible by 100 but not 400",
          "Only in Python 3",
          "Yes because 1900 % 4 == 0"
        ],
        "correct": 1,
        "explanation": "1900 is divisible by 100 and not by 400, so it has 365 days."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "What does -7 % 2 evaluate to in Python?",
        "options": [
          "0",
          "-1",
          "1",
          "Error"
        ],
        "correct": 2,
        "explanation": "In Python, modulo keeps the divisor sign; (-7) % 2 == 1 (non-zero, hence odd)."
      }
    ],
    "logicHints": {
      "approach": "Write small helper conditions using %, >=, and, or.",
      "keySteps": [
        "Step 1: Compare a, b, c with if-elif-else to pick largest",
        "Step 2: Use num % 2 == 0 for even/odd",
        "Step 3: Apply (yr % 400 == 0) or (yr % 4 == 0 and yr % 100 != 0)"
      ],
      "pseudocode": "IF (yr%400==0 OR (yr%4==0 AND yr%100!=0)) THEN LEAP ELSE NOT LEAP"
    },
    "referenceSolution": "# Largest of 3, Even/Odd, and Leap Year\na, b, c = 28, 45, 19\nif a >= b and a >= c:\n    largest = a\nelif b >= c:\n    largest = b\nelse:\n    largest = c\nprint(f\"Largest of ({a}, {b}, {c}) = {largest}\")\n\nfor n in [14, 27]:\n    print(f\"{n} is {'Even' if n % 2 == 0 else 'Odd'}\")\n\nfor yr in [1900, 2000, 2024, 2025]:\n    is_leap = (yr % 400 == 0) or (yr % 4 == 0 and yr % 100 != 0)\n    print(f\"{yr}: {'Leap Year' if is_leap else 'Not a Leap Year'}\")\n"
  },
  "py-simple-calculator": {
    "id": "py-simple-calculator",
    "order": 8,
    "title": "Menu-Driven Calculator & Grade System",
    "category": "Fundamentals",
    "level": "beginner",
    "levelNum": 1,
    "estimatedTime": "10 min",
    "icon": "🧮",
    "concept": {
      "summary": "Dispatch operations (+, -, *, /, //, %) safely using if-elif-else chains and guard against division by zero.",
      "whatIsIt": "Combines conditional branching with arithmetic operators and defensive checks—ideal for building calculators and college grade evaluators.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Operator Dispatch",
          "description": "Match operator symbol (+, -, *, /) via if-elif-else branches."
        },
        {
          "step": 2,
          "title": "Zero Guard",
          "description": "Check b == 0 before performing /, //, or % to avoid ZeroDivisionError."
        },
        {
          "step": 3,
          "title": "Fallback Branch",
          "description": "Handle unknown operators cleanly in the final else block."
        }
      ],
      "keyTerms": [
        {
          "term": "Guard Clause",
          "definition": "Checking invalid input (like divisor == 0) before executing risky math."
        },
        {
          "term": "Chained elif",
          "definition": "Multi-way selection guaranteeing at most one branch runs."
        }
      ],
      "realWorldExample": "University grade calculators map marks ranges (90+ S/O, 80+ A+, 70+ A) cleanly with descending elif thresholds.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Whenever mapping discrete choices or score brackets to actions.",
      "commonMistakes": [
        "Forgetting to guard b == 0 on division/modulo",
        "Writing ascending score checks (score >= 40 before score >= 90) so everyone gets the lowest grade"
      ],
      "diagramType": "py-simple-calculator"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "In a grade ladder (90+ -> O, 75+ -> A, 60+ -> B), which order must elif conditions follow?",
        "options": [
          "Lowest threshold first",
          "Highest threshold first",
          "Random order",
          "Alphabetical order"
        ],
        "correct": 1,
        "explanation": "Highest threshold first ensures 95 matches O instead of being caught early by >= 60."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What happens if you divide by 0 without a guard in Python?",
        "options": [
          "Returns 0",
          "Returns None",
          "Raises ZeroDivisionError",
          "Prints inf"
        ],
        "correct": 2,
        "explanation": "Python raises ZeroDivisionError for division or modulo by zero."
      }
    ],
    "logicHints": {
      "approach": "Write calculate(a, op, b) checking b == 0 on division operators, and compute letter grade.",
      "keySteps": [
        "Step 1: Check op in +, -, *, / inside if-elif-else",
        "Step 2: If op == \"/\" and b == 0 return error message",
        "Step 3: Classify percentage marks descending from 90"
      ],
      "pseudocode": "FUNC calc(a, op, b):\n  IF op == \"/\" AND b == 0: RETURN \"Undefined\"\n  ..."
    },
    "referenceSolution": "# Menu-Driven Calculator & Grade Classifier\ndef calculate(a, op, b):\n    if op == '+':\n        return a + b\n    elif op == '-':\n        return a - b\n    elif op == '*':\n        return a * b\n    elif op == '/':\n        return \"Error: Division by zero\" if b == 0 else round(a / b, 2)\n    elif op == '%':\n        return \"Error: Modulo by zero\" if b == 0 else a % b\n    return \"Invalid operator\"\n\nfor a, op, b in [(20, '+', 5), (20, '/', 4), (20, '/', 0), (17, '%', 5)]:\n    print(f\"{a} {op} {b} = {calculate(a, op, b)}\")\n\ndef grade(marks):\n    if marks >= 90: return 'O (Outstanding)'\n    elif marks >= 80: return 'A+'\n    elif marks >= 70: return 'A'\n    elif marks >= 60: return 'B+'\n    elif marks >= 40: return 'Pass'\n    return 'Fail'\n\nprint(\"Marks 84 -> Grade:\", grade(84))\n"
  },
  "py-loops": {
    "id": "py-loops",
    "title": "Loops with for & range()",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "🔁",
    "concept": {
      "summary": "Iterate across sequences and numeric ranges cleanly using Python's for loop.",
      "whatIsIt": "Python for-loops are iterators that iterate over elements of any sequence (range, lists, strings), avoiding off-by-one counter bugs.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Generate range",
          "description": "range(start, stop, step) generates integers starting at start up to stop - 1."
        },
        {
          "step": 2,
          "title": "Iteration",
          "description": "for i in range(5): executes 5 times with i = 0, 1, 2, 3, 4."
        },
        {
          "step": 3,
          "title": "Accumulate",
          "description": "Add each value into a running total or perform repetitive logic."
        }
      ],
      "keyTerms": [
        {
          "term": "range(n)",
          "definition": "Returns a sequence of integers from 0 to n-1."
        },
        {
          "term": "for-in",
          "definition": "Iterates through each element in an iterable object."
        },
        {
          "term": "Accumulator",
          "definition": "A variable used to maintain a running sum or state across loop iterations."
        }
      ],
      "realWorldExample": "A playlist playing song 1, song 2, song 3 until the end of the list is reached.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Whenever you know how many times to repeat code or want to traverse a collection.",
      "commonMistakes": [
        "Assuming range(1, 5) includes 5 — it stops at 4",
        "Modifying a list while iterating directly over it"
      ],
      "diagramType": "py-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What numbers does range(1, 5) produce?",
        "options": [
          "1, 2, 3, 4, 5",
          "1, 2, 3, 4",
          "0, 1, 2, 3, 4, 5",
          "2, 3, 4, 5"
        ],
        "correct": 1,
        "explanation": "range(start, stop) stops before stop, producing 1, 2, 3, 4."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "How many times does 'for i in range(3):' execute?",
        "options": [
          "2 times",
          "3 times",
          "4 times",
          "0 times"
        ],
        "correct": 1,
        "explanation": "Iterates for i = 0, 1, 2 (3 times)."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What does range(10, 0, -2) generate?",
        "options": [
          "10, 8, 6, 4, 2",
          "10, 8, 6, 4, 2, 0",
          "8, 6, 4, 2, 0",
          "Empty sequence"
        ],
        "correct": 0,
        "explanation": "Starts at 10, decrements by 2, stops before 0 (10, 8, 6, 4, 2)."
      },
      {
        "id": 4,
        "difficulty": "easy",
        "question": "Which keyword immediately exits a loop?",
        "options": [
          "exit",
          "skip",
          "break",
          "stop"
        ],
        "correct": 2,
        "explanation": "'break' exits the loop immediately."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "What is the value of total after: total = sum(range(1, 4))?",
        "options": [
          "6",
          "10",
          "4",
          "3"
        ],
        "correct": 0,
        "explanation": "1 + 2 + 3 = 6."
      }
    ],
    "logicHints": {
      "approach": "Sum numbers from 1 to N using range(1, n + 1).",
      "keySteps": [
        "Step 1: n = 5, total = 0",
        "Step 2: for i in range(1, n + 1): total += i",
        "Step 3: Print total"
      ],
      "pseudocode": "total = 0\nFOR i FROM 1 TO N: total += i\nPRINT total"
    },
    "referenceSolution": "# Sum of numbers 1 to N in Python\nn = 5\ntotal = 0\n\nfor i in range(1, n + 1):\n    total += i\n\nprint(f\"Sum of 1 to {n} is: {total}\")\n",
    "order": 9
  },
  "py-while-loops": {
    "id": "py-while-loops",
    "title": "While Loops & Sentinel Control",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "🔄",
    "concept": {
      "summary": "Repeat code while a boolean condition remains true.",
      "whatIsIt": "While loops execute as long as their condition is True. They are ideal when the number of iterations is not known beforehand (e.g. countdowns, game loops).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Evaluate Condition",
          "description": "while count > 0: checks if count is greater than zero."
        },
        {
          "step": 2,
          "title": "Execute Body",
          "description": "Run statements inside the block."
        },
        {
          "step": 3,
          "title": "Update State",
          "description": "Must update count (e.g. count -= 1) to avoid an infinite loop."
        }
      ],
      "keyTerms": [
        {
          "term": "while",
          "definition": "Executes a block repeatedly as long as the test condition is True."
        },
        {
          "term": "Infinite Loop",
          "definition": "A loop whose condition never becomes False, hanging the program."
        },
        {
          "term": "Sentinel Value",
          "definition": "A special value used to terminate a loop (e.g. typing 'quit')."
        }
      ],
      "realWorldExample": "A battery charger running: while battery < 100%: keep charging.",
      "timeComplexity": "O(iterations)",
      "spaceComplexity": "O(1)",
      "whenToUse": "When loop termination depends on dynamic conditions or user commands.",
      "commonMistakes": [
        "Forgetting to increment/decrement the counter, resulting in an infinite loop",
        "Off-by-one comparisons (using > instead of >=)"
      ],
      "diagramType": "py-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What causes a while loop to become infinite?",
        "options": [
          "Using a break statement",
          "The condition never evaluates to False",
          "Using Python 3",
          "Indenting 4 spaces"
        ],
        "correct": 1,
        "explanation": "If the test condition never becomes False, the loop never terminates."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "How many times does this loop run?\nx = 3\nwhile x > 0:\n    x -= 1",
        "options": [
          "2 times",
          "3 times",
          "4 times",
          "Infinite"
        ],
        "correct": 1,
        "explanation": "Runs for x = 3, 2, 1 (3 times); when x = 0 the condition is False."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "Which statement skips to the next loop iteration?",
        "options": [
          "skip",
          "pass",
          "continue",
          "next"
        ],
        "correct": 2,
        "explanation": "'continue' skips the rest of the current iteration."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "Can a while loop have an 'else' block in Python?",
        "options": [
          "No, only if statements have else",
          "Yes, it runs when the while condition becomes False naturally",
          "Only in functions",
          "Only with try-except"
        ],
        "correct": 1,
        "explanation": "A while-else block executes when the loop condition becomes False (unless exited by break)."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "What does x -= 1 mean?",
        "options": [
          "x = x - 1",
          "x is less than 1",
          "x equals -1",
          "x decrements only if positive"
        ],
        "correct": 0,
        "explanation": "x -= 1 is shorthand for x = x - 1."
      }
    ],
    "logicHints": {
      "approach": "Reverse the digits of a positive number using a while loop and modulus math.",
      "keySteps": [
        "Step 1: n = 1234, reversed_num = 0",
        "Step 2: while n > 0: digit = n % 10; reversed_num = reversed_num * 10 + digit; n //= 10",
        "Step 3: Print reversed_num"
      ],
      "pseudocode": "WHILE n > 0:\n  digit = n % 10\n  rev = rev * 10 + digit\n  n = n // 10\nPRINT rev"
    },
    "referenceSolution": "# Reverse a number with while loop\nnum = 12345\noriginal = num\nreversed_num = 0\n\nwhile num > 0:\n    digit = num % 10\n    reversed_num = (reversed_num * 10) + digit\n    num //= 10\n\nprint(f\"Original: {original}\")\nprint(f\"Reversed: {reversed_num}\")\n",
    "order": 10
  },
  "py-fibonacci-factorial": {
    "id": "py-fibonacci-factorial",
    "order": 11,
    "title": "Fibonacci Series & Factorial (Iterative)",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "🐚",
    "concept": {
      "summary": "Generate the first N Fibonacci numbers using two rolling variables and compute N! iteratively in O(N) time.",
      "whatIsIt": "Classic iterative exercises demonstrating accumulator loops (factorial) and sliding-state tuple updates (Fibonacci).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Fibonacci Rolling State",
          "description": "Start a, b = 0, 1; on each iteration print a and shift a, b = b, a + b."
        },
        {
          "step": 2,
          "title": "Factorial Accumulator",
          "description": "Start fact = 1 and multiply fact *= i for i in range(1, n + 1)."
        },
        {
          "step": 3,
          "title": "Arbitrary Precision",
          "description": "Python ints never overflow—even 50! computes accurately."
        }
      ],
      "keyTerms": [
        {
          "term": "Fibonacci Sequence",
          "definition": "Each term after 0 and 1 is the sum of the preceding two terms."
        },
        {
          "term": "Accumulator",
          "definition": "Variable (like fact = 1) updated step-by-step across loop iterations."
        }
      ],
      "realWorldExample": "Iterative Fibonacci runs in O(N) time vs naive recursion O(2^N), computing the 100th term instantaneously.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Computing sequences, combinatorics (nCr), and dynamic programming foundations.",
      "commonMistakes": [
        "Initializing fact = 0 instead of 1 (makes every product 0)",
        "Updating a = b; b = a + b sequentially without a temp variable"
      ],
      "diagramType": "py-fibonacci-factorial"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the time complexity of iterative Fibonacci up to N terms?",
        "options": [
          "O(1)",
          "O(log N)",
          "O(N)",
          "O(2^N)"
        ],
        "correct": 2,
        "explanation": "A single loop executes N iterations in linear O(N) time and O(1) space."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What is 0! (factorial of zero)?",
        "options": [
          "0",
          "1",
          "-1",
          "Undefined"
        ],
        "correct": 1,
        "explanation": "By mathematical definition and range(1, 1) empty product, 0! equals 1."
      }
    ],
    "logicHints": {
      "approach": "Use a, b = 0, 1 for Fibonacci and fact = 1 loop for factorial.",
      "keySteps": [
        "Step 1: Initialize a, b = 0, 1 and loop n times updating a, b = b, a + b",
        "Step 2: Loop i from 2 to n multiplying fact *= i"
      ],
      "pseudocode": "a=0, b=1\nFOR i IN 1..n: PRINT a; a,b = b, a+b"
    },
    "referenceSolution": "# Fibonacci Series & Factorial (Iterative)\nn = 10\na, b = 0, 1\nfib_terms = []\nfor _ in range(n):\n    fib_terms.append(a)\n    a, b = b, a + b\nprint(f\"First {n} Fibonacci terms:\", fib_terms)\n\nnum = 6\nfact = 1\nfor i in range(2, num + 1):\n    fact *= i\nprint(f\"{num}! = {fact}\")\n"
  },
  "py-armstrong-palindrome": {
    "id": "py-armstrong-palindrome",
    "order": 12,
    "title": "Palindrome & Armstrong Number Check",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "🪞",
    "concept": {
      "summary": "Extract digits using % 10 and // 10 in a while loop to reverse numbers, test palindromes, and check Armstrong numbers.",
      "whatIsIt": "A number is an Armstrong (narcissistic) number if the sum of its digits raised to the power of digit count equals the number itself (e.g., 153 = 1³ + 5³ + 3³).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Digit Extraction",
          "description": "digit = temp % 10 isolates the rightmost digit; temp //= 10 removes it."
        },
        {
          "step": 2,
          "title": "Reverse Accumulation",
          "description": "rev = rev * 10 + digit builds the reversed integer digit-by-digit."
        },
        {
          "step": 3,
          "title": "Power Sum",
          "description": "Add digit ** num_digits for Armstrong check and compare against the original n."
        }
      ],
      "keyTerms": [
        {
          "term": "Palindrome Number",
          "definition": "An integer that reads identically forward and backward (e.g. 121, 1331)."
        },
        {
          "term": "Armstrong Number",
          "definition": "Number equal to the sum of its digits each raised to total digit count (e.g. 153, 370, 9474)."
        }
      ],
      "realWorldExample": "Digit extraction (% 10, // 10) underpins checksum algorithms like Luhn credit-card validation.",
      "timeComplexity": "O(d) where d is number of digits",
      "spaceComplexity": "O(1)",
      "whenToUse": "Digit manipulation problems and integer validation.",
      "commonMistakes": [
        "Mutating n directly instead of copying into temp = n, then failing n == rev comparison",
        "Assuming Armstrong always uses cube (^3) instead of len(digits) for 4-digit numbers like 1634"
      ],
      "diagramType": "py-armstrong-palindrome"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which expression extracts the last digit of positive integer `temp`?",
        "options": [
          "temp // 10",
          "temp % 10",
          "temp / 10",
          "temp ** 10"
        ],
        "correct": 1,
        "explanation": "temp % 10 yields the remainder after division by 10, which is the units digit."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Why must 1634 raise digits to the 4th power to test Armstrong?",
        "options": [
          "Because it is even",
          "Because Armstrong raises each digit to the total number of digits in the number",
          "Because 4 is smallest factor",
          "It uses 3rd power like 153"
        ],
        "correct": 1,
        "explanation": "1634 has 4 digits: 1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634."
      }
    ],
    "logicHints": {
      "approach": "Preserve original number in temp, peel digits via % 10 and //= 10.",
      "keySteps": [
        "Step 1: rev = 0; while temp > 0: rev = rev * 10 + temp % 10; temp //= 10",
        "Step 2: Compare rev == original for palindrome",
        "Step 3: Count digits k and sum digit ** k"
      ],
      "pseudocode": "WHILE temp > 0:\n  d = temp % 10\n  rev = rev*10 + d\n  temp //= 10"
    },
    "referenceSolution": "# Palindrome & Armstrong Number Check\ndef is_palindrome_num(n):\n    temp, rev = n, 0\n    while temp > 0:\n        rev = rev * 10 + (temp % 10)\n        temp //= 10\n    return n >= 0 and n == rev\n\ndef is_armstrong(n):\n    power = len(str(n))\n    temp, total = n, 0\n    while temp > 0:\n        total += (temp % 10) ** power\n        temp //= 10\n    return total == n\n\nfor val in [121, 153, 1634, 123]:\n    print(f\"{val}: palindrome={is_palindrome_num(val)}, armstrong={is_armstrong(val)}\")\n"
  },
  "py-digit-number-programs": {
    "id": "py-digit-number-programs",
    "order": 13,
    "title": "Sum of Digits, Perfect, Strong & Harshad Numbers",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "🔢",
    "concept": {
      "summary": "Solve the classic digit-based lab programs: count and sum digits, and check perfect, strong and Harshad (Niven) numbers.",
      "whatIsIt": "Many number programs follow one pattern: take the last digit with n % 10, then drop it with n //= 10, repeating until n becomes 0. A perfect number equals the sum of its proper divisors (6 = 1 + 2 + 3). A strong number equals the sum of the factorials of its digits (145 = 1! + 4! + 5!). A Harshad number is divisible by the sum of its digits (18 / 9 = 2).",
      "howItWorks": [
        {
          "step": 1,
          "title": "Extract digits",
          "description": "digit = n % 10 gives the last digit; n //= 10 removes it."
        },
        {
          "step": 2,
          "title": "Accumulate",
          "description": "Add the digit (sum), its factorial (strong) or count it (digit count) in each pass."
        },
        {
          "step": 3,
          "title": "Compare",
          "description": "After the loop, compare the result with the original number, which you saved in a copy first."
        }
      ],
      "keyTerms": [
        {
          "term": "Perfect Number",
          "definition": "Sum of divisors excluding itself equals the number: 6, 28, 496."
        },
        {
          "term": "Strong Number",
          "definition": "Sum of factorials of digits equals the number: 1, 2, 145, 40585."
        },
        {
          "term": "Harshad Number",
          "definition": "Divisible by the sum of its own digits, e.g. 18, 21, 1729."
        },
        {
          "term": "% and //",
          "definition": "n % 10 is the last digit; n // 10 removes the last digit."
        }
      ],
      "realWorldExample": "Digit sums are used in check digits for ISBNs, credit-card validation (Luhn algorithm) and Aadhaar numbers.",
      "timeComplexity": "O(d) for d digits; perfect-number check O(n)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Any question that asks you to work on the individual digits of a number.",
      "commonMistakes": [
        "Using / instead of //, which turns n into a float and the loop never ends correctly",
        "Changing n inside the loop and then comparing with the changed n instead of a saved copy",
        "Including the number itself when summing divisors for a perfect number",
        "Starting the divisor loop at 0, which causes ZeroDivisionError"
      ],
      "diagramType": "py-digit-number-programs"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is 1729 % 10?",
        "options": [
          "1",
          "9",
          "172",
          "17"
        ],
        "correct": 1,
        "explanation": "% 10 gives the last digit, 9."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Which of these is a strong number?",
        "options": [
          "123",
          "145",
          "153",
          "28"
        ],
        "correct": 1,
        "explanation": "1! + 4! + 5! = 1 + 24 + 120 = 145."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "Why save n in a variable like temp before the digit loop?",
        "options": [
          "To make it faster",
          "Because the loop reduces n to 0, and we still need the original to compare",
          "Python requires it",
          "To convert it to a string"
        ],
        "correct": 1,
        "explanation": "The loop destroys n, so compare the result with the saved original."
      }
    ],
    "logicHints": {
      "approach": "Write one small function per check, each using the same % 10 and //= 10 loop.",
      "keySteps": [
        "Step 1: digit_sum(n): while n > 0: total += n % 10; n //= 10",
        "Step 2: is_perfect(n): sum divisors from 1 to n // 2",
        "Step 3: is_strong(n): add math.factorial(digit) for each digit and compare with n",
        "Step 4: is_harshad(n): n % digit_sum(n) == 0",
        "Step 5: Print the results for a range of numbers"
      ],
      "pseudocode": "WHILE n > 0:\n    d = n % 10\n    total += d   (or factorial(d))\n    n = n // 10\nRETURN total == original"
    },
    "referenceSolution": "# Digit-based number programs: count & sum of digits, perfect, strong and Harshad numbers\nimport math\n\ndef digit_count(n):\n    count = 0\n    while n > 0:\n        count += 1\n        n //= 10\n    return count\n\ndef digit_sum(n):\n    total = 0\n    while n > 0:\n        total += n % 10      # take the last digit\n        n //= 10             # drop the last digit\n    return total\n\ndef is_perfect(n):\n    # sum of proper divisors (excluding n itself) equals n, e.g. 6 = 1 + 2 + 3\n    return n > 1 and sum(d for d in range(1, n // 2 + 1) if n % d == 0) == n\n\ndef is_strong(n):\n    # sum of factorials of digits equals n, e.g. 145 = 1! + 4! + 5!\n    total, temp = 0, n\n    while temp > 0:\n        total += math.factorial(temp % 10)\n        temp //= 10\n    return total == n\n\ndef is_harshad(n):\n    # divisible by the sum of its digits, e.g. 18 / (1 + 8) = 2\n    return n % digit_sum(n) == 0\n\nn = 1729\nprint(f\"{n}: {digit_count(n)} digits, digit sum = {digit_sum(n)}\")\nprint(\"Perfect numbers below 1000:\", [x for x in range(1, 1000) if is_perfect(x)])\nprint(\"Strong numbers below 50000:\", [x for x in range(1, 50000) if is_strong(x)])\nprint(\"Is 18 a Harshad number?\", is_harshad(18))\nprint(\"Is 19 a Harshad number?\", is_harshad(19))\n"
  },
  "py-prime-numbers": {
    "id": "py-prime-numbers",
    "order": 14,
    "title": "Prime Check & Primes in Range (for-else)",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "🔢",
    "concept": {
      "summary": "Test primality cleanly in O(sqrt(N)) time and use Python's unique for-else loop to list all primes in an interval.",
      "whatIsIt": "Prime generation is a classic number-theory problem. Python offers a unique `for-else` construct where the `else` block runs only if no `break` occurred.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Edge Guard",
          "description": "Numbers <= 1 are not prime."
        },
        {
          "step": 2,
          "title": "Sqrt Bound",
          "description": "Only check divisors from 2 up to int(n ** 0.5) + 1."
        },
        {
          "step": 3,
          "title": "for-else Magic",
          "description": "If n % d == 0 triggers break, else is skipped; if loop completes cleanly, n is prime!"
        }
      ],
      "keyTerms": [
        {
          "term": "for-else",
          "definition": "An else clause attached to a loop executes ONLY when the loop did not exit via break."
        },
        {
          "term": "Sqrt Optimization",
          "definition": "If n has a factor > sqrt(n), its pair factor must be < sqrt(n)."
        }
      ],
      "realWorldExample": "RSA encryption relies on testing and multiplying massive prime numbers.",
      "timeComplexity": "O(N sqrt(N)) for range",
      "spaceComplexity": "O(1) per check",
      "whenToUse": "Primality checks, factoring, and finding clean loop search matches.",
      "commonMistakes": [
        "Treating 1 as a prime number",
        "Checking divisors all the way to n-1 instead of int(n**0.5) + 1"
      ],
      "diagramType": "py-prime-numbers"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "When does the `else` block of a `for ... else` loop execute in Python?",
        "options": [
          "Only when break is executed",
          "Only when the loop finishes naturally without hitting break",
          "On every iteration",
          "Only when the sequence is empty (never otherwise)"
        ],
        "correct": 1,
        "explanation": "Loop else runs when the loop was NOT terminated early by break."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Why do we only test divisors up to sqrt(n)?",
        "options": [
          "Python limits range() size",
          "Every composite n has at least one factor <= sqrt(n)",
          "Prime numbers are all odd",
          "It skips even multiples automatically"
        ],
        "correct": 1,
        "explanation": "If a * b = n and a > sqrt(n), then b must be < sqrt(n)."
      }
    ],
    "logicHints": {
      "approach": "Check n <= 1 first, loop d from 2 to int(n**0.5), break on n % d == 0.",
      "keySteps": [
        "Step 1: Skip n < 2",
        "Step 2: for d in range(2, int(n ** 0.5) + 1): if n % d == 0: break",
        "Step 3: else: append n to primes list"
      ],
      "pseudocode": "FOR n IN low..high:\n  FOR d IN 2..sqrt(n): IF n%d==0 BREAK\n  ELSE: PRINT n"
    },
    "referenceSolution": "# Prime Numbers in a Range using for-else and O(sqrt(N))\nstart, end = 10, 50\nprimes = []\nfor n in range(start, end + 1):\n    if n < 2:\n        continue\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            break\n    else:\n        primes.append(n)\n\nprint(f\"Primes between {start} and {end}:\", primes)\nprint(\"Total count:\", len(primes))\n"
  },
  "py-gcd-lcm": {
    "id": "py-gcd-lcm",
    "order": 15,
    "title": "GCD & LCM (Euclidean Algorithm)",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "➗",
    "concept": {
      "summary": "Compute Greatest Common Divisor rapidly with Euclid's modulo reduction and derive LCM via (a * b) // gcd.",
      "whatIsIt": "Euclid's algorithm replaces (a, b) with (b, a % b) until b becomes 0, running in logarithmic O(log(min(a, b))) steps.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Modulo Step",
          "description": "While b != 0, update a, b = b, a % b."
        },
        {
          "step": 2,
          "title": "Terminate",
          "description": "When b == 0, a holds the GCD."
        },
        {
          "step": 3,
          "title": "Derive LCM",
          "description": "LCM(a, b) = abs(a * b) // gcd(a, b)."
        }
      ],
      "keyTerms": [
        {
          "term": "GCD / HCF",
          "definition": "Largest positive integer dividing both a and b with zero remainder."
        },
        {
          "term": "LCM",
          "definition": "Smallest positive multiple divisible by both a and b."
        }
      ],
      "realWorldExample": "Used to simplify fractions (8/12 -> 2/3) and synchronize repeating schedules.",
      "timeComplexity": "O(log(min(a, b)))",
      "spaceComplexity": "O(1)",
      "whenToUse": "Fraction simplification, modular inverse, and number-theory problems.",
      "commonMistakes": [
        "Using float division / instead of // when computing LCM",
        "Overwriting original inputs before computing a * b for LCM"
      ],
      "diagramType": "py-gcd-lcm"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the time complexity of the Euclidean GCD algorithm?",
        "options": [
          "O(a + b)",
          "O(log(min(a, b)))",
          "O(a * b)",
          "O(N^2)"
        ],
        "correct": 1,
        "explanation": "Each step reduces the smaller value rapidly, completing in logarithmic time."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Given GCD(12, 18) = 6, what is LCM(12, 18)?",
        "options": [
          "18",
          "24",
          "36",
          "72"
        ],
        "correct": 2,
        "explanation": "LCM = (12 * 18) // 6 = 216 // 6 = 36."
      }
    ],
    "logicHints": {
      "approach": "Preserve originals, loop while b != 0 doing a, b = b, a % b, then divide product by gcd.",
      "keySteps": [
        "Step 1: def gcd(a, b): while b: a, b = b, a % b; return abs(a)",
        "Step 2: lcm = abs(x * y) // gcd(x, y)"
      ],
      "pseudocode": "WHILE b != 0: a, b = b, a % b\nlcm = (x * y) // a"
    },
    "referenceSolution": "# GCD & LCM using Euclidean Algorithm\ndef gcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return abs(a)\n\ndef lcm(a, b):\n    if a == 0 or b == 0:\n        return 0\n    return abs(a * b) // gcd(a, b)\n\nfor x, y in [(48, 18), (15, 25), (36, 60)]:\n    print(f\"({x}, {y}) -> GCD = {gcd(x, y)}, LCM = {lcm(x, y)}\")\n"
  },
  "py-nested-loops-patterns": {
    "id": "py-nested-loops-patterns",
    "title": "Nested Loops & Star Patterns",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "⭐",
    "concept": {
      "summary": "Place loops inside loops to generate 2D grids, multiplication tables, and geometric patterns.",
      "whatIsIt": "For each single iteration of the outer loop, the inner loop runs to completion. This is the foundation of 2D coordinates, matrices, and pattern drawing.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Outer Loop (Rows)",
          "description": "Controls which row is currently being printed."
        },
        {
          "step": 2,
          "title": "Inner Loop (Columns)",
          "description": "Prints symbols or values across that row."
        },
        {
          "step": 3,
          "title": "Row Break",
          "description": "After inner loop completes, print() moves to the next line."
        }
      ],
      "keyTerms": [
        {
          "term": "Nested Loop",
          "definition": "A loop statement placed inside the body of another loop."
        },
        {
          "term": "Time Complexity O(N^2)",
          "definition": "Running an N-step loop inside an N-step loop performs N * N iterations."
        }
      ],
      "realWorldExample": "A calendar grid: for each week (outer loop), iterate through each day Monday to Sunday (inner loop).",
      "timeComplexity": "O(rows * cols)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Drawing grids, processing pixels in an image, or comparing pairs of items.",
      "commonMistakes": [
        "Using the same loop variable name for both outer and inner loops",
        "Forgetting print() at the end of each row to move to the next line"
      ],
      "diagramType": "py-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "If outer loop runs 3 times and inner loop runs 4 times, how many total inner iterations occur?",
        "options": [
          "7",
          "12",
          "9",
          "4"
        ],
        "correct": 1,
        "explanation": "3 * 4 = 12 total iterations."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "How do you print without moving to a new line in Python?",
        "options": [
          "print(x, nl=False)",
          "print(x, end='')",
          "print.noNewline(x)",
          "print(x, next=False)"
        ],
        "correct": 1,
        "explanation": "end='' overrides the default newline with an empty string."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "What is printed by: print('*' * 4)?",
        "options": [
          "****",
          "* * * *",
          "16",
          "SyntaxError"
        ],
        "correct": 0,
        "explanation": "Python string multiplication repeats the string: '****'."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "Which loop runs faster in nested loops?",
        "options": [
          "Outer loop",
          "Inner loop finishes all its cycles per single outer step",
          "Both run in parallel",
          "Depends on variable names"
        ],
        "correct": 1,
        "explanation": "The inner loop runs through all its steps for every single step of the outer loop."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "What complexity results from two loops each iterating N times?",
        "options": [
          "O(N)",
          "O(2N)",
          "O(N^2)",
          "O(log N)"
        ],
        "correct": 2,
        "explanation": "N iterations * N iterations = O(N^2) quadratic complexity."
      }
    ],
    "logicHints": {
      "approach": "Print a right-angled star triangle of height 5.",
      "keySteps": [
        "Step 1: for i in range(1, 6):",
        "Step 2: print('* ' * i)",
        "Step 3: Run and view triangle"
      ],
      "pseudocode": "FOR i FROM 1 TO rows:\n  PRINT '*' i times"
    },
    "referenceSolution": "# Right-angled triangle pattern in Python\nrows = 5\n\nfor i in range(1, rows + 1):\n    for j in range(1, i + 1):\n        print(\"*\", end=\" \")\n    print()  # Move to next row\n",
    "order": 16
  },
  "py-number-pyramid-patterns": {
    "id": "py-number-pyramid-patterns",
    "order": 17,
    "title": "Number Pyramid & Floyd's Triangle",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "12 min",
    "icon": "📐",
    "concept": {
      "summary": "Master nested loops and string multiplication to print centered number pyramids and continuous Floyd's triangles.",
      "whatIsIt": "Pattern printing exercises help build fluency with row/column indices and formatting.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Leading Spaces",
          "description": "Print \"  \" * (rows - r) or spaces so pyramid rows align symmetrically."
        },
        {
          "step": 2,
          "title": "Row Counters",
          "description": "Inner loops print ascending 1..r then descending r-1..1."
        },
        {
          "step": 3,
          "title": "Continuous Counter",
          "description": "Keep an outer variable count = 1 incremented inside Floyd's triangle."
        }
      ],
      "keyTerms": [
        {
          "term": "Floyd's Triangle",
          "definition": "Right-angled triangle filled with consecutive natural numbers row by row."
        },
        {
          "term": "Outer/Inner Loop",
          "definition": "Outer loop controls rows; inner loops control spaces and values per row."
        }
      ],
      "realWorldExample": "Mirrors grid rendering logic for seating charts, calendars, and ASCII tables.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(N)",
      "whenToUse": "Strengthening nested iteration and alignment mastery.",
      "commonMistakes": [
        "Resetting Floyd counter inside the row loop instead of outside",
        "Forgetting end=\"\" or joining without spaces"
      ],
      "diagramType": "py-number-pyramid-patterns"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How many numbers appear in row 4 of Floyd's Triangle?",
        "options": [
          "3",
          "4",
          "7",
          "10"
        ],
        "correct": 1,
        "explanation": "Row r contains exactly r consecutive numbers."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "In a centered pyramid of height `rows`, how many leading spaces are typically printed on row `r` (1-indexed)?",
        "options": [
          "r",
          "rows + r",
          "rows - r",
          "2 * rows"
        ],
        "correct": 2,
        "explanation": "Top row (r=1) has the most spaces (rows - 1); bottom row (r=rows) has 0."
      }
    ],
    "logicHints": {
      "approach": "Use one outer loop for rows 1..N, build spaces and numbers for pyramid and running counter for Floyd.",
      "keySteps": [
        "Step 1: Print leading spaces \" \" * (rows - r)",
        "Step 2: Print ascending 1..r and descending r-1..1",
        "Step 3: Print Floyd's triangle with persistent num += 1"
      ],
      "pseudocode": "num = 1\nFOR r IN 1..rows: PRINT next r values incrementing num"
    },
    "referenceSolution": "# Number Pyramid & Floyd's Triangle\nrows = 4\nprint(\"--- Centered Number Pyramid ---\")\nfor r in range(1, rows + 1):\n    spaces = \"  \" * (rows - r)\n    inc = [str(i) for i in range(1, r + 1)]\n    dec = [str(i) for i in range(r - 1, 0, -1)]\n    print(spaces + \" \".join(inc + dec))\n\nprint(\"\\n--- Floyd's Triangle ---\")\nnum = 1\nfor r in range(1, rows + 1):\n    row_vals = []\n    for _ in range(r):\n        row_vals.append(f\"{num:2d}\")\n        num += 1\n    print(\" \".join(row_vals))\n"
  },
  "py-list-comprehensions": {
    "id": "py-list-comprehensions",
    "title": "List Comprehensions",
    "category": "Loops & Iterations",
    "level": "beginner",
    "levelNum": 2,
    "estimatedTime": "10 min",
    "icon": "✨",
    "concept": {
      "summary": "Write elegant, one-line list creation and filtering expressions in idiomatic Python.",
      "whatIsIt": "List comprehensions provide a concise way to create lists from existing iterables: [expression for item in iterable if condition].",
      "howItWorks": [
        {
          "step": 1,
          "title": "Expression",
          "description": "The transformed output value placed at the start (e.g. x ** 2)."
        },
        {
          "step": 2,
          "title": "For clause",
          "description": "for x in range(10) specifies the source items."
        },
        {
          "step": 3,
          "title": "Optional Filter",
          "description": "if x % 2 == 0 filters only even items."
        }
      ],
      "keyTerms": [
        {
          "term": "List Comprehension",
          "definition": "A syntactic construct for creating a list based on existing lists."
        },
        {
          "term": "Idiomatic Python (Pythonic)",
          "definition": "Writing code that exploits Python's native features for readability and speed."
        }
      ],
      "realWorldExample": "Filtering a fruit basket: [fruit.upper() for fruit in basket if 'berry' in fruit].",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "whenToUse": "When creating new lists by mapping or filtering existing data.",
      "commonMistakes": [
        "Making comprehensions too long and complex (hurts readability; split into regular loops if > 2 clauses)"
      ],
      "diagramType": "py-collections"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What does [x * 2 for x in [1, 2, 3]] evaluate to?",
        "options": [
          "[1, 2, 3]",
          "[2, 4, 6]",
          "[2, 2, 2]",
          "Error"
        ],
        "correct": 1,
        "explanation": "Multiplies each element by 2: [2, 4, 6]."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What does [x for x in range(10) if x % 2 == 0] produce?",
        "options": [
          "All numbers 0-9",
          "Odd numbers [1, 3, 5, 7, 9]",
          "Even numbers [0, 2, 4, 6, 8]",
          "[2, 4, 6, 8, 10]"
        ],
        "correct": 2,
        "explanation": "Filters for even numbers from 0 to 9."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "Which brackets are used for a list comprehension?",
        "options": [
          "( )",
          "{ }",
          "[ ]",
          "< >"
        ],
        "correct": 2,
        "explanation": "Square brackets [ ] produce a list."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "Are list comprehensions generally faster than equivalent manual for-append loops in CPython?",
        "options": [
          "Yes, they run at C-level bytecode optimization",
          "No, they are always slower",
          "They are identical in every way",
          "Only on Linux"
        ],
        "correct": 0,
        "explanation": "List comprehensions are implemented in optimized C bytecode."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "Can a list comprehension transform strings?",
        "options": [
          "No, numbers only",
          "Yes, e.g. [s.upper() for s in words]",
          "Only single characters",
          "Only with regular expressions"
        ],
        "correct": 1,
        "explanation": "Any valid Python expression can be used as the output transformation."
      }
    ],
    "logicHints": {
      "approach": "Create a list of squares for all even numbers between 1 and 10.",
      "keySteps": [
        "Step 1: Use [x ** 2 for x in range(1, 11) if x % 2 == 0]",
        "Step 2: Print the resulting list"
      ],
      "pseudocode": "result = [x * x FOR x IN 1..10 IF x IS EVEN]\nPRINT result"
    },
    "referenceSolution": "# List comprehension in Python\nnumbers = range(1, 11)\neven_squares = [x ** 2 for x in numbers if x % 2 == 0]\n\nprint(\"Original:\", list(numbers))\nprint(\"Even squares:\", even_squares)\n",
    "order": 18
  },
  "py-functions-modules": {
    "id": "py-functions-modules",
    "title": "Functions & Default Arguments",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "⚡",
    "concept": {
      "summary": "Define reusable functions using def, handle return values, and set default parameters.",
      "whatIsIt": "Functions organize code into modular, testable units. In Python, functions are first-class objects that can be passed as arguments and returned from other functions.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Define with def",
          "description": "def greet(name, greeting='Hello'): defines parameters with optional defaults."
        },
        {
          "step": 2,
          "title": "Return Statement",
          "description": "return value passes results back; without return, None is returned."
        },
        {
          "step": 3,
          "title": "Invoke",
          "description": "Call with positional or keyword arguments: greet('Alice', greeting='Hi')."
        }
      ],
      "keyTerms": [
        {
          "term": "def",
          "definition": "Keyword used to declare a function."
        },
        {
          "term": "Default Argument",
          "definition": "A fallback value assumed when caller does not provide an argument."
        },
        {
          "term": "None",
          "definition": "Python's singleton object representing absence of a value."
        }
      ],
      "realWorldExample": "A blender: put in fruit (parameters), press blend (function body), pour out smoothie (return value).",
      "timeComplexity": "O(1) call overhead",
      "spaceComplexity": "O(1) frame per call",
      "whenToUse": "Whenever you repeat code or want to divide a program into logical modules.",
      "commonMistakes": [
        "Forgetting return and expecting a value from the function",
        "Using mutable defaults like def fn(lst=[]): — the list is shared across calls! Use lst=None instead."
      ],
      "diagramType": "py-functions-modules"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which keyword defines a function in Python?",
        "options": [
          "function",
          "def",
          "fn",
          "define"
        ],
        "correct": 1,
        "explanation": "Python uses 'def'."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What does a function return if there is no explicit return statement?",
        "options": [
          "0",
          "False",
          "None",
          "Error"
        ],
        "correct": 2,
        "explanation": "Functions implicitly return None without an explicit return statement."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "Given def add(a, b=10): return a + b, what is add(5)?",
        "options": [
          "5",
          "10",
          "15",
          "Error"
        ],
        "correct": 2,
        "explanation": "b takes default value 10, so 5 + 10 = 15."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "Can a Python function return multiple values?",
        "options": [
          "No, only one",
          "Yes, packed as a tuple",
          "Only via global variables",
          "Only with arrays"
        ],
        "correct": 1,
        "explanation": "Writing 'return x, y' returns a tuple (x, y) that can be unpacked."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "What is a docstring?",
        "options": [
          "A comment inside quotes right after def to document the function",
          "An encrypted string",
          "A type annotation",
          "A debugger tool"
        ],
        "correct": 0,
        "explanation": "Docstrings provide built-in documentation for functions."
      }
    ],
    "logicHints": {
      "approach": "Write a function to calculate factorial iteratively.",
      "keySteps": [
        "Step 1: def factorial(n):",
        "Step 2: result = 1; for i in range(1, n + 1): result *= i",
        "Step 3: return result"
      ],
      "pseudocode": "DEF factorial(n):\n  res = 1\n  FOR i IN 1..n: res *= i\n  RETURN res"
    },
    "referenceSolution": "# Factorial function in Python\ndef factorial(n):\n    \"\"\"Calculate factorial of n iteratively.\"\"\"\n    if n < 0:\n        return None\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\nfor num in [0, 3, 5]:\n    print(f\"{num}! = {factorial(num)}\")\n",
    "order": 19
  },
  "py-args-kwargs-modules": {
    "id": "py-args-kwargs-modules",
    "order": 20,
    "title": "*args, **kwargs, math & datetime",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "🧩",
    "concept": {
      "summary": "Accept arbitrary positional (*args) and keyword (**kwargs) arguments and leverage built-in math and datetime modules.",
      "whatIsIt": "Modern Python functions heavily use variable-length function arguments and Python standard library modules (`math`, `datetime`).",
      "howItWorks": [
        {
          "step": 1,
          "title": "*args Packing",
          "description": "Extra positional arguments are collected into a tuple inside the function."
        },
        {
          "step": 2,
          "title": "**kwargs Packing",
          "description": "Extra named arguments are collected into a dictionary."
        },
        {
          "step": 3,
          "title": "Stdlib Reuse",
          "description": "Import math (sqrt, gcd, factorial) and datetime (strftime) without external installs."
        }
      ],
      "keyTerms": [
        {
          "term": "*args",
          "definition": "Collects any number of positional arguments into a tuple."
        },
        {
          "term": "**kwargs",
          "definition": "Collects any number of keyword arguments into a dict."
        }
      ],
      "realWorldExample": "Python web frameworks and logging functions rely on *args and **kwargs to forward optional config parameters cleanly.",
      "timeComplexity": "O(N) in arg count",
      "spaceComplexity": "O(N)",
      "whenToUse": "Flexible helper APIs, wrappers/decorators, and date/math utilities.",
      "commonMistakes": [
        "Placing **kwargs before *args in function signature (SyntaxError)",
        "Forgetting normal parameters must precede *args"
      ],
      "diagramType": "py-args-kwargs-modules"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What data type is `args` inside `def fn(*args):`?",
        "options": [
          "list",
          "tuple",
          "dict",
          "set"
        ],
        "correct": 1,
        "explanation": "*args packs positional arguments into an immutable tuple."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What is the required parameter order in Python?",
        "options": [
          "def fn(**kwargs, *args, a)",
          "def fn(a, *args, **kwargs)",
          "def fn(*args, a, **kwargs)",
          "Order does not matter"
        ],
        "correct": 1,
        "explanation": "Standard positional params come first, then *args, then keyword-only/**kwargs."
      }
    ],
    "logicHints": {
      "approach": "Define a flexible summary function with *args and **kwargs, and demonstrate math + datetime formatting.",
      "keySteps": [
        "Step 1: def student_report(name, *marks, **meta)",
        "Step 2: Sum marks with sum(marks) and iterate meta.items()",
        "Step 3: Format timestamp using datetime.datetime.now().strftime(...)"
      ],
      "pseudocode": "FUNC report(name, *marks, **info): PRINT avg(marks), info"
    },
    "referenceSolution": "# *args, **kwargs, math & datetime Modules\nimport math\nfrom datetime import datetime\n\ndef student_summary(name, *marks, **meta):\n    avg = sum(marks) / len(marks) if marks else 0\n    print(f\"Student: {name} | Avg: {avg:.2f} | Subjects: {len(marks)}\")\n    for k, v in meta.items():\n        print(f\"  {k}: {v}\")\n\nstudent_summary(\"Ananya\", 88, 92, 95, 90, Track=\"CS\", Module=\"Core\")\nprint(f\"math.sqrt(144)={math.sqrt(144)}, math.factorial(5)={math.factorial(5)}\")\nprint(\"Generated on:\", datetime.now().strftime(\"%a %b %d %Y\"))\n"
  },
  "py-modules-random-sys": {
    "id": "py-modules-random-sys",
    "order": 21,
    "title": "Modules, import & __name__ (random, statistics, sys, time)",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "📦",
    "concept": {
      "summary": "Organise code into modules, import them in different ways, use standard-library modules (random, statistics, sys, time), and understand if __name__ == \"__main__\".",
      "whatIsIt": "A module is simply a .py file of functions and variables. import math loads the whole module; from random import randint loads chosen names; import statistics as st gives an alias. A package is a folder of modules. Every module has a __name__; it is \"__main__\" only when the file is run directly, so code under that check does not run when another file imports it.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Import styles",
          "description": "import math (use math.sqrt), from random import randint (use randint), import statistics as st (use st.mean)."
        },
        {
          "step": 2,
          "title": "Standard library",
          "description": "random for random numbers, statistics for mean/median/mode, sys for interpreter info, time for timing."
        },
        {
          "step": 3,
          "title": "Main guard",
          "description": "if __name__ == \"__main__\": main() runs the demo only when the file itself is executed."
        }
      ],
      "keyTerms": [
        {
          "term": "Module",
          "definition": "A single .py file that can be imported."
        },
        {
          "term": "Package",
          "definition": "A folder of modules (traditionally with an __init__.py file)."
        },
        {
          "term": "Alias",
          "definition": "A short name given with as, e.g. import numpy as np."
        },
        {
          "term": "__name__",
          "definition": "\"__main__\" when the file is run directly, otherwise the module's own name."
        }
      ],
      "realWorldExample": "A college project keeps marks.py (calculations), report.py (printing) and main.py; main.py imports the others, and each file can still be tested on its own using the __main__ check.",
      "timeComplexity": "Import cost is paid once per program run",
      "spaceComplexity": "O(1)",
      "whenToUse": "Whenever a program grows beyond one file, or you need ready-made tools from the standard library.",
      "commonMistakes": [
        "Naming your own file random.py or math.py, which hides the real module",
        "Using from module import * and accidentally overwriting your own names",
        "Forgetting the module prefix after import math (sqrt(4) instead of math.sqrt(4))",
        "Putting test code at the top level so it runs every time the module is imported"
      ],
      "diagramType": "py-modules-random-sys"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "After from random import randint, how do you call it?",
        "options": [
          "random.randint(1, 6)",
          "randint(1, 6)",
          "random(1, 6)",
          "import randint"
        ],
        "correct": 1,
        "explanation": "from ... import brings the name itself into your file."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "When is __name__ equal to \"__main__\"?",
        "options": [
          "Always",
          "When the file is imported",
          "When the file is run directly",
          "Only inside functions"
        ],
        "correct": 2,
        "explanation": "Python sets __name__ to \"__main__\" for the file that was executed."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What does random.seed(7) do?",
        "options": [
          "Makes numbers truly random",
          "Makes the same sequence of random numbers every run",
          "Limits numbers to 7",
          "Deletes old numbers"
        ],
        "correct": 1,
        "explanation": "A fixed seed makes the pseudo-random sequence repeat, which is useful for testing."
      }
    ],
    "logicHints": {
      "approach": "Import modules in three different styles, call one function from each, and wrap the demo in main().",
      "keySteps": [
        "Step 1: import math; from random import randint, seed; import statistics as st",
        "Step 2: Define a reusable function such as area_of_circle(r)",
        "Step 3: Inside main(), use math, random (with a seed), statistics, sys and time",
        "Step 4: Print __name__",
        "Step 5: Call main() only under if __name__ == \"__main__\":"
      ],
      "pseudocode": "import math\nfrom random import randint, seed\nimport statistics as st\ndef main(): ...\nIF __name__ == \"__main__\": main()"
    },
    "referenceSolution": "# Modules: import styles, aliases, random/sys/time and the __name__ == \"__main__\" check\nimport math                      # import the whole module\nfrom random import randint, seed # import selected names\nimport statistics as st          # import with an alias\nimport sys\nimport time\n\ndef area_of_circle(r):\n    \"\"\"A function other files could import from this module.\"\"\"\n    return round(math.pi * r * r, 2)\n\ndef main():\n    print(\"math.sqrt(144) =\", math.sqrt(144))\n    print(\"area_of_circle(7) =\", area_of_circle(7))\n\n    seed(7)                      # fixed seed -> same \"random\" numbers every run\n    rolls = [randint(1, 6) for _ in range(5)]\n    print(\"Dice rolls:\", rolls)\n\n    marks = [72, 85, 91, 66, 85]\n    print(\"mean =\", st.mean(marks), \"| median =\", st.median(marks), \"| mode =\", st.mode(marks))\n\n    print(\"Python version >= 3:\", sys.version_info.major >= 3)\n    print(\"Max recursion depth:\", sys.getrecursionlimit())\n\n    start = time.perf_counter()\n    total = sum(range(1_000_000))\n    elapsed = time.perf_counter() - start\n    print(\"Sum computed:\", total, \"| timed:\", elapsed >= 0)\n\n    print(\"This module's name:\", __name__)\n    print(\"math module comes from:\", math.__name__)\n\n# Runs only when this file is executed directly, not when it is imported\nif __name__ == \"__main__\":\n    main()\n"
  },
  "py-lists-dictionaries": {
    "id": "py-lists-dictionaries",
    "title": "Lists & Dictionaries",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "15 min",
    "icon": "📚",
    "concept": {
      "summary": "Lists store ordered sequences; dictionaries store fast key-value lookups.",
      "whatIsIt": "Lists ([]) are mutable, ordered sequences accessed by zero-based indexes. Dictionaries ({}) are hash tables mapping unique keys to values with O(1) average lookup.",
      "howItWorks": [
        {
          "step": 1,
          "title": "List Operations",
          "description": "items.append('x'), items.pop(), items[1:3] slicing."
        },
        {
          "step": 2,
          "title": "Dictionary Pairs",
          "description": "person = {'name': 'Sam', 'age': 25}; person['role'] = 'Dev'."
        },
        {
          "step": 3,
          "title": "Safe Access",
          "description": "person.get('salary', 0) prevents KeyError if key does not exist."
        }
      ],
      "keyTerms": [
        {
          "term": "List",
          "definition": "A mutable, ordered collection of items enclosed in square brackets []."
        },
        {
          "term": "Dictionary (dict)",
          "definition": "A collection of key-value pairs enclosed in curly braces {}."
        },
        {
          "term": "dict.get(k, def)",
          "definition": "Safe lookup returning fallback instead of KeyError."
        }
      ],
      "realWorldExample": "A list is like a numbered grocery list. A dictionary is like a contacts app where you look up a person's name to find their phone number.",
      "timeComplexity": "List append: O(1), Dict lookup: O(1)",
      "spaceComplexity": "O(N)",
      "whenToUse": "Use lists for sequences; use dictionaries whenever you need key-based lookup.",
      "commonMistakes": [
        "IndexError when accessing an out-of-range list index",
        "KeyError when accessing a non-existent dictionary key directly"
      ],
      "diagramType": "py-collections"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How do you append an element to a list?",
        "options": [
          "list.add(x)",
          "list.push(x)",
          "list.append(x)",
          "list.insert(x)"
        ],
        "correct": 2,
        "explanation": "Python lists use .append(x)."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What is [10, 20, 30, 40][1:3]?",
        "options": [
          "[10, 20]",
          "[20, 30]",
          "[20, 30, 40]",
          "[10, 20, 30]"
        ],
        "correct": 1,
        "explanation": "Slice [1:3] takes indexes 1 and 2: [20, 30]."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "Which brackets declare a dictionary literal?",
        "options": [
          "( )",
          "[ ]",
          "{ }",
          "< >"
        ],
        "correct": 2,
        "explanation": "Dictionaries use curly braces: {'a': 1}."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "Why use dict.get('k', 0) instead of dict['k']?",
        "options": [
          "Faster",
          "Avoids KeyError if 'k' is missing",
          "Sorts dictionary",
          "Deletes 'k'"
        ],
        "correct": 1,
        "explanation": ".get() returns fallback value instead of raising KeyError."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "What does len({'a': 1, 'b': 2}) return?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correct": 1,
        "explanation": "Returns the number of key-value pairs (2)."
      }
    ],
    "logicHints": {
      "approach": "Calculate sum and average of score list and store summary in dictionary.",
      "keySteps": [
        "Step 1: scores = [85, 92, 78, 90]",
        "Step 2: total = sum(scores), avg = total / len(scores)",
        "Step 3: summary = {'total': total, 'avg': avg}",
        "Step 4: Print summary"
      ],
      "pseudocode": "scores = [85, 92, 78, 90]\ntotal = SUM(scores)\navg = total / LEN(scores)\nPRINT summary"
    },
    "referenceSolution": "# Lists and Dictionaries in Python\nscores = [85, 92, 78, 90]\n\ntotal = sum(scores)\ncount = len(scores)\naverage = total / count\n\nsummary = {\n    \"count\": count,\n    \"total\": total,\n    \"average\": average\n}\n\nprint(\"Scores:\", scores)\nprint(f\"Summary: {summary}\")\n",
    "order": 22
  },
  "py-list-duplicates-second-largest": {
    "id": "py-list-duplicates-second-largest",
    "order": 23,
    "title": "List Programs: Remove Duplicates, Second Largest & Rotation",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "🧹",
    "concept": {
      "summary": "Practise the list programs asked in labs and exams: remove duplicates while keeping order, find the largest and second largest, rotate a list, and split even and odd values.",
      "whatIsIt": "Lists are ordered and allow duplicates. Removing duplicates can be done with a loop (keeps order), set() (fast but loses order) or dict.fromkeys() (fast and keeps order). The second largest is found in one pass by tracking the two biggest distinct values. Slicing (nums[k:] + nums[:k]) rotates a list.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Remove duplicates",
          "description": "Loop through items and append each one to a new list only if it is not already there."
        },
        {
          "step": 2,
          "title": "Second largest",
          "description": "Track first and second; when a bigger value arrives, the old first becomes second."
        },
        {
          "step": 3,
          "title": "Rotate and split",
          "description": "Slicing builds the rotated list; list comprehensions separate even and odd numbers."
        }
      ],
      "keyTerms": [
        {
          "term": "set()",
          "definition": "An unordered collection with no duplicates."
        },
        {
          "term": "dict.fromkeys()",
          "definition": "Creates a dict from a list; keys are unique and keep insertion order."
        },
        {
          "term": "Slicing",
          "definition": "nums[a:b] returns a new list from index a up to (not including) b."
        },
        {
          "term": "List Comprehension",
          "definition": "[x for x in nums if condition] builds a filtered list in one line."
        }
      ],
      "realWorldExample": "Cleaning an attendance list where a student scanned twice, then finding the second-highest score for the runner-up prize.",
      "timeComplexity": "Loop de-duplication O(n^2); set/dict.fromkeys O(n); second largest O(n)",
      "spaceComplexity": "O(n)",
      "whenToUse": "Cleaning input data, ranking, and any list question in lab exams.",
      "commonMistakes": [
        "Using sorted(nums)[-2] for second largest, which fails when the largest value repeats",
        "Removing items from a list while looping over the same list",
        "Expecting set() to keep the original order",
        "Rotating with an index larger than the length without using % len(nums)"
      ],
      "diagramType": "py-list-duplicates-second-largest"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which method removes duplicates AND keeps the original order?",
        "options": [
          "set(nums)",
          "sorted(nums)",
          "list(dict.fromkeys(nums))",
          "nums.sort()"
        ],
        "correct": 2,
        "explanation": "dict keys are unique and keep insertion order."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "For [92, 92, 88], what should second largest return?",
        "options": [
          "92",
          "88",
          "None",
          "180"
        ],
        "correct": 1,
        "explanation": "The second largest distinct value is 88; sorted(nums)[-2] would wrongly give 92."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "What is [1, 2, 3, 4][1:] + [1, 2, 3, 4][:1]?",
        "options": [
          "[2, 3, 4, 1]",
          "[4, 1, 2, 3]",
          "[1, 2, 3, 4]",
          "[2, 3, 4]"
        ],
        "correct": 0,
        "explanation": "Slicing moves the first element to the end: a left rotation by 1."
      }
    ],
    "logicHints": {
      "approach": "Write one function per task and test them all on the same marks list.",
      "keySteps": [
        "Step 1: remove_duplicates: loop and append if x not in seen",
        "Step 2: Compare with set() and dict.fromkeys()",
        "Step 3: second_largest: track first and second in one loop, skipping values equal to first",
        "Step 4: rotate_left: k %= len; return nums[k:] + nums[:k]",
        "Step 5: Split even and odd with list comprehensions"
      ],
      "pseudocode": "first = second = None\nFOR x IN nums:\n    IF first is None OR x > first: second = first; first = x\n    ELIF x != first AND (second is None OR x > second): second = x"
    },
    "referenceSolution": "# List programs: remove duplicates, largest/second largest, rotation and merging\ndef remove_duplicates(items):\n    seen = []\n    for x in items:\n        if x not in seen:        # keep the first occurrence, preserve order\n            seen.append(x)\n    return seen\n\ndef second_largest(nums):\n    first = second = None\n    for x in nums:\n        if first is None or x > first:\n            first, second = x, first\n        elif x != first and (second is None or x > second):\n            second = x\n    return second\n\ndef rotate_left(nums, k):\n    k %= len(nums)\n    return nums[k:] + nums[:k]   # slicing builds the rotated list\n\nmarks = [78, 92, 65, 92, 88, 65, 70]\nprint(\"Original:\", marks)\nprint(\"Without duplicates:\", remove_duplicates(marks))\nprint(\"Using set (order lost):\", sorted(set(marks)))\nprint(\"Using dict.fromkeys (order kept):\", list(dict.fromkeys(marks)))\nprint(\"Largest:\", max(marks), \"| Smallest:\", min(marks))\nprint(\"Second largest:\", second_largest(marks))\nprint(\"Rotate left by 2:\", rotate_left(marks, 2))\n\neven = [x for x in marks if x % 2 == 0]\nodd = [x for x in marks if x % 2 != 0]\nprint(\"Even:\", even, \"| Odd:\", odd)\nprint(\"Merged and sorted:\", sorted(even + odd, reverse=True))\nprint(\"Count of 92:\", marks.count(92), \"| Index of 88:\", marks.index(88))\n"
  },
  "py-matrix-operations": {
    "id": "py-matrix-operations",
    "order": 24,
    "title": "2D Lists: Matrix Addition, Transpose & Multiply",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "15 min",
    "icon": "🧮",
    "concept": {
      "summary": "Represent matrices as nested 2D lists and implement addition, transpose, and dot-product matrix multiplication.",
      "whatIsIt": "Matrix operations bridge 2D iteration and nested list comprehensions.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Addition",
          "description": "C[i][j] = A[i][j] + B[i][j] for identical dimensions."
        },
        {
          "step": 2,
          "title": "Transpose",
          "description": "T[j][i] = A[i][j], swapping row and column indices."
        },
        {
          "step": 3,
          "title": "Multiplication",
          "description": "C[i][j] = sum(A[i][k] * B[k][j] for k in range(cols_A))."
        }
      ],
      "keyTerms": [
        {
          "term": "Matrix Multiplication Condition",
          "definition": "Columns of A must equal rows of B."
        },
        {
          "term": "Shallow List Trap",
          "definition": "[[0]*3]*3 copies references to the SAME inner row; always use list comprehensions."
        }
      ],
      "realWorldExample": "Computer graphics transforms (rotation, scaling) and neural network layers multiply weight matrices.",
      "timeComplexity": "O(N^3) multiply, O(R*C) add/transpose",
      "spaceComplexity": "O(R*C)",
      "whenToUse": "2D grid algorithms, linear algebra, and table transformations.",
      "commonMistakes": [
        "Creating 2D matrix with [[0]*cols]*rows so changing one row mutates every row!",
        "Looping wrong inner dimension during matrix multiplication"
      ],
      "diagramType": "py-matrix-operations"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "Why is `m = [[0] * 3] * 3` buggy in Python?",
        "options": [
          "SyntaxError",
          "All 3 row references point to the same list object in memory",
          "Python forbids nested lists",
          "It creates tuples instead of lists"
        ],
        "correct": 1,
        "explanation": "Modifying m[0][1] alters m[1][1] and m[2][1] because * 3 duplicates the row reference."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "To multiply matrix A (2x3) by matrix B (3x4), what is the shape of the result?",
        "options": [
          "3x3",
          "2x4",
          "4x2",
          "Cannot multiply"
        ],
        "correct": 1,
        "explanation": "An (m x k) matrix times (k x n) yields an (m x n) matrix -> 2x4."
      }
    ],
    "logicHints": {
      "approach": "Initialize result matrix safely with [[0]*cols for _ in range(rows)] and compute sums.",
      "keySteps": [
        "Step 1: Add element-wise A[i][j] + B[i][j]",
        "Step 2: Transpose using [[A[r][c] for r in range(rows)] for c in range(cols)]",
        "Step 3: Multiply with triple loop i, j, k"
      ],
      "pseudocode": "C[i][j] = SUM(A[i][k] * B[k][j])"
    },
    "referenceSolution": "# Matrix Addition, Transpose & Multiplication\nA = [[1, 2], [3, 4]]\nB = [[5, 6], [7, 8]]\n\nadd_res = [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]\ntranspose_A = [[A[r][c] for r in range(len(A))] for c in range(len(A[0]))]\n\nmul_res = [[0 for _ in range(len(B[0]))] for _ in range(len(A))]\nfor i in range(len(A)):\n    for j in range(len(B[0])):\n        for k in range(len(B)):\n            mul_res[i][j] += A[i][k] * B[k][j]\n\nprint(\"A + B:\", add_res)\nprint(\"Transpose(A):\", transpose_A)\nprint(\"A * B:\", mul_res)\n"
  },
  "py-tuples-sets": {
    "id": "py-tuples-sets",
    "title": "Tuples & Sets",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "💎",
    "concept": {
      "summary": "Tuples provide immutable sequences; sets enforce unique elements with fast membership testing.",
      "whatIsIt": "Tuples (()) cannot be changed after creation (immutable), making them safe for fixed records and dictionary keys. Sets (set()) hold unordered, unique elements with O(1) membership tests ('in').",
      "howItWorks": [
        {
          "step": 1,
          "title": "Tuples (Immutable)",
          "description": "point = (10, 20); point[0] = 5 throws TypeError."
        },
        {
          "step": 2,
          "title": "Sets (Unique)",
          "description": "unique_ids = {1, 2, 2, 3} automatically de-duplicates to {1, 2, 3}."
        },
        {
          "step": 3,
          "title": "Set Math",
          "description": "setA & setB (intersection), setA | setB (union), setA - setB (difference)."
        }
      ],
      "keyTerms": [
        {
          "term": "Tuple",
          "definition": "An immutable ordered sequence enclosed in parentheses ()."
        },
        {
          "term": "Set",
          "definition": "An unordered collection of unique elements enclosed in curly braces {}."
        },
        {
          "term": "Membership test ('in')",
          "definition": "Checking if an element exists in a collection (O(1) in sets, O(N) in lists)."
        }
      ],
      "realWorldExample": "A tuple is like your date of birth (cannot be altered). A set is like a box of distinct colored markers — duplicate caps are not kept.",
      "timeComplexity": "Set lookup/add: O(1)",
      "spaceComplexity": "O(N)",
      "whenToUse": "Use tuples for read-only records; use sets for de-duplication and membership testing.",
      "commonMistakes": [
        "A single-element tuple requires a trailing comma: (42,) — writing (42) is just an integer inside parentheses!",
        "Trying to declare an empty set with {} — that creates an empty dict! Use set() instead."
      ],
      "diagramType": "py-collections"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Can you modify an element in a tuple after it is created?",
        "options": [
          "Yes, anytime",
          "No, tuples are immutable",
          "Only if it contains numbers",
          "Only in Python 2"
        ],
        "correct": 1,
        "explanation": "Tuples are immutable; modifying them raises a TypeError."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "How do you create an empty set in Python?",
        "options": [
          "{}",
          "set()",
          "[]",
          "empty_set()"
        ],
        "correct": 1,
        "explanation": "{} creates an empty dictionary; set() creates an empty set."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "What does set([1, 2, 2, 3, 3, 3]) produce?",
        "options": [
          "{1, 2, 2, 3, 3, 3}",
          "{1, 2, 3}",
          "[1, 2, 3]",
          "Error"
        ],
        "correct": 1,
        "explanation": "Sets automatically discard duplicate values: {1, 2, 3}."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "What is the time complexity of 'item in my_set' on average?",
        "options": [
          "O(N)",
          "O(1)",
          "O(N^2)",
          "O(log N)"
        ],
        "correct": 1,
        "explanation": "Sets use hash tables, making membership testing O(1) on average."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "What operator computes the intersection (common items) of two sets?",
        "options": [
          "+",
          "&",
          "|",
          "^"
        ],
        "correct": 1,
        "explanation": "The ampersand '&' performs set intersection."
      }
    ],
    "logicHints": {
      "approach": "Remove duplicates from a list using a set, and find common elements between two sets.",
      "keySteps": [
        "Step 1: nums = [1, 2, 2, 3, 4, 4, 5]",
        "Step 2: unique = set(nums)",
        "Step 3: other = {4, 5, 6, 7}",
        "Step 4: common = unique & other; print both"
      ],
      "pseudocode": "unique = TO_SET(nums)\ncommon = unique INTERSECT other\nPRINT unique, common"
    },
    "referenceSolution": "# Tuples and Sets in Python\ncoordinates = (37.7749, -122.4194)\nprint(f\"Tuple coordinates: {coordinates}\")\n\nraw_data = [1, 2, 2, 3, 4, 4, 5]\nunique_items = set(raw_data)\nallowed_ids = {3, 4, 5, 6, 7}\n\ncommon = unique_items & allowed_ids\nunion = unique_items | allowed_ids\n\nprint(f\"De-duplicated: {unique_items}\")\nprint(f\"Intersection: {common}\")\nprint(f\"Union: {union}\")\n",
    "order": 25
  },
  "py-set-operations": {
    "id": "py-set-operations",
    "order": 26,
    "title": "Set Algebra: Union, Intersection & Difference",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "10 min",
    "icon": "⭕",
    "concept": {
      "summary": "Perform mathematical set operations (union |, intersection &, difference -, symmetric difference ^) and fast O(1) deduplication.",
      "whatIsIt": "Python sets are unordered hash tables storing unique elements, making membership checks (`in`) and Venn operations instantaneous.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Deduplication",
          "description": "set(my_list) strips duplicate elements automatically."
        },
        {
          "step": 2,
          "title": "Union & Intersection",
          "description": "A | B combines both; A & B keeps shared items."
        },
        {
          "step": 3,
          "title": "Difference & XOR",
          "description": "A - B keeps items only in A; A ^ B keeps items in either A or B but not both."
        }
      ],
      "keyTerms": [
        {
          "term": "Symmetric Difference (^)",
          "definition": "Elements present in exactly one of the two sets."
        },
        {
          "term": "Empty Set Caution",
          "definition": "{} creates an empty dict; use set() for an empty set."
        }
      ],
      "realWorldExample": "Finding mutual friends between two users on social networks (friends_A & friends_B).",
      "timeComplexity": "O(len(A) + len(B))",
      "spaceComplexity": "O(N)",
      "whenToUse": "Removing duplicates, finding overlaps/differences, and O(1) lookup checks.",
      "commonMistakes": [
        "Writing s = {} expecting an empty set (it creates a dictionary!)",
        "Trying to index a set like s[0] (sets are unordered)"
      ],
      "diagramType": "py-set-operations"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How do you create an empty set in Python?",
        "options": [
          "{}",
          "set()",
          "[]",
          "empty_set()"
        ],
        "correct": 1,
        "explanation": "{} creates an empty dictionary; set() creates an empty set."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What is {1, 2, 3} ^ {2, 3, 4}?",
        "options": [
          "{2, 3}",
          "{1, 4}",
          "{1, 2, 3, 4}",
          "{1}"
        ],
        "correct": 1,
        "explanation": "Symmetric difference (^) excludes elements present in both sets."
      }
    ],
    "logicHints": {
      "approach": "Deduplicate a list with set() and print |, &, -, ^ results between two course rosters.",
      "keySteps": [
        "Step 1: Define python_students and java_students sets",
        "Step 2: Print union (|), intersection (&), difference (-), symmetric (^)"
      ],
      "pseudocode": "all = A | B; both = A & B; onlyA = A - B; either = A ^ B"
    },
    "referenceSolution": "# Set Operations & Deduplication\npython_club = {\"Aarav\", \"Diya\", \"Kiran\", \"Meera\"}\njava_club   = {\"Kiran\", \"Meera\", \"Rohan\", \"Vikram\"}\n\nprint(\"All students (Union):\", sorted(python_club | java_club))\nprint(\"Both clubs (Intersection):\", sorted(python_club & java_club))\nprint(\"Only Python (Difference):\", sorted(python_club - java_club))\nprint(\"Exactly one club (Sym Diff):\", sorted(python_club ^ java_club))\n\nraw_ids = [101, 102, 101, 103, 102, 104]\nprint(\"Deduplicated IDs:\", sorted(set(raw_ids)))\n"
  },
  "py-dict-frequency": {
    "id": "py-dict-frequency",
    "order": 27,
    "title": "Dictionary Word & Character Frequency",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "📊",
    "concept": {
      "summary": "Count word or character frequencies in O(N) time using dict.get() and sort results by frequency.",
      "whatIsIt": "Frequency histograms using dictionaries are among the most practical Unit II/III problems in university and placement coding exams.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Tokenize Text",
          "description": "Normalize text with .lower().split() to extract words."
        },
        {
          "step": 2,
          "title": "Increment Safely",
          "description": "counts[w] = counts.get(w, 0) + 1 avoids KeyError cleanly."
        },
        {
          "step": 3,
          "title": "Sort by Value",
          "description": "sorted(counts.items(), key=lambda x: x[1], reverse=True) ranks top terms."
        }
      ],
      "keyTerms": [
        {
          "term": "dict.get(k, default)",
          "definition": "Returns existing value for k or default without throwing KeyError."
        },
        {
          "term": ".items()",
          "definition": "Returns iterable view of (key, value) pairs."
        }
      ],
      "realWorldExample": "Search engines count keyword frequency across web pages using inverted dictionaries.",
      "timeComplexity": "O(N log K)",
      "spaceComplexity": "O(K) unique words",
      "whenToUse": "Text analytics, vote counting, duplicate finding, and caching.",
      "commonMistakes": [
        "Writing counts[w] += 1 before checking if w is in counts (raises KeyError)",
        "Forgetting reverse=True when ranking highest frequency first"
      ],
      "diagramType": "py-dict-frequency"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What does `d.get(\"x\", 0)` return if `\"x\"` is NOT in dictionary `d`?",
        "options": [
          "None",
          "KeyError",
          "0",
          "False"
        ],
        "correct": 2,
        "explanation": "The second argument to .get() specifies the default fallback value (0)."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "How do you sort `counts.items()` descending by count value?",
        "options": [
          "sorted(counts)",
          "sorted(counts.items(), key=lambda x: x[1], reverse=True)",
          "counts.sort()",
          "reversed(counts)"
        ],
        "correct": 1,
        "explanation": "x[1] extracts the count value from each (word, count) tuple."
      }
    ],
    "logicHints": {
      "approach": "Split sentence into lowercased words, count with counts.get(word, 0) + 1, then sort items.",
      "keySteps": [
        "Step 1: words = text.lower().split()",
        "Step 2: Loop word in words updating freq[word] = freq.get(word, 0) + 1",
        "Step 3: Sort by frequency descending"
      ],
      "pseudocode": "FOR w IN split(text): freq[w] = freq.get(w, 0) + 1"
    },
    "referenceSolution": "# Dictionary Word Frequency Counter\ntext = \"Python is fast and Python is clean and code is fun\"\nfreq = {}\nfor word in text.lower().split():\n    freq[word] = freq.get(word, 0) + 1\n\nranked = sorted(freq.items(), key=lambda kv: (-kv[1], kv[0]))\nprint(\"Word frequencies:\")\nfor word, count in ranked:\n    print(f\"  {word}: {count}\")\n"
  },
  "py-lambda-map-filter": {
    "id": "py-lambda-map-filter",
    "order": 28,
    "title": "Lambda, map(), filter(), reduce() & zip()",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "12 min",
    "icon": "⚡",
    "concept": {
      "summary": "Process sequences functionally using anonymous lambda functions with map(), filter(), functools.reduce(), and zip().",
      "whatIsIt": "Essential functional programming tools in Python for transforming, filtering, pairing, and aggregating iterables.",
      "howItWorks": [
        {
          "step": 1,
          "title": "lambda",
          "description": "lambda x: x * x defines a concise single-expression anonymous function."
        },
        {
          "step": 2,
          "title": "map & filter",
          "description": "map() transforms each item; filter() keeps items returning True."
        },
        {
          "step": 3,
          "title": "reduce & zip",
          "description": "functools.reduce folds pairs down to one summary value; zip pairs parallel lists."
        }
      ],
      "keyTerms": [
        {
          "term": "Lazy Iterator",
          "definition": "map(), filter(), and zip() yield results on demand; wrap with list() to materialize."
        },
        {
          "term": "functools.reduce",
          "definition": "Repeatedly applies a two-argument function cumulatively across a sequence."
        }
      ],
      "realWorldExample": "Data pipelines filter invalid records, map normalizations, and reduce totals without mutating source lists.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N) when converted to list",
      "whenToUse": "Sorting with custom keys, pipeline transforms, and pairing parallel sequences.",
      "commonMistakes": [
        "Printing map(...) directly instead of list(map(...)) and seeing <map object at 0x...>",
        "Trying to put multiple statements or assignments inside a lambda"
      ],
      "diagramType": "py-lambda-map-filter"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Where does `reduce()` live in Python 3?",
        "options": [
          "Built-in globals",
          "functools module",
          "math module",
          "itertools only"
        ],
        "correct": 1,
        "explanation": "In Python 3, reduce must be imported from functools: from functools import reduce."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What does `list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))` return?",
        "options": [
          "[1, 3]",
          "[2, 4]",
          "[False, True, False, True]",
          "4"
        ],
        "correct": 1,
        "explanation": "filter keeps elements where the predicate returns True."
      }
    ],
    "logicHints": {
      "approach": "Combine lambda with map, filter, reduce, and zip on a sample scores list.",
      "keySteps": [
        "Step 1: Import reduce from functools",
        "Step 2: Use filter() for passing marks and map() to scale scores",
        "Step 3: Use reduce() for total sum and zip() to pair names with marks"
      ],
      "pseudocode": "passed = filter(x>=40); total = reduce(a+b, passed)"
    },
    "referenceSolution": "# Functional Python: lambda, map, filter, reduce, zip\nfrom functools import reduce\n\nnames = [\"Ravi\", \"Sneha\", \"Vikram\", \"Pooja\"]\nmarks = [35, 82, 91, 64]\n\npaired = list(zip(names, marks))\nprint(\"All students:\", paired)\n\npassed = list(filter(lambda item: item[1] >= 40, paired))\nprint(\"Passed:\", passed)\n\ngrace = list(map(lambda m: m + 5, marks))\nprint(\"After +5 bonus:\", grace)\n\ntotal_passed_marks = reduce(lambda acc, item: acc + item[1], passed, 0)\nprint(\"Sum of passed marks:\", total_passed_marks)\n"
  },
  "py-generators-decorators": {
    "id": "py-generators-decorators",
    "order": 29,
    "title": "Iterators, Generators (yield) & Decorators",
    "category": "Functions & Collections",
    "level": "intermediate",
    "levelNum": 3,
    "estimatedTime": "15 min",
    "icon": "🔌",
    "concept": {
      "summary": "Generate memory-efficient infinite or large streams with `yield` and wrap functions transparently using `@decorator` syntax.",
      "whatIsIt": "Advanced Python iteration & composition: generators pause execution and resume state across `next()` calls, while decorators add behavior around functions without modifying them.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Generator (yield)",
          "description": "Each yield produces a value and suspends stack locals until next() resumes."
        },
        {
          "step": 2,
          "title": "Higher-Order Wrapper",
          "description": "A decorator accepts func, defines inner(*args, **kwargs), and returns inner."
        },
        {
          "step": 3,
          "title": "@ Syntax",
          "description": "@my_decorator above def foo(): is syntactic sugar for foo = my_decorator(foo)."
        }
      ],
      "keyTerms": [
        {
          "term": "yield",
          "definition": "Turns a function into a lazy generator iterator preserving state between yields."
        },
        {
          "term": "Decorator",
          "definition": "Callable that takes a function and returns an enhanced replacement function."
        }
      ],
      "realWorldExample": "Web servers use decorators like @login_required for auth checks, and generators stream huge CSV files line by line in O(1) RAM.",
      "timeComplexity": "O(1) memory per yielded item",
      "spaceComplexity": "O(1)",
      "whenToUse": "Streaming large data, Fibonacci/ID streams, auth/logging/timing wrappers.",
      "commonMistakes": [
        "Forgetting `return wrapper` in the decorator factory",
        "Trying to iterate a consumed generator twice without recreating it"
      ],
      "diagramType": "py-generators-decorators"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "How does `yield` differ from `return` inside a function?",
        "options": [
          "yield terminates the program",
          "yield pauses the function, returns a value, and remembers local state for next()",
          "yield only returns integers",
          "return creates a generator"
        ],
        "correct": 1,
        "explanation": "Generators suspend execution at yield and resume right after it on the next step."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What happens if a decorator forgets `*args, **kwargs` in its wrapper?",
        "options": [
          "It works for all functions anyway",
          "Decorated functions that take arguments raise TypeError",
          "Python inserts them automatically",
          "yield stops working"
        ],
        "correct": 1,
        "explanation": "Using (*args, **kwargs) lets the decorator wrap functions of any signature."
      }
    ],
    "logicHints": {
      "approach": "Write a simple logging decorator with *args/**kwargs and a Fibonacci generator using yield.",
      "keySteps": [
        "Step 1: Define def log_call(fn) returning wrapper(*args, **kwargs)",
        "Step 2: Apply @log_call above fib_gen(limit)",
        "Step 3: Yield Fibonacci values cleanly"
      ],
      "pseudocode": "DECORATOR log(fn): wrapper(*a, **kw) prints call then fn(*a, **kw)"
    },
    "referenceSolution": "# Generators (yield) & Decorators\ndef announce(fn):\n    def wrapper(*args, **kwargs):\n        print(f\"[LOG] Calling {fn.__name__}{args}\")\n        return fn(*args, **kwargs)\n    return wrapper\n\n@announce\ndef fib_stream(limit):\n    a, b = 0, 1\n    for _ in range(limit):\n        yield a\n        a, b = b, a + b\n\nprint(\"Generated sequence:\", list(fib_stream(8)))\n"
  },
  "py-string-algorithms": {
    "id": "py-string-algorithms",
    "title": "String Algorithms & Palindromes",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🔤",
    "concept": {
      "summary": "Process characters, reverse strings with [::-1], and check for palindromes and anagrams.",
      "whatIsIt": "Strings in Python are immutable sequences of Unicode characters. Slicing with step -1 (`s[::-1]`) reverses strings in O(N) time with minimal code.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Clean & Normalize",
          "description": "clean = s.lower().replace(' ', '') removes case differences and spaces."
        },
        {
          "step": 2,
          "title": "Reverse Slice",
          "description": "clean[::-1] creates a reversed copy of the string."
        },
        {
          "step": 3,
          "title": "Comparison",
          "description": "clean == clean[::-1] evaluates True for palindromes."
        }
      ],
      "keyTerms": [
        {
          "term": "Palindrome",
          "definition": "A word or phrase that reads the same forwards and backwards (e.g. 'racecar')."
        },
        {
          "term": "Slice Step [::-1]",
          "definition": "Slicing with step -1 reverses the sequence."
        },
        {
          "term": "str.join()",
          "definition": "Concatenates a list of strings using a delimiter."
        }
      ],
      "realWorldExample": "DNA sequence analysis: checking if a genetic sequence contains symmetrical palindromic restriction sites.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)",
      "whenToUse": "Text search, data sanitization, cryptography, and string validation.",
      "commonMistakes": [
        "Forgetting to normalize case: 'Racecar' != 'racecaR' unless both are .lower()",
        "Strings are immutable: s[0] = 'a' throws TypeError; use slicing or join to rebuild"
      ],
      "diagramType": "py-collections"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How do you reverse a string 'hello' in Python using slicing?",
        "options": [
          "'hello'.reverse()",
          "'hello'[::-1]",
          "'hello'[-1::]",
          "reverse('hello')"
        ],
        "correct": 1,
        "explanation": "[::-1] steps backwards through the entire string."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Can you change a character in a Python string in place (s[0] = 'X')?",
        "options": [
          "Yes, anytime",
          "No, strings are immutable",
          "Only in Python 3.12+",
          "Only if declared as var"
        ],
        "correct": 1,
        "explanation": "Strings are immutable; you must create a new string."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What does 'racecar' == 'racecar'[::-1] return?",
        "options": [
          "True",
          "False",
          "None",
          "SyntaxError"
        ],
        "correct": 0,
        "explanation": "'racecar' is identical forwards and backwards (True)."
      },
      {
        "id": 4,
        "difficulty": "easy",
        "question": "What does '-'.join(['a', 'b', 'c']) return?",
        "options": [
          "'abc'",
          "'a-b-c'",
          "'a,b,c'",
          "['-a-', '-b-', '-c-']"
        ],
        "correct": 1,
        "explanation": "join concatenates elements with '-' between them: 'a-b-c'."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "How do you check if two words are anagrams in Python?",
        "options": [
          "word1 == word2",
          "sorted(word1) == sorted(word2)",
          "word1.anagram(word2)",
          "hash(word1) == hash(word2)"
        ],
        "correct": 1,
        "explanation": "If sorted lists of letters match, the words are anagrams."
      }
    ],
    "logicHints": {
      "approach": "Normalize string to lowercase and check if it equals its reverse.",
      "keySteps": [
        "Step 1: clean = text.lower().replace(' ', '')",
        "Step 2: is_pal = clean == clean[::-1]",
        "Step 3: Print result"
      ],
      "pseudocode": "clean = LOWERCASE(text)\nIF clean == REVERSE(clean) THEN\n  PRINT 'Palindrome'\nELSE PRINT 'Not Palindrome'"
    },
    "referenceSolution": "# Palindrome Checker in Python\ndef is_palindrome(text):\n    clean = \"\".join(ch.lower() for ch in text if ch.isalnum())\n    return clean == clean[::-1]\n\ntest_words = [\"racecar\", \"A man a plan a canal Panama\", \"hello\"]\nfor word in test_words:\n    status = \"is a palindrome\" if is_palindrome(word) else \"is NOT a palindrome\"\n    print(f\"'{word}' -> {status}\")\n",
    "order": 30
  },
  "py-string-vowel-anagram": {
    "id": "py-string-vowel-anagram",
    "order": 31,
    "title": "Vowels Count, Word Reversal & Anagram Checker",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "12 min",
    "icon": "🔤",
    "concept": {
      "summary": "Analyze string characters (vowels, consonants, digits), reverse word order cleanly, and test anagrams in O(N) time.",
      "whatIsIt": "Two strings are anagrams if they contain identical character frequencies ignoring case/spaces (e.g., \"Listen\" and \"Silent\").",
      "howItWorks": [
        {
          "step": 1,
          "title": "Character Classification",
          "description": "Check ch.lower() in \"aeiou\", ch.isalpha(), ch.isdigit()."
        },
        {
          "step": 2,
          "title": "Word Reversal",
          "description": "\" \".join(sentence.split()[::-1]) reverses words cleanly."
        },
        {
          "step": 3,
          "title": "Anagram Test",
          "description": "Compare character counts (or sorted normalized characters)."
        }
      ],
      "keyTerms": [
        {
          "term": "Anagram",
          "definition": "Rearranging all letters of one word/phrase to form another."
        },
        {
          "term": ".isalpha() / .isdigit()",
          "definition": "Built-in string methods identifying alphabetic letters and digits."
        }
      ],
      "realWorldExample": "Word games, spell-checkers, and text normalization tools use character classification and frequency matching.",
      "timeComplexity": "O(N log N) sorted / O(N) dict",
      "spaceComplexity": "O(N)",
      "whenToUse": "Text parsing, cipher checks, and string lab assignments.",
      "commonMistakes": [
        "Forgetting .lower() or whitespace removal in anagram checks (\"Dormitory\" vs \"Dirty room\")",
        "Counting spaces as consonants when only checking `not in vowels` without `.isalpha()`"
      ],
      "diagramType": "py-string-vowel-anagram"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why must you check `ch.isalpha()` before classifying a non-vowel as a consonant?",
        "options": [
          "Python crashes without it",
          "Otherwise spaces, digits, and punctuation get counted as consonants",
          "Vowels are not alpha",
          "To convert uppercase to int"
        ],
        "correct": 1,
        "explanation": "Characters like \" \", \"!\", and \"5\" are not vowels AND not consonants."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What does `\" \".join(\"hello world python\".split()[::-1])` produce?",
        "options": [
          "\"nohtyp dlrow olleh\"",
          "\"python world hello\"",
          "\"hello world\"",
          "Error"
        ],
        "correct": 1,
        "explanation": ".split() breaks into words, [::-1] reverses the word list, and \" \".join rejoins them."
      }
    ],
    "logicHints": {
      "approach": "Use .lower(), .isalpha(), .isdigit() to count characters and compare sorted filtered letters for anagrams.",
      "keySteps": [
        "Step 1: Iterate each char checking vowels, isalpha, isdigit",
        "Step 2: Reverse words using .split()[::-1]",
        "Step 3: Normalize strings and compare frequency dicts for anagrams"
      ],
      "pseudocode": "norm(s) = sorted(c for c in s.lower() if c.isalnum())"
    },
    "referenceSolution": "# Vowels/Consonants/Digits, Word Reversal & Anagram Check\ndef analyze_text(s):\n    vowels = set(\"aeiou\")\n    v = c = d = 0\n    for ch in s.lower():\n        if ch in vowels:\n            v += 1\n        elif ch.isalpha():\n            c += 1\n        elif ch.isdigit():\n            d += 1\n    return v, c, d\n\nsample = \"Smart Compiler 2026!\"\nv, c, d = analyze_text(sample)\nprint(f\"'{sample}' -> vowels={v}, consonants={c}, digits={d}\")\nprint(\"Reversed words:\", \" \".join(sample.split()[::-1]))\n\ndef are_anagrams(a, b):\n    clean = lambda s: sorted(ch for ch in s.lower() if ch.isalnum())\n    return clean(a) == clean(b)\n\nprint(\"Anagram('Listen', 'Silent'):\", are_anagrams(\"Listen\", \"Silent\"))\nprint(\"Anagram('Hello', 'World'):\", are_anagrams(\"Hello\", \"World\"))\n"
  },
  "py-searching": {
    "id": "py-searching",
    "title": "Linear & Binary Search",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🔍",
    "concept": {
      "summary": "Locate elements sequentially with Linear Search O(N) or divide-and-conquer with Binary Search O(log N).",
      "whatIsIt": "Binary Search finds the position of a target value within a SORTED list by repeatedly dividing the search interval in half, outperforming linear search on large datasets.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Pointers",
          "description": "Set low = 0 and high = len(arr) - 1."
        },
        {
          "step": 2,
          "title": "Midpoint",
          "description": "mid = (low + high) // 2. If arr[mid] == target, return mid."
        },
        {
          "step": 3,
          "title": "Halve Search Space",
          "description": "If arr[mid] < target, set low = mid + 1; otherwise set high = mid - 1."
        }
      ],
      "keyTerms": [
        {
          "term": "Linear Search",
          "definition": "Checks every element one by one from start to finish (O(N))."
        },
        {
          "term": "Binary Search",
          "definition": "Efficiently searches a SORTED collection by halving search space (O(log N))."
        },
        {
          "term": "Sorted Precondition",
          "definition": "Binary search ONLY works if data is already sorted."
        }
      ],
      "realWorldExample": "Opening a physical dictionary: you don't read from page 1; you open the middle, see if your word is earlier or later, and discard half the book.",
      "timeComplexity": "Linear: O(N), Binary: O(log N)",
      "spaceComplexity": "O(1) iterative",
      "whenToUse": "Use Linear search on small/unsorted data; use Binary search on sorted lists.",
      "commonMistakes": [
        "Applying binary search to an unsorted list without sorting first",
        "Integer overflow or infinite loop if pointers are updated incorrectly (use mid + 1 and mid - 1)"
      ],
      "diagramType": "py-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the prerequisite for Binary Search to work correctly?",
        "options": [
          "List must contain only integers",
          "List must be sorted",
          "List must have even length",
          "List must be a set"
        ],
        "correct": 1,
        "explanation": "Binary search requires sorted data to decide which half to discard."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What is the time complexity of Binary Search on a list of size N?",
        "options": [
          "O(N)",
          "O(N^2)",
          "O(log N)",
          "O(1)"
        ],
        "correct": 2,
        "explanation": "Each step cuts the search space in half, giving O(log N) logarithmic time."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "At most how many comparisons does Binary Search take for 1,000 items?",
        "options": [
          "1,000",
          "500",
          "About 10 (log2 1000 ≈ 10)",
          "100"
        ],
        "correct": 2,
        "explanation": "2^10 = 1024, so at most 10 comparisons are needed."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "What value should a search function return if the target is NOT found?",
        "options": [
          "None or -1",
          "0",
          "True",
          "Raise ZeroDivisionError"
        ],
        "correct": 0,
        "explanation": "By convention, index -1 or None signals element not found."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "Which Python module provides built-in binary search functions?",
        "options": [
          "math",
          "bisect",
          "search",
          "collections"
        ],
        "correct": 1,
        "explanation": "The 'bisect' module provides binary search algorithms (bisect_left, insort)."
      }
    ],
    "logicHints": {
      "approach": "Implement iterative binary search on a sorted list.",
      "keySteps": [
        "Step 1: low = 0, high = len(arr) - 1",
        "Step 2: while low <= high: mid = (low + high) // 2",
        "Step 3: Adjust low or high based on comparison",
        "Step 4: Return index or -1"
      ],
      "pseudocode": "WHILE low <= high:\n  mid = (low + high) // 2\n  IF arr[mid] == target: RETURN mid\n  ELIF arr[mid] < target: low = mid + 1\n  ELSE: high = mid - 1\nRETURN -1"
    },
    "referenceSolution": "# Binary Search in Python\ndef binary_search(arr, target):\n    low = 0\n    high = len(arr) - 1\n\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\nsorted_nums = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\ntarget = 23\n\nidx = binary_search(sorted_nums, target)\nprint(f\"List: {sorted_nums}\")\nprint(f\"Target {target} found at index: {idx}\")\n",
    "order": 32
  },
  "py-sorting": {
    "id": "py-sorting",
    "title": "Sorting Algorithms (Bubble & Selection)",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "📊",
    "concept": {
      "summary": "Understand the fundamentals of ordering elements by comparing and swapping.",
      "whatIsIt": "Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The largest elements 'bubble' to the top.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Outer Pass",
          "description": "for i in range(n - 1) makes n passes over the list."
        },
        {
          "step": 2,
          "title": "Adjacent Comparison",
          "description": "if arr[j] > arr[j + 1]: swap arr[j] and arr[j + 1]."
        },
        {
          "step": 3,
          "title": "Python Swap",
          "description": "Use Python's tuple unpacking: arr[j], arr[j+1] = arr[j+1], arr[j]."
        }
      ],
      "keyTerms": [
        {
          "term": "Bubble Sort",
          "definition": "A comparison sort that swaps adjacent out-of-order elements (O(N^2))."
        },
        {
          "term": "Tuple Swap",
          "definition": "a, b = b, a swaps two variables in Python without needing a temporary variable."
        },
        {
          "term": "sorted() & .sort()",
          "definition": "Python's built-in Timsort algorithm running in O(N log N) time."
        }
      ],
      "realWorldExample": "Sorting playing cards in your hand by sliding higher cards past lower ones until all are in order.",
      "timeComplexity": "Bubble: O(N^2), Python built-in Timsort: O(N log N)",
      "spaceComplexity": "O(1) in-place",
      "whenToUse": "Great for learning algorithm mechanics and understanding comparisons/swaps.",
      "commonMistakes": [
        "Confusing sorted(lst) (returns a new list) with lst.sort() (sorts in place and returns None)"
      ],
      "diagramType": "py-loops"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How do you swap two variables a and b in Python without a third variable?",
        "options": [
          "swap(a, b)",
          "a, b = b, a",
          "a.swap(b)",
          "a = b; b = a"
        ],
        "correct": 1,
        "explanation": "Python tuple assignment 'a, b = b, a' swaps values in one atomic step."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What is the worst-case time complexity of Bubble Sort?",
        "options": [
          "O(N)",
          "O(N log N)",
          "O(N^2)",
          "O(1)"
        ],
        "correct": 2,
        "explanation": "Bubble sort makes N passes with up to N comparisons, giving O(N^2)."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "What does my_list.sort() return in Python?",
        "options": [
          "The sorted list",
          "None (sorts in place)",
          "The length of the list",
          "A boolean"
        ],
        "correct": 1,
        "explanation": "list.sort() modifies the list in place and returns None."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "What sorting algorithm is built into Python's sorted()?",
        "options": [
          "QuickSort",
          "HeapSort",
          "Timsort (hybrid Merge/Insertion sort)",
          "BubbleSort"
        ],
        "correct": 2,
        "explanation": "Python uses Timsort, created by Tim Peters, which is adaptive and stable O(N log N)."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "How do you sort a list in descending order?",
        "options": [
          "lst.sort(descending=True)",
          "lst.sort(reverse=True)",
          "reverse(lst.sort())",
          "lst.sort(-1)"
        ],
        "correct": 1,
        "explanation": "Pass reverse=True: lst.sort(reverse=True) or sorted(lst, reverse=True)."
      }
    ],
    "logicHints": {
      "approach": "Implement bubble sort using nested loops and tuple swapping.",
      "keySteps": [
        "Step 1: n = len(arr)",
        "Step 2: for i in range(n): for j in range(0, n - i - 1):",
        "Step 3: if arr[j] > arr[j+1]: swap",
        "Step 4: Return sorted array"
      ],
      "pseudocode": "FOR i FROM 0 TO n-1:\n  FOR j FROM 0 TO n-i-2:\n    IF arr[j] > arr[j+1]: SWAP(arr[j], arr[j+1])"
    },
    "referenceSolution": "# Bubble Sort in Python\ndef bubble_sort(arr):\n    a = arr.copy()\n    n = len(a)\n    for i in range(n):\n        swapped = False\n        for j in range(0, n - i - 1):\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n                swapped = True\n        if not swapped:\n            break\n    return a\n\nraw = [64, 34, 25, 12, 22, 11, 90]\nsorted_arr = bubble_sort(raw)\nprint(\"Original:\", raw)\nprint(\"Sorted:  \", sorted_arr)\n",
    "order": 33
  },
  "py-insertion-merge-sort": {
    "id": "py-insertion-merge-sort",
    "order": 34,
    "title": "Insertion Sort & Merge Sort",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🔀",
    "concept": {
      "summary": "Implement O(N^2) in-place Insertion Sort (best for nearly sorted arrays) and O(N log N) divide-and-conquer Merge Sort.",
      "whatIsIt": "Insertion Sort shifts elements right to insert each key into its sorted prefix; Merge Sort splits arrays recursively and merges sorted halves.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Insertion Sort",
          "description": "Pick arr[i] as key and shift larger elements right while j >= 0 and arr[j] > key."
        },
        {
          "step": 2,
          "title": "Divide Step",
          "description": "Split arr at mid = len(arr) // 2 recursively until length <= 1."
        },
        {
          "step": 3,
          "title": "Two-Pointer Merge",
          "description": "Compare front elements of left and right halves to merge in sorted order."
        }
      ],
      "keyTerms": [
        {
          "term": "Stable Sort",
          "definition": "Preserves original relative order of equal keys (both Insertion and Merge Sort are stable)."
        },
        {
          "term": "Divide & Conquer",
          "definition": "Break problem into halves, solve recursively, and merge results."
        }
      ],
      "realWorldExample": "Python's built-in Timsort literally combines Merge Sort and Insertion Sort under the hood!",
      "timeComplexity": "O(N^2) Insertion / O(N log N) Merge",
      "spaceComplexity": "O(1) Insertion / O(N) Merge",
      "whenToUse": "Insertion Sort for small/nearly-sorted lists; Merge Sort for guaranteed O(N log N) worst case.",
      "commonMistakes": [
        "Forgetting to append leftover elements after one half finishes during merge()",
        "Omitting base case len(arr) <= 1 causing infinite recursion"
      ],
      "diagramType": "py-insertion-merge-sort"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "Python's built-in Timsort combines which two classic sorting algorithms?",
        "options": [
          "Quick & Heap",
          "Merge & Insertion",
          "Bubble & Selection",
          "Radix & Counting"
        ],
        "correct": 1,
        "explanation": "Timsort uses Insertion Sort on small runs and merges them with Merge Sort."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What is the worst-case time complexity of Merge Sort?",
        "options": [
          "O(N)",
          "O(N log N)",
          "O(N^2)",
          "O(log N)"
        ],
        "correct": 1,
        "explanation": "Merge Sort always divides log N times and merges N elements per level -> O(N log N)."
      }
    ],
    "logicHints": {
      "approach": "Implement insertion_sort in-place and recursive merge_sort returning merged slices.",
      "keySteps": [
        "Step 1: Insertion loop i from 1..n-1 shifting j while arr[j] > key",
        "Step 2: Merge sort base case len(arr) <= 1",
        "Step 3: Two-pointer merge(left, right) plus extend remaining tails"
      ],
      "pseudocode": "merge_sort(arr): split mid; merge(merge_sort(left), merge_sort(right))"
    },
    "referenceSolution": "# Insertion Sort & Merge Sort\ndef insertion_sort(arr):\n    a = arr[:]\n    for i in range(1, len(a)):\n        key = a[i]\n        j = i - 1\n        while j >= 0 and a[j] > key:\n            a[j + 1] = a[j]\n            j -= 1\n        a[j + 1] = key\n    return a\n\ndef merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    merged, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i]); i += 1\n        else:\n            merged.append(right[j]); j += 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged\n\ndata = [38, 27, 43, 3, 9, 82, 10]\nprint(\"Original:      \", data)\nprint(\"Insertion Sort:\", insertion_sort(data))\nprint(\"Merge Sort:    \", merge_sort(data))\n"
  },
  "py-recursion-basics": {
    "id": "py-recursion-basics",
    "title": "Recursion & Call Stack",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🪞",
    "concept": {
      "summary": "Solve problems by dividing them into smaller subproblems through self-calling functions.",
      "whatIsIt": "A recursive function calls itself to solve smaller instances of the same problem until it reaches a terminating condition called the Base Case.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Base Case",
          "description": "if n <= 1: return 1 stops the recursion and prevents stack overflow."
        },
        {
          "step": 2,
          "title": "Recursive Step",
          "description": "return n * factorial(n - 1) breaks the problem down."
        },
        {
          "step": 3,
          "title": "Stack Unwinding",
          "description": "Once the base case is hit, stack frames return values back up the chain."
        }
      ],
      "keyTerms": [
        {
          "term": "Base Case",
          "definition": "The condition under which a recursive function returns without making further recursive calls."
        },
        {
          "term": "Call Stack",
          "definition": "Memory structure storing active function frames; recursion pushes a new frame for every call."
        },
        {
          "term": "RecursionError",
          "definition": "Raised when Python exceeds its maximum recursion depth (default 1000)."
        }
      ],
      "realWorldExample": "Russian Matryoshka nesting dolls: you open a doll to find a smaller doll, until you reach the smallest solid doll (base case).",
      "timeComplexity": "Factorial: O(N), Fibonacci: O(2^N)",
      "spaceComplexity": "O(N) stack frames",
      "whenToUse": "Tree traversal, divide-and-conquer algorithms, and mathematical recurrence relations.",
      "commonMistakes": [
        "Omitting the base case, leading to RecursionError: maximum recursion depth exceeded",
        "Modifying state without passing updated arguments into the recursive call"
      ],
      "diagramType": "py-recursion-basics"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What must EVERY recursive function have to avoid infinite execution?",
        "options": [
          "A while loop",
          "A base case",
          "A global variable",
          "A lambda function"
        ],
        "correct": 1,
        "explanation": "Without a base case, the function calls itself indefinitely."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What exception is raised when Python exceeds its recursion limit?",
        "options": [
          "StackOverflowError",
          "RecursionError",
          "MemoryError",
          "DepthExceededException"
        ],
        "correct": 1,
        "explanation": "Python raises RecursionError: maximum recursion depth exceeded."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What is the base case for calculating n! (factorial)?",
        "options": [
          "n == 10",
          "n <= 1 (returns 1)",
          "n == 0 (returns 0)",
          "n < 0"
        ],
        "correct": 1,
        "explanation": "0! and 1! both equal 1, making n <= 1 the base case."
      },
      {
        "id": 4,
        "difficulty": "easy",
        "question": "Where are active recursive function calls stored in memory?",
        "options": [
          "Heap",
          "Call Stack",
          "Hard Drive",
          "Cache Register"
        ],
        "correct": 1,
        "explanation": "Each function call pushes an execution frame onto the Call Stack."
      },
      {
        "id": 5,
        "difficulty": "medium",
        "question": "How do you calculate Fibonacci recursively?",
        "options": [
          "fib(n-1) * fib(n-2)",
          "fib(n-1) + fib(n-2)",
          "fib(n) / 2",
          "fib(n-1) - 1"
        ],
        "correct": 1,
        "explanation": "Fibonacci numbers are defined by F(n) = F(n-1) + F(n-2)."
      }
    ],
    "logicHints": {
      "approach": "Implement recursive Fibonacci with base cases n == 0 -> 0, n == 1 -> 1.",
      "keySteps": [
        "Step 1: if n <= 0: return 0",
        "Step 2: if n == 1: return 1",
        "Step 3: return fib(n - 1) + fib(n - 2)"
      ],
      "pseudocode": "DEF fib(n):\n  IF n <= 0: RETURN 0\n  IF n == 1: RETURN 1\n  RETURN fib(n-1) + fib(n-2)"
    },
    "referenceSolution": "# Recursive Fibonacci in Python\ndef fibonacci(n):\n    if n <= 0:\n        return 0\n    elif n == 1:\n        return 1\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nterms = 8\nprint(f\"First {terms} Fibonacci numbers:\")\nfor i in range(terms):\n    print(fibonacci(i), end=\" \")\nprint()\n",
    "order": 35
  },
  "py-recursion-gcd-hanoi": {
    "id": "py-recursion-gcd-hanoi",
    "order": 36,
    "title": "Recursive Factorial, GCD & Towers of Hanoi",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "15 min",
    "icon": "🗼",
    "concept": {
      "summary": "Solve classic recursion problems cleanly: factorial, Euclidean GCD, and the 3-peg Towers of Hanoi puzzle.",
      "whatIsIt": "Towers of Hanoi demonstrates multi-branch recursion: move n-1 disks from Source -> Aux, move disk n from Source -> Dest, then move n-1 disks from Aux -> Dest.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Base Case",
          "description": "When n == 1, move top disk directly from src to dst (and for fact(0) return 1)."
        },
        {
          "step": 2,
          "title": "Recursive Subproblem",
          "description": "Move top n - 1 disks onto auxiliary peg using dst as temporary buffer."
        },
        {
          "step": 3,
          "title": "Move & Finish",
          "description": "Move largest disk to dst, then transfer n - 1 disks from aux to dst."
        }
      ],
      "keyTerms": [
        {
          "term": "2^N - 1 Moves",
          "definition": "Minimum number of disk transfers required for N disks in Towers of Hanoi."
        },
        {
          "term": "Recursive GCD",
          "definition": "gcd(a, b) = a if b == 0 else gcd(b, a % b)."
        }
      ],
      "realWorldExample": "Models stack backup rotation schemes and divide-and-conquer tree recursion.",
      "timeComplexity": "O(2^N) Hanoi, O(N) Factorial",
      "spaceComplexity": "O(N) call stack",
      "whenToUse": "Tree/divide-and-conquer logic naturally expressed in self-similar substeps.",
      "commonMistakes": [
        "Swapping aux and dst parameters wrongly in the second hanoi() recursive call",
        "Omitting base case n == 0/1 causing RecursionError"
      ],
      "diagramType": "py-recursion-gcd-hanoi"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How many moves are required to solve Towers of Hanoi with 3 disks?",
        "options": [
          "3",
          "6",
          "7",
          "8"
        ],
        "correct": 2,
        "explanation": "2^3 - 1 = 7 moves."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which exception is raised in Python when recursion goes too deep without hitting a base case?",
        "options": [
          "StackOverflowError",
          "RecursionError",
          "MemoryError",
          "InfiniteLoopError"
        ],
        "correct": 1,
        "explanation": "Python raises RecursionError after exceeding sys.getrecursionlimit()."
      }
    ],
    "logicHints": {
      "approach": "Implement recursive fact(n), rec_gcd(a, b), and hanoi(n, src, aux, dst).",
      "keySteps": [
        "Step 1: Base case n == 1 prints move disk 1 src -> dst",
        "Step 2: hanoi(n-1, src, dst, aux); move disk n; hanoi(n-1, aux, src, dst)"
      ],
      "pseudocode": "HANOI(n, S, A, D): HANOI(n-1, S, D, A); MOVE(S->D); HANOI(n-1, A, S, D)"
    },
    "referenceSolution": "# Recursive Factorial, GCD & Towers of Hanoi\ndef fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\n\ndef rec_gcd(a, b):\n    return a if b == 0 else rec_gcd(b, a % b)\n\ndef hanoi(n, src, aux, dst, moves):\n    if n == 1:\n        moves.append(f\"Disk 1: {src} -> {dst}\")\n        return\n    hanoi(n - 1, src, dst, aux, moves)\n    moves.append(f\"Disk {n}: {src} -> {dst}\")\n    hanoi(n - 1, aux, src, dst, moves)\n\nprint(\"5! =\", fact(5), \"| GCD(54, 24) =\", rec_gcd(54, 24))\nsteps = []\nhanoi(3, 'A', 'B', 'C', steps)\nprint(f\"Towers of Hanoi (3 disks -> {len(steps)} moves):\")\nfor s in steps:\n    print(\" \", s)\n"
  },
  "py-stack-queue-linked-list": {
    "id": "py-stack-queue-linked-list",
    "order": 37,
    "title": "Stack, Queue & Singly Linked List with Classes",
    "category": "Algorithms & Recursion",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "18 min",
    "icon": "🔗",
    "concept": {
      "summary": "Implement a stack (LIFO), a queue (FIFO) and a singly linked list as Python classes, including insert, delete and display.",
      "whatIsIt": "A stack adds and removes at the top (list.append and list.pop). A queue adds at the rear and removes from the front; collections.deque.popleft() does this in O(1), while list.pop(0) is O(n). A singly linked list is a chain of Node objects, each holding data and a reference to the next node.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Stack",
          "description": "push uses append(); pop uses pop() on the last element; check for an empty stack first (underflow)."
        },
        {
          "step": 2,
          "title": "Queue",
          "description": "enqueue uses append(); dequeue uses deque.popleft() to remove the first element."
        },
        {
          "step": 3,
          "title": "Linked list insert",
          "description": "To insert after a node: new.next = cur.next first, then cur.next = new, so the rest of the list is not lost."
        }
      ],
      "keyTerms": [
        {
          "term": "Node",
          "definition": "An object with data and a next reference."
        },
        {
          "term": "head",
          "definition": "The first node of the linked list; None means the list is empty."
        },
        {
          "term": "deque",
          "definition": "A double-ended queue from collections with O(1) append and popleft."
        },
        {
          "term": "Underflow",
          "definition": "Trying to pop or dequeue from an empty structure."
        }
      ],
      "realWorldExample": "Browser back button (stack), a ticket-booking waiting line (queue), and a music playlist where songs are inserted between others (linked list).",
      "timeComplexity": "Stack/queue operations O(1); linked-list insert at end or search O(n)",
      "spaceComplexity": "O(n)",
      "whenToUse": "Stack for undo and bracket matching, queue for scheduling and BFS, linked list when you insert or delete in the middle often.",
      "commonMistakes": [
        "Using list.pop(0) for a queue, which is O(n) for large lists",
        "Setting cur.next = new before new.next = cur.next, which loses the rest of the list",
        "Forgetting the special case of deleting the head node",
        "Popping from an empty list without checking (IndexError)"
      ],
      "diagramType": "py-stack-queue-linked-list"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which Python call removes the FIRST item of a deque in O(1)?",
        "options": [
          "pop()",
          "popleft()",
          "remove(0)",
          "pop(-1)"
        ],
        "correct": 1,
        "explanation": "deque.popleft() removes from the front in constant time."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "To insert node n after node cur, which line must come first?",
        "options": [
          "cur.next = n",
          "n.next = cur.next",
          "cur = n",
          "n.next = None"
        ],
        "correct": 1,
        "explanation": "Link the new node to the rest first; otherwise the rest of the list is lost."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "Push 10, 20, 30 on a stack and pop twice. What is left on top?",
        "options": [
          "10",
          "20",
          "30",
          "Nothing"
        ],
        "correct": 0,
        "explanation": "30 and 20 are popped (LIFO), leaving 10."
      }
    ],
    "logicHints": {
      "approach": "Write three small classes; test each with a few operations and print the results.",
      "keySteps": [
        "Step 1: Stack with self.items = []; push/pop/peek with an empty check",
        "Step 2: Queue using collections.deque; enqueue/dequeue with popleft()",
        "Step 3: Node(data) with self.next = None",
        "Step 4: LinkedList.insert_end walks to the last node; insert_after sets new.next first",
        "Step 5: delete handles the head separately; display joins values with ' -> '"
      ],
      "pseudocode": "insert_after(target, data):\n    cur = head\n    WHILE cur AND cur.data != target: cur = cur.next\n    node.next = cur.next\n    cur.next = node"
    },
    "referenceSolution": "# Stack, Queue and Singly Linked List implemented with classes\nfrom collections import deque\n\nclass Stack:\n    def __init__(self):\n        self.items = []\n    def push(self, x):\n        self.items.append(x)          # add at the top\n    def pop(self):\n        if not self.items:\n            return \"Stack Underflow\"\n        return self.items.pop()       # remove from the top (LIFO)\n    def peek(self):\n        return self.items[-1] if self.items else None\n\nclass Queue:\n    def __init__(self):\n        self.items = deque()\n    def enqueue(self, x):\n        self.items.append(x)          # add at the rear\n    def dequeue(self):\n        if not self.items:\n            return \"Queue Underflow\"\n        return self.items.popleft()   # remove from the front (FIFO)\n\nclass Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n    def insert_end(self, data):\n        node = Node(data)\n        if self.head is None:\n            self.head = node\n            return\n        cur = self.head\n        while cur.next:\n            cur = cur.next\n        cur.next = node\n    def insert_after(self, target, data):\n        cur = self.head\n        while cur and cur.data != target:\n            cur = cur.next\n        if cur:\n            node = Node(data)\n            node.next = cur.next      # link to the rest FIRST, or later nodes are lost\n            cur.next = node\n    def delete(self, data):\n        if self.head and self.head.data == data:\n            self.head = self.head.next\n            return\n        cur = self.head\n        while cur and cur.next and cur.next.data != data:\n            cur = cur.next\n        if cur and cur.next:\n            cur.next = cur.next.next\n    def display(self):\n        parts, cur = [], self.head\n        while cur:\n            parts.append(str(cur.data))\n            cur = cur.next\n        return \" -> \".join(parts) + \" -> None\"\n\ns = Stack()\nfor x in [10, 20, 30]:\n    s.push(x)\nprint(\"Stack top:\", s.peek(), \"| pop:\", s.pop(), s.pop(), s.pop(), \"|\", s.pop())\n\nq = Queue()\nfor x in [\"A\", \"B\", \"C\"]:\n    q.enqueue(x)\nprint(\"Queue dequeue:\", q.dequeue(), q.dequeue(), q.dequeue(), \"|\", q.dequeue())\n\nll = LinkedList()\nfor x in [1, 3, 4]:\n    ll.insert_end(x)\nll.insert_after(1, 2)\nprint(\"Linked list:\", ll.display())\nll.delete(3)\nprint(\"After deleting 3:\", ll.display())\n"
  },
  "py-regex-validation": {
    "id": "py-regex-validation",
    "order": 38,
    "title": "Regular Expressions (re): Email & Phone Validation",
    "category": "Files & Regex",
    "level": "intermediate",
    "levelNum": 4,
    "estimatedTime": "12 min",
    "icon": "🔍",
    "concept": {
      "summary": "Match structured patterns like emails, 10-digit Indian mobile numbers, and tokens using Python's built-in `re` module.",
      "whatIsIt": "Regular Expressions (`re`) provide compact pattern-matching syntax using raw strings (`r\"...\"`) with `re.fullmatch`, `re.search`, and `re.findall`.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Raw Strings",
          "description": "Always write r\"...\" so backslashes (\\d, \\w, \\s) reach re without Python escaping them."
        },
        {
          "step": 2,
          "title": "Anchors & Quantifiers",
          "description": "^ and $ (or fullmatch) ensure the entire string matches, e.g. ^[6-9]\\d{9}$."
        },
        {
          "step": 3,
          "title": "Extract Matches",
          "description": "re.findall() returns a list of every matching substring."
        }
      ],
      "keyTerms": [
        {
          "term": "re.fullmatch()",
          "definition": "Returns a Match object only if the entire string satisfies the pattern."
        },
        {
          "term": "\\d / \\w / +",
          "definition": "\\d matches a digit [0-9]; \\w matches word chars; + means 1 or more."
        }
      ],
      "realWorldExample": "Signup forms validate emails and roll numbers (like B25CS200) using regex before hitting the database.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(M)",
      "whenToUse": "Form validation, log parsing, and extracting numbers/tags from messy text.",
      "commonMistakes": [
        "Using re.match() without $ (matches only the start, letting invalid trailing characters pass!)",
        "Forgetting r\"...\" prefix on regex patterns with backslashes"
      ],
      "diagramType": "py-regex-validation"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why should regex patterns in Python use raw strings (`r\"\\d+\"`)?",
        "options": [
          "They run faster in C",
          "So Python does not treat \\d or \\s as string escape characters before re sees them",
          "re rejects normal strings",
          "They ignore case automatically"
        ],
        "correct": 1,
        "explanation": "Raw strings pass backslashes verbatim to the regex engine."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What does pattern `r\"^[6-9]\\d{9}$\"` validate?",
        "options": [
          "Any 9-digit number",
          "A 10-digit mobile number starting with 6, 7, 8, or 9",
          "Any email address",
          "Hex color codes"
        ],
        "correct": 1,
        "explanation": "[6-9] matches the 1st digit, and \\d{9} matches the remaining 9 digits."
      }
    ],
    "logicHints": {
      "approach": "Import re, validate email and mobile patterns via re.fullmatch, and extract numbers with re.findall.",
      "keySteps": [
        "Step 1: EMAIL_RE = r\"^[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}$\"",
        "Step 2: PHONE_RE = r\"^[6-9]\\d{9}$\"",
        "Step 3: Use re.findall(r\"\\d+\", text) to extract numbers"
      ],
      "pseudocode": "IS_VALID = re.fullmatch(pattern, text) is not None"
    },
    "referenceSolution": "# Regular Expressions (re) Validation & Extraction\nimport re\n\nEMAIL_RE = re.compile(r\"^[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}$\")\nPHONE_RE = re.compile(r\"^[6-9]\\d{9}$\")\n\nfor em in [\"student@example.edu\", \"invalid-email@\", \"dev.99@gmail.com\"]:\n    print(f\"Email {em:22s} -> {bool(EMAIL_RE.fullmatch(em))}\")\n\nfor ph in [\"9876543210\", \"1234567890\", \"98765\"]:\n    print(f\"Phone {ph:12s} -> {bool(PHONE_RE.fullmatch(ph))}\")\n\nlog = \"Roll B25CS200 scored 94 in Lab1 and 89 in Lab2\"\nprint(\"Extracted numbers:\", re.findall(r\"\\d+\", log))\n"
  },
  "py-exceptions": {
    "id": "py-exceptions",
    "title": "Exception Handling (try-except-finally)",
    "category": "OOP & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🛡️",
    "concept": {
      "summary": "Write fault-tolerant code by intercepting runtime errors using try, except, else, and finally.",
      "whatIsIt": "Exceptions are runtime errors (ZeroDivisionError, ValueError, KeyError). Catching them prevents crashes and lets programs recover gracefully.",
      "howItWorks": [
        {
          "step": 1,
          "title": "try block",
          "description": "Enclose code that might fail inside try:."
        },
        {
          "step": 2,
          "title": "except block",
          "description": "except ValueError as e: catches specific error types and handles them."
        },
        {
          "step": 3,
          "title": "finally block",
          "description": "finally: executes clean-up logic unconditionally, regardless of errors."
        }
      ],
      "keyTerms": [
        {
          "term": "try-except",
          "definition": "Construct to catch and handle runtime exceptions."
        },
        {
          "term": "finally",
          "definition": "A block that is guaranteed to run, often used for closing files or connections."
        },
        {
          "term": "raise",
          "definition": "Keyword used to trigger an exception intentionally."
        }
      ],
      "realWorldExample": "A seatbelt in a car: under normal conditions you drive freely; if a sudden crash occurs (exception), the seatbelt engages and saves you.",
      "timeComplexity": "O(1) overhead when no exception occurs",
      "spaceComplexity": "O(traceback) during exception",
      "whenToUse": "File I/O, parsing user input, network calls, and data conversions.",
      "commonMistakes": [
        "Using bare except: without specifying the error type (swallows bugs and Ctrl+C)",
        "Putting too much unrelated code inside the try block"
      ],
      "diagramType": "py-exceptions"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which block always runs, whether an exception occurred or not?",
        "options": [
          "try",
          "except",
          "else",
          "finally"
        ],
        "correct": 3,
        "explanation": "The 'finally' block is guaranteed to execute."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What error does 10 / 0 raise in Python?",
        "options": [
          "ArithmeticError",
          "ZeroDivisionError",
          "NullError",
          "MathError"
        ],
        "correct": 1,
        "explanation": "Dividing by zero raises ZeroDivisionError."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "Which keyword is used to trigger an exception manually?",
        "options": [
          "throw",
          "raise",
          "error",
          "catch"
        ],
        "correct": 1,
        "explanation": "Python uses 'raise' (unlike Java/JS which use 'throw')."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "What does the 'else' block do in a try-except structure?",
        "options": [
          "Runs if an exception was caught",
          "Runs ONLY if NO exception occurred in the try block",
          "Runs before the try block",
          "Replaces finally"
        ],
        "correct": 1,
        "explanation": "The 'else' block executes only if the try block succeeded without errors."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "Why is bare 'except:' considered bad practice?",
        "options": [
          "It is slower",
          "It catches SystemExit and KeyboardInterrupt, preventing user cancellation",
          "It is deprecated in Python 3",
          "It crashes the interpreter"
        ],
        "correct": 1,
        "explanation": "A bare except catches interrupt signals, masking true errors."
      }
    ],
    "logicHints": {
      "approach": "Implement safe division that handles ZeroDivisionError and ValueError.",
      "keySteps": [
        "Step 1: try: res = a / b",
        "Step 2: except ZeroDivisionError: return 'Cannot divide by zero'",
        "Step 3: Test with valid numbers and 0"
      ],
      "pseudocode": "TRY:\n  res = a / b\nEXCEPT ZeroDivisionError:\n  RETURN 'Error: Division by zero'\nRETURN res"
    },
    "referenceSolution": "# Exception Handling in Python\ndef safe_divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        return \"Error: Cannot divide by zero!\"\n    except TypeError:\n        return \"Error: Both inputs must be numbers!\"\n    else:\n        return f\"Result: {result}\"\n    finally:\n        # Clean up or logging milestone\n        pass\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))\nprint(safe_divide(\"10\", 2))\n",
    "order": 39
  },
  "py-custom-exceptions": {
    "id": "py-custom-exceptions",
    "order": 40,
    "title": "Raising & Custom Exception Classes",
    "category": "OOP & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "12 min",
    "icon": "🚨",
    "concept": {
      "summary": "Define domain-specific exception classes by inheriting from `Exception` and trigger them deliberately using `raise`.",
      "whatIsIt": "Beyond built-in errors, Python lets you define custom exception classes (like `InsufficientBalanceError`) so business-rule violations carry meaningful context.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Subclass Exception",
          "description": "class CustomError(Exception): inherits standard message & traceback behavior."
        },
        {
          "step": 2,
          "title": "Raise Explicitly",
          "description": "if amount > balance: raise InsufficientBalanceError(...)."
        },
        {
          "step": 3,
          "title": "Catch Specifically",
          "description": "except InsufficientBalanceError as e: handles the exact failure cleanly."
        }
      ],
      "keyTerms": [
        {
          "term": "raise",
          "definition": "Statement that immediately throws an exception instance."
        },
        {
          "term": "Exception Hierarchy",
          "definition": "Custom errors should inherit from Exception (not BaseException)."
        }
      ],
      "realWorldExample": "Banking and quota systems raise custom quota/balance exceptions so callers distinguish user errors from network crashes.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Enforcing bank balance rules, age limits, or invalid API state cleanly.",
      "commonMistakes": [
        "Inheriting from BaseException instead of Exception",
        "Forgetting `as e` when you need the error message string"
      ],
      "diagramType": "py-custom-exceptions"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which built-in class should custom user-defined exceptions inherit from?",
        "options": [
          "object",
          "Exception",
          "Error",
          "BaseError"
        ],
        "correct": 1,
        "explanation": "All standard non-system-exit application exceptions inherit from Exception."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "How do you access the error message passed to a caught exception?",
        "options": [
          "except MyError as e: print(e)",
          "catch(MyError e): print(e.msg)",
          "except MyError: print(err)",
          "try.message()"
        ],
        "correct": 0,
        "explanation": "The `as e` clause binds the exception instance so str(e) prints its message."
      }
    ],
    "logicHints": {
      "approach": "Define InsufficientBalanceError(Exception), raise it inside withdraw(), and catch it in try-except.",
      "keySteps": [
        "Step 1: class InsufficientBalanceError(Exception): pass",
        "Step 2: Raise when amount <= 0 (ValueError) or amount > balance",
        "Step 3: Catch both cleanly and print remaining balance"
      ],
      "pseudocode": "CLASS CustomErr(Exception)\nIF amt > bal: RAISE CustomErr(...)"
    },
    "referenceSolution": "# Raising & Custom Exception Classes\nclass InsufficientBalanceError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError(\"Withdrawal amount must be positive.\")\n    if amount > balance:\n        raise InsufficientBalanceError(f\"Requested {amount}, but balance is only {balance}.\")\n    return balance - amount\n\nbal = 5000\nfor amt in [1500, 4000, -50]:\n    try:\n        bal = withdraw(bal, amt)\n        print(f\"Withdrew {amt} -> New balance: {bal}\")\n    except (InsufficientBalanceError, ValueError) as e:\n        print(\"Transaction blocked:\", e)\n"
  },
  "py-file-word-count": {
    "id": "py-file-word-count",
    "order": 41,
    "title": "File I/O: Write, Read & Word/Line/Char Count",
    "category": "Files & Regex",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "12 min",
    "icon": "📄",
    "concept": {
      "summary": "Safely write and read text files using `with open(...)` context managers and count lines, words, and characters.",
      "whatIsIt": "Safe file processing in Python: context managers (`with`) guarantee files close automatically even if an exception occurs.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Write Mode (\"w\")",
          "description": "with open(path, \"w\") as f: creates/overwrites a text file cleanly."
        },
        {
          "step": 2,
          "title": "Read Mode (\"r\")",
          "description": "Iterate line by line for O(1) memory or readlines() into a list."
        },
        {
          "step": 3,
          "title": "Count Metrics",
          "description": "Track lines += 1, words += len(line.split()), chars += len(line)."
        }
      ],
      "keyTerms": [
        {
          "term": "Context Manager (with)",
          "definition": "Automatically calls f.close() when the indented block exits."
        },
        {
          "term": "Modes \"r\", \"w\", \"a\"",
          "definition": "Read (\"r\"), write/truncate (\"w\"), and append (\"a\")."
        }
      ],
      "realWorldExample": "Log analyzers count lines, error entries, and bytes across server logs using streaming file iteration.",
      "timeComplexity": "O(file size)",
      "spaceComplexity": "O(line length)",
      "whenToUse": "Persisting text outputs, reading config/CSV files, and text statistics.",
      "commonMistakes": [
        "Forgetting to close a file opened without `with`",
        "Opening in \"w\" mode when you meant \"a\" (overwrites previous file content!)"
      ],
      "diagramType": "py-file-word-count"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Why is `with open(\"data.txt\", \"r\") as f:` preferred over `f = open(...)`?",
        "options": [
          "It encrypts the file",
          "It guarantees the file is closed automatically when leaving the block",
          "It doubles reading speed",
          "It lets you skip file paths"
        ],
        "correct": 1,
        "explanation": "Context managers ensure clean file closure even if an error happens inside the block."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "Which file mode appends new text to the end without erasing existing lines?",
        "options": [
          "\"w\"",
          "\"r\"",
          "\"a\"",
          "\"x\""
        ],
        "correct": 2,
        "explanation": "\"a\" opens for appending at the end of the file."
      }
    ],
    "logicHints": {
      "approach": "Write a sample text file inside temp storage, read it back with `with open`, and count lines, words, chars.",
      "keySteps": [
        "Step 1: Write sample lines using open(tmp_path, \"w\")",
        "Step 2: Open in \"r\" mode and loop for line in f",
        "Step 3: Accumulate lines, words, and chars, then clean up temp file"
      ],
      "pseudocode": "WITH open(file, \"r\") AS f: FOR line IN f: lines+=1; words+=len(split(line))"
    },
    "referenceSolution": "# File I/O: Write, Read & Word/Line/Char Count\nimport os, tempfile\n\ntmp_path = os.path.join(tempfile.gettempdir(), \"tutor_sample.txt\")\nsample_lines = [\n    \"Smart Compiler Python Lab\",\n    \"Context managers close files safely\",\n    \"Counting lines words and characters\"\n]\n\nwith open(tmp_path, \"w\", encoding=\"utf-8\") as f:\n    f.write(\"\\n\".join(sample_lines) + \"\\n\")\n\nlines = words = chars = 0\nwith open(tmp_path, \"r\", encoding=\"utf-8\") as f:\n    for line in f:\n        lines += 1\n        words += len(line.split())\n        chars += len(line)\n\nos.remove(tmp_path)\nprint(f\"Lines: {lines}, Words: {words}, Characters: {chars}\")\n"
  },
  "py-csv-json-files": {
    "id": "py-csv-json-files",
    "order": 42,
    "title": "CSV & JSON File Handling",
    "category": "Files & Regex",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "📄",
    "concept": {
      "summary": "Store and read structured records with the csv and json modules: write student data, read it back, convert types, and compute averages and toppers.",
      "whatIsIt": "CSV (comma-separated values) stores table rows as plain text; Excel can open it. csv.DictWriter and csv.DictReader map each row to a dictionary, but every value is read back as a string. JSON stores nested data (dicts and lists) and keeps numbers, booleans and null as real types, so it is the standard for web APIs and config files.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Write CSV",
          "description": "Open with newline=\"\", create DictWriter with fieldnames, then writeheader() and writerows()."
        },
        {
          "step": 2,
          "title": "Read CSV",
          "description": "DictReader gives one dict per row; convert numbers with int() before calculating."
        },
        {
          "step": 3,
          "title": "JSON",
          "description": "json.dump/json.load work with files; json.dumps/json.loads convert to and from a string."
        }
      ],
      "keyTerms": [
        {
          "term": "CSV",
          "definition": "Plain-text table format: one record per line, fields separated by commas."
        },
        {
          "term": "DictReader / DictWriter",
          "definition": "csv classes that read and write rows as dictionaries."
        },
        {
          "term": "JSON",
          "definition": "JavaScript Object Notation: text format for nested data with real types."
        },
        {
          "term": "Serialization",
          "definition": "Converting Python objects into a storable text or byte format."
        }
      ],
      "realWorldExample": "Exporting semester results as a CSV for the exam branch, and sending the same data as JSON to a college web portal.",
      "timeComplexity": "O(n) in the number of records",
      "spaceComplexity": "O(n) when all rows are loaded into a list",
      "whenToUse": "CSV for spreadsheet-style tables, JSON for nested data, settings, and data exchanged with web services.",
      "commonMistakes": [
        "Doing arithmetic on CSV values without int()/float() (they are strings)",
        "Opening CSV files without newline=\"\", which adds blank lines on Windows",
        "Confusing json.dump (to a file) with json.dumps (to a string)",
        "Writing Python's True/None by hand into JSON instead of true/null (let json do it)"
      ],
      "diagramType": "py-csv-json-files"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the type of a number read with csv.DictReader?",
        "options": [
          "int",
          "float",
          "str",
          "It depends on the number"
        ],
        "correct": 2,
        "explanation": "The csv module reads every field as a string."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Which function turns a Python dict into a JSON string (not a file)?",
        "options": [
          "json.dump",
          "json.dumps",
          "json.load",
          "json.loads"
        ],
        "correct": 1,
        "explanation": "dumps = dump to string; dump writes to a file."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "How is Python's None written in JSON?",
        "options": [
          "None",
          "nil",
          "null",
          "\"\""
        ],
        "correct": 2,
        "explanation": "JSON uses null; json.dumps converts None automatically."
      }
    ],
    "logicHints": {
      "approach": "Write a list of student dicts to CSV, read it back and compute results, then save the same data as JSON.",
      "keySteps": [
        "Step 1: csv.DictWriter with fieldnames; writeheader() and writerows()",
        "Step 2: Read with csv.DictReader into a list; show that marks is a str",
        "Step 3: Convert with int() to find the CSE average and topper",
        "Step 4: json.dump a nested report dict; json.load it back",
        "Step 5: Show json.dumps and json.loads on a small dict"
      ],
      "pseudocode": "WITH open(\"students.csv\", \"w\", newline=\"\") AS f: DictWriter(f, fields).writerows(rows)\nrows = list(DictReader(open(\"students.csv\")))\navg = sum(int(r[\"marks\"]) FOR r IN rows) / len(rows)\njson.dump(report, f); data = json.load(f)"
    },
    "referenceSolution": "# CSV and JSON files: write, read and process student records\nimport csv\nimport json\n\nstudents = [\n    {\"roll\": \"22A01\", \"name\": \"Ravi\", \"branch\": \"CSE\", \"marks\": 86},\n    {\"roll\": \"22A02\", \"name\": \"Sneha\", \"branch\": \"ECE\", \"marks\": 91},\n    {\"roll\": \"22A03\", \"name\": \"Arjun\", \"branch\": \"CSE\", \"marks\": 74},\n]\n\n# 1. Write a CSV file (newline=\"\" avoids blank lines on Windows)\nwith open(\"students.csv\", \"w\", newline=\"\") as f:\n    writer = csv.DictWriter(f, fieldnames=[\"roll\", \"name\", \"branch\", \"marks\"])\n    writer.writeheader()\n    writer.writerows(students)\n\n# 2. Read it back: every value comes back as a string\nwith open(\"students.csv\", newline=\"\") as f:\n    rows = list(csv.DictReader(f))\nprint(\"Rows read from CSV:\", len(rows))\nprint(\"Type of marks from CSV:\", type(rows[0][\"marks\"]).__name__)\n\ncse_marks = [int(r[\"marks\"]) for r in rows if r[\"branch\"] == \"CSE\"]\nprint(\"CSE average:\", sum(cse_marks) / len(cse_marks))\ntopper = max(rows, key=lambda r: int(r[\"marks\"]))\nprint(\"Topper:\", topper[\"name\"], topper[\"marks\"])\n\n# 3. JSON keeps types (numbers stay numbers) and supports nesting\nreport = {\"college\": \"JNTUH\", \"year\": 2026, \"students\": students}\nwith open(\"report.json\", \"w\") as f:\n    json.dump(report, f, indent=2)\n\nwith open(\"report.json\") as f:\n    data = json.load(f)\nprint(\"Type of marks from JSON:\", type(data[\"students\"][0][\"marks\"]).__name__)\nprint(\"Students in JSON:\", [s[\"name\"] for s in data[\"students\"]])\n\n# 4. Convert between Python objects and JSON text in memory\ntext = json.dumps({\"name\": \"Sneha\", \"passed\": True, \"backlogs\": None})\nprint(\"JSON text:\", text)\nprint(\"Back to dict:\", json.loads(text))\n"
  },
  "py-oop-classes": {
    "id": "py-oop-classes",
    "title": "Classes & Objects",
    "category": "OOP & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "20 min",
    "icon": "🏛️",
    "concept": {
      "summary": "Model entities with classes, encapsulate state with __init__, and bind methods with self.",
      "whatIsIt": "Classes are blueprints for creating objects. An object encapsulates data (attributes) and behavior (methods). In Python, 'self' represents the instance itself.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Class Definition",
          "description": "class Student: defines the blueprint."
        },
        {
          "step": 2,
          "title": "__init__ Constructor",
          "description": "def __init__(self, name, gpa): initializes instance variables."
        },
        {
          "step": 3,
          "title": "Instance Methods",
          "description": "Methods inside the class take self as first parameter to access attributes."
        }
      ],
      "keyTerms": [
        {
          "term": "class",
          "definition": "A blueprint for creating objects with defined attributes and methods."
        },
        {
          "term": "self",
          "definition": "Explicit reference to the current instance of the class in method definitions."
        },
        {
          "term": "__init__",
          "definition": "The special initializer method invoked during instantiation."
        }
      ],
      "realWorldExample": "A blueprint for a car is the Class. Every car manufactured on the road is an Object instance.",
      "timeComplexity": "O(1) attribute access",
      "spaceComplexity": "O(attributes) per instance",
      "whenToUse": "When structuring complex state, building APIs, or domain models.",
      "commonMistakes": [
        "Omitting 'self' as first parameter in method signatures",
        "Confusing class attributes (shared by all) with instance attributes (self.x)"
      ],
      "diagramType": "py-oop"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the initializer method called in Python classes?",
        "options": [
          "constructor()",
          "__init__()",
          "new()",
          "__construct__()"
        ],
        "correct": 1,
        "explanation": "Python classes use __init__() as the initializer."
      },
      {
        "id": 2,
        "difficulty": "easy",
        "question": "What must be the first parameter of every instance method?",
        "options": [
          "this",
          "cls",
          "self",
          "obj"
        ],
        "correct": 2,
        "explanation": "Instance methods declare 'self' as their first parameter."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "How do you instantiate an object of class Dog with name='Buddy'?",
        "options": [
          "Dog dog = new Dog('Buddy')",
          "my_dog = Dog('Buddy')",
          "my_dog = create Dog('Buddy')",
          "my_dog = Dog.new('Buddy')"
        ],
        "correct": 1,
        "explanation": "Python calls the class directly without 'new': my_dog = Dog('Buddy')."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "What does __str__() do in a Python class?",
        "options": [
          "Converts class to binary",
          "Defines the string representation when printed",
          "Counts characters in class",
          "Deletes object"
        ],
        "correct": 1,
        "explanation": "__str__() defines the string displayed by str() or print()."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "What is an attribute bound to self called?",
        "options": [
          "Class variable",
          "Instance variable",
          "Global variable",
          "Macro"
        ],
        "correct": 1,
        "explanation": "Attributes on self are instance variables unique to each object."
      }
    ],
    "logicHints": {
      "approach": "Create a BankAccount class with deposit and withdraw methods.",
      "keySteps": [
        "Step 1: class BankAccount with __init__(self, owner, balance=0)",
        "Step 2: def deposit(self, amt)",
        "Step 3: def withdraw(self, amt)",
        "Step 4: Instantiate and test"
      ],
      "pseudocode": "CLASS BankAccount:\n  INIT(owner, balance):\n    self.owner = owner\n    self.balance = balance\n  METHOD deposit(amount): balance += amount\n  METHOD withdraw(amount): balance -= amount"
    },
    "referenceSolution": "# BankAccount OOP in Python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\n            print(f\"Deposited ${amount}. Balance: ${self.balance}\")\n        return self.balance\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            print(\"Insufficient funds!\")\n            return False\n        self.balance -= amount\n        print(f\"Withdrew ${amount}. Balance: ${self.balance}\")\n        return True\n\nacc = BankAccount(\"Alice\", 100)\nacc.deposit(50)\nacc.withdraw(30)\nprint(f\"Final balance for {acc.owner}: ${acc.balance}\")\n",
    "order": 43
  },
  "py-oop-encapsulation-operator": {
    "id": "py-oop-encapsulation-operator",
    "order": 44,
    "title": "Encapsulation (@property) & Operator Overloading",
    "category": "OOP & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🧬",
    "concept": {
      "summary": "Protect internal attributes using `@property` getters/setters and customize operators like `+` and `str()` via dunder methods (`__add__`, `__str__`).",
      "whatIsIt": "Unit V Python OOP teaches data hiding via name-mangled `__attr` / `@property` validation and Pythonic operator overloading using double-underscore (\"dunder\") methods.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Private Attribute",
          "description": "Prefixing self.__balance protects state from accidental direct modification."
        },
        {
          "step": 2,
          "title": "@property Setter",
          "description": "Validates values before storing, raising ValueError on invalid negative amounts."
        },
        {
          "step": 3,
          "title": "__add__ & __str__",
          "description": "v1 + v2 automatically calls v1.__add__(v2), while print(v1) calls __str__."
        }
      ],
      "keyTerms": [
        {
          "term": "Dunder Methods",
          "definition": "Special double-underscore hooks (__init__, __str__, __add__, __eq__) customizing built-in Python behavior."
        },
        {
          "term": "@property",
          "definition": "Decorator exposing getter/setter validation behind clean attribute syntax."
        }
      ],
      "realWorldExample": "Vector math libraries (`Vector2D(1, 2) + Vector2D(3, 4)`) and NumPy arrays overload `+`, `-`, and `*` using dunder methods.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "whenToUse": "Domain classes needing invariant validation or natural algebraic operators.",
      "commonMistakes": [
        "Mutating `self` inside `__add__` instead of returning a brand-new object",
        "Infinite recursion inside a `@property` setter by assigning `self.val = v` instead of `self._val = v`"
      ],
      "diagramType": "py-oop-encapsulation-operator"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "Which dunder method is invoked when evaluating `obj1 + obj2`?",
        "options": [
          "__plus__",
          "__sum__",
          "__add__",
          "__concat__"
        ],
        "correct": 2,
        "explanation": "Python translates a + b into a.__add__(b)."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Why should `__add__` return a new instance rather than mutating `self`?",
        "options": [
          "Python forbids returning self",
          "Expression a + b should leave operands a and b unchanged",
          "It saves memory",
          "Only strings return new objects"
        ],
        "correct": 1,
        "explanation": "Expected semantics of `c = a + b` keep `a` and `b` intact."
      }
    ],
    "logicHints": {
      "approach": "Create a Vector class with __add__/__str__ and a Temperature/Account class using @property.",
      "keySteps": [
        "Step 1: Define Vector(x, y) with __add__ returning Vector(self.x + other.x, self.y + other.y)",
        "Step 2: Define BankAccount with private __balance and @property getter + deposit validation"
      ],
      "pseudocode": "CLASS Vector: DEF __add__(self, o): RETURN Vector(self.x+o.x, self.y+o.y)"
    },
    "referenceSolution": "# Encapsulation (@property) & Operator Overloading\nclass Vector2D:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n\n    def __str__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\nclass Wallet:\n    def __init__(self, initial=0):\n        self.__balance = initial\n\n    @property\n    def balance(self):\n        return self.__balance\n\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"Balance cannot be negative\")\n        self.__balance = value\n\nv1, v2 = Vector2D(2, 5), Vector2D(4, -1)\nprint(\"v1 + v2 =\", v1 + v2)\nw = Wallet(500)\nw.balance = 750\nprint(\"Wallet balance:\", w.balance)\n"
  },
  "py-oop-inheritance": {
    "id": "py-oop-inheritance",
    "title": "Inheritance & Polymorphism",
    "category": "OOP & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "18 min",
    "icon": "🧬",
    "concept": {
      "summary": "Reuse and extend classes using inheritance, super(), and method overriding.",
      "whatIsIt": "Inheritance allows a child class to inherit attributes and methods from a parent class. super() delegates method calls to the parent class.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Parent Class",
          "description": "class Animal: defines common attributes like name and sound."
        },
        {
          "step": 2,
          "title": "Child Class",
          "description": "class Dog(Animal): inherits all methods from Animal."
        },
        {
          "step": 3,
          "title": "super() Call",
          "description": "super().__init__(name) invokes the parent constructor."
        }
      ],
      "keyTerms": [
        {
          "term": "Inheritance",
          "definition": "Mechanism where a subclass inherits methods and fields from a superclass."
        },
        {
          "term": "super()",
          "definition": "Built-in function giving access to methods in a parent class."
        },
        {
          "term": "Method Overriding",
          "definition": "A subclass providing its own specific implementation of a method defined in the parent."
        }
      ],
      "realWorldExample": "Vehicle is a parent class; Car and ElectricCar are subclasses that inherit wheels and steering, but ElectricCar adds battery logic.",
      "timeComplexity": "O(1) method resolution (MRO)",
      "spaceComplexity": "O(instance fields)",
      "whenToUse": "When multiple entities share common behavior and form an 'is-a' relationship.",
      "commonMistakes": [
        "Forgetting to call super().__init__() in the subclass constructor",
        "Deep inheritance trees (prefer composition over deep inheritance)"
      ],
      "diagramType": "py-oop"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "How does a class Dog inherit from class Animal in Python?",
        "options": [
          "class Dog extends Animal:",
          "class Dog(Animal):",
          "class Dog implements Animal:",
          "class Dog: Animal"
        ],
        "correct": 1,
        "explanation": "Python uses parentheses for inheritance: class Dog(Animal):"
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What does super().__init__() do?",
        "options": [
          "Calls the child constructor",
          "Calls the parent class constructor",
          "Deletes the instance",
          "Resets all variables to 0"
        ],
        "correct": 1,
        "explanation": "super().__init__() executes the constructor of the parent class."
      },
      {
        "id": 3,
        "difficulty": "easy",
        "question": "What is polymorphism?",
        "options": [
          "Using classes in multiple files",
          "Different classes responding to the same method call with their own behavior",
          "Encrypting code",
          "Converting types"
        ],
        "correct": 1,
        "explanation": "Polymorphism allows different classes to share the same method interface."
      },
      {
        "id": 4,
        "difficulty": "medium",
        "question": "Can a Python class inherit from multiple classes simultaneously?",
        "options": [
          "No, only single inheritance",
          "Yes, Python supports multiple inheritance",
          "Only if interfaces are used",
          "Only in Python 2"
        ],
        "correct": 1,
        "explanation": "Python natively supports multiple inheritance (class C(A, B):)."
      },
      {
        "id": 5,
        "difficulty": "easy",
        "question": "Which built-in function checks if an object is an instance of a class?",
        "options": [
          "type_of()",
          "isinstance()",
          "is_a()",
          "has_type()"
        ],
        "correct": 1,
        "explanation": "isinstance(obj, ClassName) returns True if obj is an instance."
      }
    ],
    "logicHints": {
      "approach": "Create a Shape base class with area() and a Rectangle subclass that implements area().",
      "keySteps": [
        "Step 1: class Shape: def area(self): return 0",
        "Step 2: class Rectangle(Shape): def __init__(self, w, h): self.w = w; self.h = h",
        "Step 3: def area(self): return self.w * self.h",
        "Step 4: Instantiate and print area"
      ],
      "pseudocode": "CLASS Shape:\n  METHOD area(): RETURN 0\nCLASS Rectangle(Shape):\n  INIT(w, h): self.w = w, self.h = h\n  METHOD area(): RETURN w * h"
    },
    "referenceSolution": "# Inheritance and Polymorphism in Python\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return \"...\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"Woof!\"\n\nclass Cat(Animal):\n    def speak(self):\n        return \"Meow!\"\n\nanimals = [Dog(\"Buddy\"), Cat(\"Luna\")]\nfor a in animals:\n    print(f\"{a.name} says: {a.speak()}\")\n",
    "order": 45
  },
  "py-oop-multiple-inheritance": {
    "id": "py-oop-multiple-inheritance",
    "order": 46,
    "title": "Multiple Inheritance, super() & MRO",
    "category": "OOP & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "14 min",
    "icon": "🌳",
    "concept": {
      "summary": "Combine multiple parent classes cleanly in Python and inspect Method Resolution Order (C3 Linearization) using `ClassName.mro()`.",
      "whatIsIt": "Unlike Java (which restricts classes to single inheritance), Python supports multiple inheritance (`class SmartWatch(Phone, FitnessTracker):`) and resolves diamond conflicts deterministically via MRO.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Multiple Bases",
          "description": "List base classes in order: class TeachingAssistant(Student, Staff):."
        },
        {
          "step": 2,
          "title": "C3 MRO",
          "description": "Python builds a consistent left-to-right, depth-first MRO hierarchy stopping diamond duplication."
        },
        {
          "step": 3,
          "title": "Cooperative super()",
          "description": "super() calls the next class in __mro__ order automatically."
        }
      ],
      "keyTerms": [
        {
          "term": "MRO",
          "definition": "Method Resolution Order — exact lookup sequence Python searches for methods/attributes."
        },
        {
          "term": "Diamond Problem",
          "definition": "When B and C both inherit from A, and D inherits from (B, C) — solved in Python by C3 linearization."
        }
      ],
      "realWorldExample": "Mixin classes (e.g., JSONSerializableMixin, TimestampMixin) add reusable capabilities via multiple inheritance.",
      "timeComplexity": "O(1) MRO cached lookup",
      "spaceComplexity": "O(1)",
      "whenToUse": "Composing orthogonal Mixins or modeling multi-role objects cleanly.",
      "commonMistakes": [
        "Hardcoding Parent.__init__(self) in diamond hierarchies (runs shared base constructor twice!)",
        "Ignoring base class order when two parents define the same method name"
      ],
      "diagramType": "py-oop-multiple-inheritance"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "medium",
        "question": "Which method or attribute reveals Python's Method Resolution Order for class `D`?",
        "options": [
          "D.hierarchy()",
          "D.mro()",
          "D.parents()",
          "super(D).order"
        ],
        "correct": 1,
        "explanation": "Calling D.mro() (or inspecting D.__mro__) shows the exact resolution sequence."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "If `class D(B, C):` inherits from B and C which both define `greet()`, which `greet()` wins?",
        "options": [
          "Always C",
          "B (first listed base in left-to-right MRO)",
          "SyntaxError",
          "Both run automatically"
        ],
        "correct": 1,
        "explanation": "MRO prioritizes left-to-right base order when resolving methods."
      }
    ],
    "logicHints": {
      "approach": "Build a diamond hierarchy with super() or a multi-capability class and print Class.mro().",
      "keySteps": [
        "Step 1: Define Person base, Student(Person), Staff(Person), TeachingAssistant(Student, Staff)",
        "Step 2: Call methods and print [cls.__name__ for cls in TeachingAssistant.mro()]"
      ],
      "pseudocode": "CLASS TA(Student, Staff): use super() and inspect TA.mro()"
    },
    "referenceSolution": "# Multiple Inheritance, super() & Method Resolution Order (MRO)\nclass Device:\n    def info(self):\n        return [\"Device\"]\n\nclass Camera(Device):\n    def info(self):\n        return [\"Camera\"] + super().info()\n\nclass Phone(Device):\n    def info(self):\n        return [\"Phone\"] + super().info()\n\nclass Smartphone(Phone, Camera):\n    def info(self):\n        return [\"Smartphone\"] + super().info()\n\nsp = Smartphone()\nprint(\"Cooperative super() chain:\", \" -> \".join(sp.info()))\nprint(\"MRO:\", [c.__name__ for c in Smartphone.mro()])\n"
  },
  "py-class-static-abstract": {
    "id": "py-class-static-abstract",
    "order": 47,
    "title": "Class Methods, Static Methods & Abstract Classes",
    "category": "OOP & Error Handling",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🏛️",
    "concept": {
      "summary": "Know the three kinds of methods (instance, @classmethod, @staticmethod), class vs instance variables, and abstract base classes with the abc module.",
      "whatIsIt": "An instance method receives self and works on one object. A class method receives cls and works on the class itself; it is often used as an alternative constructor. A static method receives neither; it is a helper placed inside the class. An abstract base class (ABC) defines methods that subclasses must implement and cannot be instantiated itself.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Class vs instance variables",
          "description": "college = \"JNTUH\" at class level is shared by all objects; self.name is stored per object."
        },
        {
          "step": 2,
          "title": "@classmethod / @staticmethod",
          "description": "from_string(cls, text) returns cls(...) to build an object; is_pass(marks) is a plain helper with no self."
        },
        {
          "step": 3,
          "title": "Abstract classes",
          "description": "Inherit from ABC and mark methods with @abstractmethod; every subclass must override them or it cannot be created."
        }
      ],
      "keyTerms": [
        {
          "term": "Instance Method",
          "definition": "def m(self): works with one object's data."
        },
        {
          "term": "Class Method",
          "definition": "@classmethod def m(cls): works with the class; can create objects."
        },
        {
          "term": "Static Method",
          "definition": "@staticmethod def m(): a utility function grouped inside the class."
        },
        {
          "term": "Abstract Base Class",
          "definition": "A class from abc.ABC with @abstractmethod methods; it cannot be instantiated."
        }
      ],
      "realWorldExample": "A Student class builds objects from a CSV line with a class method, checks pass/fail with a static helper, and a Shape ABC forces every shape to provide area().",
      "timeComplexity": "O(1) per method call",
      "spaceComplexity": "O(1) per object (class variables are stored once)",
      "whenToUse": "Class methods for alternative constructors and class-wide settings, static methods for helpers, ABCs to enforce a common interface.",
      "commonMistakes": [
        "Changing a class variable through self (self.count += 1), which creates an instance variable instead",
        "Forgetting the @classmethod decorator, so cls is not passed",
        "Trying to create an object of an abstract class (TypeError)",
        "Not implementing every abstract method in the subclass"
      ],
      "diagramType": "py-class-static-abstract"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "What is the first parameter of a class method?",
        "options": [
          "self",
          "cls",
          "None",
          "this"
        ],
        "correct": 1,
        "explanation": "A @classmethod receives the class as cls."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "What happens on Shape() when Shape has an @abstractmethod?",
        "options": [
          "It creates an empty Shape",
          "TypeError: can't instantiate abstract class",
          "It calls area()",
          "SyntaxError"
        ],
        "correct": 1,
        "explanation": "Abstract classes cannot be instantiated; only concrete subclasses can."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "Which method type needs neither self nor cls?",
        "options": [
          "Instance method",
          "Class method",
          "Static method",
          "Constructor"
        ],
        "correct": 2,
        "explanation": "@staticmethod methods are plain functions placed inside the class."
      }
    ],
    "logicHints": {
      "approach": "Build a Student class that uses all three method types, then a Shape ABC with two subclasses.",
      "keySteps": [
        "Step 1: Class variables college and count; __init__ sets name and marks and increments count",
        "Step 2: @classmethod from_string splits 'Name-Marks' and returns cls(name, int(marks))",
        "Step 3: @staticmethod is_pass(marks) returns marks >= 40",
        "Step 4: class Shape(ABC) with @abstractmethod area()",
        "Step 5: Circle and Rectangle implement area(); show that Shape() raises TypeError"
      ],
      "pseudocode": "@classmethod\ndef from_string(cls, text): name, m = text.split(\"-\"); RETURN cls(name, int(m))\n@staticmethod\ndef is_pass(marks): RETURN marks >= 40\nclass Shape(ABC): @abstractmethod def area(self)"
    },
    "referenceSolution": "# Class methods, static methods and abstract base classes\nfrom abc import ABC, abstractmethod\n\nclass Student:\n    college = \"JNTUH\"            # class variable: shared by every object\n    count = 0\n\n    def __init__(self, name, marks):\n        self.name = name         # instance variables: one per object\n        self.marks = marks\n        Student.count += 1\n\n    def result(self):            # instance method: uses self\n        return \"Pass\" if Student.is_pass(self.marks) else \"Fail\"\n\n    @classmethod\n    def from_string(cls, text):  # class method: an alternative constructor\n        name, marks = text.split(\"-\")\n        return cls(name, int(marks))\n\n    @classmethod\n    def change_college(cls, new_name):\n        cls.college = new_name\n\n    @staticmethod\n    def is_pass(marks):          # static method: no self or cls, just a helper\n        return marks >= 40\n\ns1 = Student(\"Ravi\", 72)\ns2 = Student.from_string(\"Meena-35\")\nprint(s1.name, s1.result(), \"|\", s2.name, s2.result())\nprint(\"Students created:\", Student.count)\nStudent.change_college(\"Osmania\")\nprint(\"College for both:\", s1.college, s2.college)\nprint(\"Static check 40 marks:\", Student.is_pass(40))\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n\n    def describe(self):          # normal methods are allowed in an abstract class\n        return f\"{type(self).__name__} with area {self.area():.2f}\"\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.r = r\n    def area(self):\n        return 3.14159 * self.r ** 2\n\nclass Rectangle(Shape):\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n    def area(self):\n        return self.w * self.h\n\nfor shape in [Circle(2), Rectangle(4, 5)]:\n    print(shape.describe())\n\ntry:\n    Shape()\nexcept TypeError as e:\n    print(\"Cannot create Shape:\", type(e).__name__)\n"
  },
  "py-multithreading": {
    "id": "py-multithreading",
    "order": 48,
    "title": "Multithreading with threading, Lock & Queue",
    "category": "Testing & Concurrency",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🧵",
    "concept": {
      "summary": "Run tasks at the same time with the threading module, wait for them with join(), protect shared data with a Lock, and pass work safely with queue.Queue.",
      "whatIsIt": "A thread is a separate flow of execution inside one program. Threads are ideal when tasks spend time waiting (downloads, file and network I/O). When two threads update the same variable, their steps can interleave and lose updates; a Lock lets only one thread run that section at a time. queue.Queue is already thread-safe, which makes producer-consumer programs simple.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Create and start",
          "description": "t = threading.Thread(target=func, args=(...)); t.start() begins running func in parallel."
        },
        {
          "step": 2,
          "title": "join()",
          "description": "t.join() makes the main program wait until thread t has finished."
        },
        {
          "step": 3,
          "title": "Lock and Queue",
          "description": "with lock: protects counter += 1; q.put() and q.get() pass items between threads safely."
        }
      ],
      "keyTerms": [
        {
          "term": "Thread",
          "definition": "An independent path of execution within a process."
        },
        {
          "term": "join()",
          "definition": "Blocks until the thread finishes."
        },
        {
          "term": "Lock",
          "definition": "Allows only one thread at a time into a critical section."
        },
        {
          "term": "Race Condition",
          "definition": "A bug where the result depends on the timing of threads."
        },
        {
          "term": "GIL",
          "definition": "CPython's Global Interpreter Lock: threads help with I/O waits, not CPU-heavy work."
        }
      ],
      "realWorldExample": "A college app downloads several notes PDFs at the same time with threads, so the total time is close to the slowest download instead of the sum of all.",
      "timeComplexity": "I/O tasks overlap; total time is close to the longest task",
      "spaceComplexity": "O(t) for t threads",
      "whenToUse": "Waiting-heavy (I/O) tasks; use multiprocessing for heavy calculations.",
      "commonMistakes": [
        "Calling t.run() instead of t.start(), which runs the function on the main thread",
        "Forgetting join(), so results are read before the threads finish",
        "Updating shared counters without a Lock",
        "Passing args=(5) instead of args=(5,) (a tuple needs the comma)"
      ],
      "diagramType": "py-multithreading"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which call actually starts a new thread?",
        "options": [
          "t.run()",
          "t.start()",
          "t.join()",
          "Thread()"
        ],
        "correct": 1,
        "explanation": "start() creates the new thread, which then calls run()."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "Why is with lock: used around counter += 1?",
        "options": [
          "To make it faster",
          "To stop other threads changing counter at the same time",
          "To print the counter",
          "Python requires it for integers"
        ],
        "correct": 1,
        "explanation": "counter += 1 is read, add, write; a Lock prevents two threads interleaving those steps."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "What does t.join() do?",
        "options": [
          "Joins two threads into one",
          "Waits until thread t finishes",
          "Restarts the thread",
          "Locks a variable"
        ],
        "correct": 1,
        "explanation": "join() blocks the caller until the thread is done."
      }
    ],
    "logicHints": {
      "approach": "Start two waiting tasks in threads and join them, then show a Lock-protected counter and a Queue-based producer-consumer.",
      "keySteps": [
        "Step 1: Thread(target=download, args=(name, 0.2, results)); start both, then join both",
        "Step 2: Measure the time to show they overlapped",
        "Step 3: 4 threads add 10000 each to a counter inside with lock:",
        "Step 4: producer puts 1..5 then None; consumer gets until None",
        "Step 5: Print results and threading.active_count()"
      ],
      "pseudocode": "t1 = Thread(target=f, args=(...)); t1.start(); t1.join()\nWITH lock: counter += 1\nproducer: q.put(item) ... q.put(None)\nconsumer: WHILE (item = q.get()) is not None: use(item)"
    },
    "referenceSolution": "# Multithreading with the threading module: start, join, Lock and a thread-safe queue\nimport threading\nimport queue\nimport time\n\n# 1. Two threads running a function, joined before the main thread continues\ndef download(file_name, seconds, results):\n    time.sleep(seconds)                 # simulates waiting for I/O\n    results[file_name] = \"done\"\n\nresults = {}\nt1 = threading.Thread(target=download, args=(\"notes.pdf\", 0.2, results))\nt2 = threading.Thread(target=download, args=(\"lab.zip\", 0.2, results))\nstart = time.perf_counter()\nt1.start(); t2.start()\nt1.join(); t2.join()                    # wait for both to finish\nelapsed = time.perf_counter() - start\nprint(\"Downloads:\", dict(sorted(results.items())))\nprint(\"Ran in parallel (one after another would take 0.4 s):\", elapsed < 0.39)\n\n# 2. A Lock makes \"read, add, write\" happen as one step\ncounter = 0\nlock = threading.Lock()\n\ndef add_many(n):\n    global counter\n    for _ in range(n):\n        with lock:                      # only one thread inside at a time\n            counter += 1\n\nworkers = [threading.Thread(target=add_many, args=(10000,)) for _ in range(4)]\nfor w in workers: w.start()\nfor w in workers: w.join()\nprint(\"Counter with Lock:\", counter)\n\n# 3. Producer-consumer with queue.Queue (it does the locking for you)\nq = queue.Queue()\nconsumed = []\n\ndef producer():\n    for item in range(1, 6):\n        q.put(item)\n    q.put(None)                         # sentinel: tells the consumer to stop\n\ndef consumer():\n    while True:\n        item = q.get()\n        if item is None:\n            break\n        consumed.append(item * item)\n\np = threading.Thread(target=producer)\nc = threading.Thread(target=consumer)\np.start(); c.start()\np.join(); c.join()\nprint(\"Consumer squared:\", consumed)\nprint(\"Active threads now:\", threading.active_count())\n"
  },
  "py-unittest": {
    "id": "py-unittest",
    "order": 49,
    "title": "Unit Testing with unittest",
    "category": "Testing & Concurrency",
    "level": "advanced",
    "levelNum": 5,
    "estimatedTime": "15 min",
    "icon": "🧪",
    "concept": {
      "summary": "Check that functions work with automated tests using the unittest module: TestCase classes, assertEqual, assertRaises, setUp and boundary-value testing.",
      "whatIsIt": "A unit test calls one small piece of code with known inputs and checks the output automatically. In unittest, each test is a method whose name starts with test_ inside a class that inherits from unittest.TestCase. Assertions such as assertEqual fail the test with a clear message when the result is wrong. Testing is a unit in the JNTUH Python syllabus.",
      "howItWorks": [
        {
          "step": 1,
          "title": "Write the TestCase",
          "description": "class TestGrade(unittest.TestCase): with methods named test_..."
        },
        {
          "step": 2,
          "title": "Assert",
          "description": "self.assertEqual(grade(95), \"O\"); with self.assertRaises(ValueError): grade(105)"
        },
        {
          "step": 3,
          "title": "Run",
          "description": "unittest.main() finds and runs every test_ method and reports ok, FAIL or ERROR for each."
        }
      ],
      "keyTerms": [
        {
          "term": "Test Case",
          "definition": "A class of related tests that inherits from unittest.TestCase."
        },
        {
          "term": "Assertion",
          "definition": "A check like assertEqual, assertTrue, assertAlmostEqual or assertRaises."
        },
        {
          "term": "setUp()",
          "definition": "A method that runs before every test to prepare common data."
        },
        {
          "term": "Boundary Testing",
          "definition": "Testing values at the edges, like 89/90 and 39/40, where bugs usually hide."
        }
      ],
      "realWorldExample": "Before a results portal goes live, tests confirm that 90 gives grade O, 39 gives Fail and 105 is rejected, so a later code change cannot silently break grading.",
      "timeComplexity": "Depends on the code tested; each test should be fast",
      "spaceComplexity": "O(1) per test",
      "whenToUse": "Every function with clear inputs and outputs, especially before changing or refactoring code.",
      "commonMistakes": [
        "Naming a method check_grade instead of test_grade, so it is never run",
        "Comparing floats with assertEqual instead of assertAlmostEqual",
        "Testing only normal values and skipping boundaries and invalid input",
        "Calling unittest.main() in an online compiler without exit=False, which ends the program early"
      ],
      "diagramType": "py-unittest"
    },
    "quiz": [
      {
        "id": 1,
        "difficulty": "easy",
        "question": "Which method name will unittest run automatically?",
        "options": [
          "check_total",
          "testTotal_",
          "test_total",
          "total_test"
        ],
        "correct": 2,
        "explanation": "unittest only runs methods whose names start with test."
      },
      {
        "id": 2,
        "difficulty": "medium",
        "question": "How do you check that grade(105) raises ValueError?",
        "options": [
          "self.assertEqual(grade(105), ValueError)",
          "with self.assertRaises(ValueError): grade(105)",
          "self.assertTrue(grade(105))",
          "try: grade(105) except: pass"
        ],
        "correct": 1,
        "explanation": "assertRaises used as a context manager passes only if that exception is raised."
      },
      {
        "id": 3,
        "difficulty": "medium",
        "question": "When does setUp() run?",
        "options": [
          "Once for the whole file",
          "Before every test method",
          "After all tests",
          "Only when a test fails"
        ],
        "correct": 1,
        "explanation": "setUp() runs before each test, giving every test fresh data."
      }
    ],
    "logicHints": {
      "approach": "Write two small functions, then one TestCase class per function covering normal, boundary and invalid inputs.",
      "keySteps": [
        "Step 1: Write grade(marks) that raises ValueError outside 0..100",
        "Step 2: TestGrade: test the top grade and the 89/90 and 39/40 boundaries",
        "Step 3: Use assertRaises for invalid marks",
        "Step 4: TestAverage with setUp() data, assertAlmostEqual and an empty-list case",
        "Step 5: Run with unittest.main(argv=[\"tests\"], verbosity=2, exit=False)"
      ],
      "pseudocode": "class TestGrade(unittest.TestCase):\n    def test_boundaries(self): assertEqual(grade(90), \"O\")\n    def test_invalid(self): WITH assertRaises(ValueError): grade(105)\nunittest.main(argv=[\"tests\"], exit=False)"
    },
    "referenceSolution": "# Unit testing with the unittest module\nimport unittest\n\ndef grade(marks):\n    if not 0 <= marks <= 100:\n        raise ValueError(\"marks must be between 0 and 100\")\n    if marks >= 90:\n        return \"O\"\n    if marks >= 80:\n        return \"A+\"\n    if marks >= 70:\n        return \"A\"\n    if marks >= 40:\n        return \"Pass\"\n    return \"Fail\"\n\ndef average(nums):\n    return sum(nums) / len(nums)\n\nclass TestGrade(unittest.TestCase):\n    def test_top_grade(self):\n        self.assertEqual(grade(95), \"O\")\n\n    def test_boundaries(self):          # test the edges where bugs usually hide\n        self.assertEqual(grade(90), \"O\")\n        self.assertEqual(grade(89), \"A+\")\n        self.assertEqual(grade(40), \"Pass\")\n        self.assertEqual(grade(39), \"Fail\")\n\n    def test_invalid_marks(self):\n        with self.assertRaises(ValueError):\n            grade(105)\n\nclass TestAverage(unittest.TestCase):\n    def setUp(self):                    # runs before every test in this class\n        self.marks = [70, 80, 90]\n\n    def test_average(self):\n        self.assertAlmostEqual(average(self.marks), 80.0)\n\n    def test_empty_list(self):\n        with self.assertRaises(ZeroDivisionError):\n            average([])\n\nif __name__ == \"__main__\":\n    # argv and exit=False let the tests run inside an online compiler\n    result = unittest.main(argv=[\"tests\"], verbosity=2, exit=False).result\n    print(\"Tests run:\", result.testsRun, \"| Failures:\", len(result.failures), \"| Errors:\", len(result.errors))\n"
  }
};
