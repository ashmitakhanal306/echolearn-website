// ============================================
// EchoLearn — Languages Data
// ============================================

export const languages = [
  {
    id: 'python',
    name: 'Python',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.25 21.03c-2.02.26-4.52.17-5.91-.07-1.38-.23-1.63-.5-1.92-1.32-.3-.85-.43-2.04-.43-3.66v-1.66h5.81v-1.38H5.21c-.83 0-1.88-.13-2.61-.43-.72-.3-1.55-1.12-1.92-2.18-.36-1.02-.53-2.67-.53-4.63 0-1.95.17-3.56.5-4.56.33-1.02 1.15-1.78 1.95-2.08H2.57c.79-.3 1.81-.43 2.64-.43h6.61c2.18 0 3.7.13 4.56.4.86.3 1.55 1.09 1.88 2.05.33.95.53 2.61.53 4.5 0 1.95-.2 3.56-.53 4.5-.33.95-1.02 1.68-1.88 1.98-.86.3-2.38.43-4.56.43h-1.88v2.31c0 1.45.1 2.38.33 3.01.23.63.43 1.06 1.02 1.39.63.33 1.59.43 2.94.33.26 0 .5-.17.5-.17l.03 2.08z"/></svg>',
    color: '#00ccff',
    bgColor: 'rgba(0, 212, 255, 0.15)',
    borderColor: 'rgba(0, 212, 255, 0.3)',
    description: 'Versatile, beginner-friendly language for web, data science, AI, and automation.',
    lessons: [
      { title: 'Introduction to Python', summary: 'What is Python, why use it, and writing your first print statement.' },
      { title: 'Variables & Data Types', summary: 'Learn about strings, integers, floats, booleans, and type casting.' },
      { title: 'Control Flow', summary: 'Master if/elif/else statements and conditional logic.' },
      { title: 'Loops & Iteration', summary: 'For loops, while loops, break, continue, and comprehensions.' },
      { title: 'Functions', summary: 'Defining functions, parameters, return values, and scope.' },
      { title: 'Data Structures', summary: 'Lists, tuples, dictionaries, sets, and their methods.' },
      { title: 'OOP Basics', summary: 'Classes, objects, inheritance, and encapsulation in Python.' },
      { title: 'File I/O & Modules', summary: 'Reading/writing files, importing modules, and packages.' }
    ],
    topics: ['variables', 'data types', 'loops', 'functions', 'OOP', 'lists', 'dictionaries', 'file handling'],
    practiceQuestions: [
      // Lesson 0: Introduction to Python
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print the message "Hello Python" to the console.',
        starterCode: '',
        solution: 'print("Hello Python")',
        explanation: 'The `print()` function is used to output text to the screen.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Add a comment that says "My first code".',
        starterCode: '',
        solution: '# My first code',
        explanation: 'Comments in Python start with a # and are ignored by the computer.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Create a variable named `status` and set it to the word "Ready".',
        starterCode: '',
        solution: 'status = "Ready"',
        explanation: 'Variables are used to store data. You don\'t need to declare a type in Python.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print the value of the variable `status`.',
        starterCode: 'status = "Ready"\n',
        solution: 'print(status)',
        explanation: 'To see what\'s inside a variable, just pass its name to the print function.'
      },
      // Lesson 1: Variables & Data Types
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Assign the float value 3.14 to a variable named `pi`.',
        starterCode: '',
        solution: 'pi = 3.14',
        explanation: 'Variables are created via assignment without type declaration.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Convert the string "100" to an integer and store it in `val`.',
        starterCode: 's = "100"\nval = ',
        solution: 'int(s)',
        explanation: '`int()` is used for explicit type casting to integers.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Use an F-string to format: "Score: {pts}%" using `pts = 95`.',
        starterCode: 'pts = 95\nmsg = ',
        solution: 'f"Score: {pts}%"',
        explanation: 'F-strings enable powerful and readable string interpolation.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Store the non-value `None` in a variable named `status`.',
        starterCode: '',
        solution: 'status = None',
        explanation: '`None` represents the absence of a value or a null pointer.'
      },
      // Lesson 2: Control Flow
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write an `if` statement checking if `age` is 18 or older.',
        starterCode: 'age = 20\n',
        solution: 'if age >= 18:',
        explanation: 'Use `>=` for "greater than or equal to" comparisons.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Return "Yes" if `valid` is True, else "No" using a ternary.',
        starterCode: 'valid = True\nans = ',
        solution: '"Yes" if valid else "No"',
        explanation: 'Python ternaries follow the `[val] if [cond] else [default]` pattern.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Check if `x` is between 1 and 10 (inclusive) using `and`.',
        starterCode: 'if ',
        solution: 'x >= 1 and x <= 10:',
        explanation: 'Logical `and` combines two boolean conditions.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write a `match` case for the value "ADMIN" calling `log()`.',
        starterCode: 'match role:\n    ',
        solution: 'case "ADMIN": log()',
        explanation: 'The `match` statement provides structural pattern matching.'
      },
      // Lesson 3: Loops & Iteration
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Iterate from 0 to 4 using a `for` loop and `range`.',
        starterCode: '',
        solution: 'for i in range(5):',
        explanation: '`range(5)` generates numbers from 0 up to (but not including) 5.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Use `enumerate` to loop through `items` getting index and value.',
        starterCode: 'items = ["a", "b"]\n',
        solution: 'for i, v in enumerate(items):',
        explanation: '`enumerate()` adds a counter to an iterable.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Create a list of squares of `[1, 2, 3]` using list comprehension.',
        starterCode: 'nums = [1, 2, 3]\nsq = ',
        solution: '[n**2 for n in nums]',
        explanation: 'List comprehensions provide a concise syntax for mapping.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Write a `while` loop that runs while `count` is less than 5.',
        starterCode: 'count = 0\n',
        solution: 'while count < 5:',
        explanation: '`while` loops repeat as long as a condition remains True.'
      },
      // Lesson 4: Functions
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a function `add` that returns the sum of `a` and `b`.',
        starterCode: '',
        solution: 'def add(a, b): return a + b',
        explanation: 'Functions are defined with `def` and use `return` for output.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Add a type hint to `name` as a string in `def greet(name):`.',
        starterCode: 'def greet(',
        solution: 'name: str):',
        explanation: 'Type hints improve code documentation and static analysis.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a lambda that multiplies `x` by 10.',
        starterCode: 'f = ',
        solution: 'lambda x: x * 10',
        explanation: 'Lambdas are anonymous, one-line functions.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Write a function header that accepts arbitrary positional arguments.',
        starterCode: 'def func(',
        solution: '*args):',
        explanation: '`*args` collects extra positional arguments into a tuple.'
      },
      // Lesson 5: Data Structures
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Get the second and third items from `list` using slicing.',
        starterCode: 'data = [0, 1, 2, 3, 4]\nval = ',
        solution: 'data[1:3]',
        explanation: 'Slicing `[1:3]` extracts indices 1 and 2.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Safely get the "id" from `vault` using `.get()`.',
        starterCode: 'vault = {"id": 1}\nres = ',
        solution: 'vault.get("id")',
        explanation: '`.get()` prevents errors if a key is missing from a dictionary.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Unpack `(1, 2)` into variables `x` and `y`.',
        starterCode: 'coords = (1, 2)\n',
        solution: 'x, y = coords',
        explanation: 'Unpacking assigns iterable values to multiple variables.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Find the intersection of sets `s1` and `s2`.',
        starterCode: 's1 = {1, 2}; s2 = {2, 3}\nres = ',
        solution: 's1.intersection(s2)',
        explanation: '`intersection()` returns common elements between sets.'
      },
      // Lesson 6: OOP Basics
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Initialize `self.name` in a class `__init__` method.',
        starterCode: 'def __init__(self, name):\n    ',
        solution: 'self.name = name',
        explanation: '`__init__` is the constructor for initializing object state.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Define a class `Cat` that inherits from `Animal`.',
        starterCode: '',
        solution: 'class Cat(Animal):',
        explanation: 'Inheritance is defined by putting the parent in parentheses.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Mark a balance attribute as private using double underscores.',
        starterCode: 'def __init__(self, bal):\n    ',
        solution: 'self.__balance = bal',
        explanation: '`__` prefix invokes name mangling for pseudo-private attributes.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Call the parent constructor from a subclass using `super()`.',
        starterCode: 'def __init__(self):\n    ',
        solution: 'super().__init__()',
        explanation: '`super()` provides access to parent class methods.'
      },
      // Lesson 7: File I/O & Modules
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Open "app.log" for appending using a context manager.',
        starterCode: 'with ',
        solution: 'open("app.log", "a") as f:',
        explanation: '`with` ensures the file is closed correctly after use.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Check if folder "data" exists using `os.path.exists`.',
        starterCode: 'import os\nif ',
        solution: 'os.path.exists("data"):',
        explanation: 'The `os` module provides operating system interface tools.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Convert the `user` dict to a JSON string using `json.dumps`.',
        starterCode: 'import json\nuser = {"id": 1}\njs = ',
        solution: 'json.dumps(user)',
        explanation: '`json.dumps()` serializes a Python object to JSON format.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Import the `sqrt` function specifically from the `math` module.',
        starterCode: '',
        solution: 'from math import sqrt',
        explanation: '`from...import` allows using specific functions without the prefix.'
      }
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2.5 2.5h19v19h-19v-19zm10.73 14.28c.11.41.34.78.69 1.11.34.33.82.49 1.45.49.54 0 .97-.13 1.28-.4.32-.26.47-.63.47-1.12 0-.27-.08-.5-.23-.68-.15-.19-.38-.36-.68-.52-.3-.15-.81-.32-1.52-.52-1.03-.29-1.78-.65-2.27-1.08-.49-.44-.73-1.02-.73-1.75 0-.74.31-1.37.93-1.88.62-.51 1.46-.77 2.52-.77 1.12 0 1.96.26 2.53.78.58.52.92 1.25 1.05 2.21l-2.07.28c-.06-.5-.22-.9-.49-1.22-.27-.31-.69-.47-1.27-.47-.51 0-.91.1-1.21.32-.3.22-.45.52-.45.9 0 .23.07.41.21.56.14.15.34.29.59.41.26.11.75.26 1.47.45 1.05.28 1.83.65 2.33 1.11.5.46.75 1.1.75 1.93 0 .76-.32 1.42-.96 1.99-.63.56-1.54.85-2.71.85-1.22 0-2.17-.3-2.85-.92-.68-.61-1.07-1.46-1.17-2.54l2.16-.25zm-6.17-1.62c.16.89.59 1.54 1.29 1.93.69.39 1.52.59 2.49.59 1 0 1.77-.2 2.3-.59.54-.39.81-1.02.81-1.89v-6.9h2.24v7.05c0 1.41-.44 2.52-1.33 3.32-.89.8-2.16 1.2-3.82 1.2-1.56 0-2.83-.35-3.81-1.06-.98-.7-1.58-1.72-1.8-3.05l1.63-.6z"/></svg>',
    color: '#ffff00',
    bgColor: 'rgba(255, 255, 0, 0.15)',
    borderColor: 'rgba(255, 255, 0, 0.3)',
    description: 'The language of the web — power interactive websites, servers, and full-stack apps.',
    lessons: [
      { title: 'JavaScript Fundamentals', summary: 'The world of JS, console logging, and basic syntax rules.' },
      { title: 'Functions & Scope', summary: 'Function declarations, expressions, arrow functions, and closures.' },
      { title: 'DOM Manipulation', summary: 'Selecting elements, event handling, and modifying the DOM.' },
      { title: 'Arrays & Objects', summary: 'Array methods, object destructuring, spread operator.' },
      { title: 'Async JavaScript', summary: 'Callbacks, Promises, async/await, and fetch API.' },
      { title: 'ES6+ Features', summary: 'Template literals, modules, classes, and modern syntax.' },
      { title: 'Error Handling', summary: 'Try/catch, custom errors, and debugging techniques.' },
      { title: 'Web APIs & Storage', summary: 'LocalStorage, sessionStorage, and essential Web APIs.' }
    ],
    topics: ['variables', 'functions', 'DOM', 'arrays', 'promises', 'async/await', 'ES6', 'closures'],
    practiceQuestions: [
      // Lesson 0: JavaScript Fundamentals
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Log the message "Hello JS" to the console.',
        starterCode: '',
        solution: 'console.log("Hello JS");',
        explanation: '`console.log()` is how we print messages to the web console.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Write a single-line comment that says "Running script".',
        starterCode: '',
        solution: '// Running script',
        explanation: 'Comments in JS start with // and help explain your code.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Create a variable named `user` and set it to "Admin" using `let`.',
        starterCode: '',
        solution: 'let user = "Admin";',
        explanation: '`let` allows you to create a variable that can change later.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Display the value of `user` using console log.',
        starterCode: 'let user = "Admin";\n',
        solution: 'console.log(user);',
        explanation: 'You can pass variable names to log to see their stored values.'
      },
      // Lesson 1: Functions & Scope
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Write an arrow function `double` that multiplies `n` by 2.',
        starterCode: 'const double = ',
        solution: 'n => n * 2',
        explanation: 'Arrow functions provide a concise syntax for small functions.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Create a closure where `inner` returns an `outer` variable `x`.',
        starterCode: 'function outer(x) {\n    return function inner() {\n        ',
        solution: 'return x;',
        explanation: 'Closures retain access to their lexical environment.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Define a function with a default parameter `msg = "Hello"`.',
        starterCode: 'function log(',
        solution: 'msg = "Hello") {}',
        explanation: 'Default parameters provide values if none are passed.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Use the rest operator to collect all arguments into `data`.',
        starterCode: 'function process(',
        solution: '...data) {}',
        explanation: 'The rest operator `...` collects values into an array.'
      },
      // Lesson 2: DOM Manipulation
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Select the first element with the class "glow-btn".',
        starterCode: 'const btn = ',
        solution: 'document.querySelector(".glow-btn")',
        explanation: '`querySelector` finds the first match using CSS selectors.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Add the class "active" to a DOM element `el`.',
        starterCode: 'el.',
        solution: 'classList.add("active")',
        explanation: '`classList.add` is the modern way to manipulate CSS classes.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Add a "click" event listener to the `window` object.',
        starterCode: 'window.',
        solution: 'addEventListener("click", () => {})',
        explanation: 'Listeners attach specific logic to browser events.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Set the `textContent` of `el` to "Processing...".',
        starterCode: 'el.',
        solution: 'textContent = "Processing..."',
        explanation: '`textContent` updates the raw text inside an element.'
      },
      // Lesson 3: Arrays & Objects
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Map an array of `nums` to their squares.',
        starterCode: 'const nums = [1, 2];\nconst sq = ',
        solution: 'nums.map(n => n * n)',
        explanation: '`.map()` creates a new array by transforming each element.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Destructure `name` from the object `user = { name: "V" }`.',
        starterCode: 'const user = { name: "V" };\nconst { ',
        solution: 'name } = user',
        explanation: 'Destructuring unpacks object properties into variables.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Filter `nums` to only include values greater than 50.',
        starterCode: 'const nums = [10, 60];\nconst big = ',
        solution: 'nums.filter(n => n > 50)',
        explanation: '`.filter()` creates a subset based on a condition.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Merge two arrays `a1` and `a2` using the spread operator.',
        starterCode: 'const a1 = [1]; const a2 = [2];\nconst res = ',
        solution: '[...a1, ...a2]',
        explanation: 'Spread `...` expands array elements into a new sequence.'
      },
      // Lesson 4: Async JavaScript
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Await a `fetch` call to "/api/status".',
        starterCode: 'async function check() {\n    const res = ',
        solution: 'await fetch("/api/status")',
        explanation: '`await` pauses execution until the Promise resolves.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Create a Promise that resolves with "Success".',
        starterCode: 'const p = ',
        solution: 'new Promise(res => res("Success"))',
        explanation: 'The Promise constructor handles async logic flow.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Use `Promise.all` to wait for an array of `tasks`.',
        starterCode: 'const results = ',
        solution: 'await Promise.all(tasks)',
        explanation: '`Promise.all` executes multiple async tasks in parallel.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Parse a fetch response `res` as JSON.',
        starterCode: 'const data = ',
        solution: 'await res.json()',
        explanation: '`.json()` is an async method to read the message body.'
      },
      // Lesson 5: ES6+ Features
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Define a class `User` that extends `Entity`.',
        starterCode: 'class ',
        solution: 'User extends Entity {}',
        explanation: '`extends` establishes prototypal inheritance in JS.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Use optional chaining to safely access `user.profile.bio`.',
        starterCode: 'const bio = ',
        solution: 'user?.profile?.bio',
        explanation: 'Optional chaining `?.` prevents errors on null/undefined.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Export a constant `config` from a module script.',
        starterCode: 'const config = {};\n',
        solution: 'export { config }',
        explanation: '`export` makes values available to other modules.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Call a parent method `load` using `super` inside a class.',
        starterCode: 'constructor() {\n    ',
        solution: 'super.load()',
        explanation: '`super` accesses the prototype of the parent class.'
      },
      // Lesson 6: Error Handling
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Write a `try...catch` block that logs the `error.message`.',
        starterCode: 'try { run() } ',
        solution: 'catch(error) { console.log(error.message) }',
        explanation: 'Catch blocks intercept errors thrown in the try block.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Throw a new `Error` with the message "Invalid Input".',
        starterCode: '',
        solution: 'throw new Error("Invalid Input");',
        explanation: '`throw` creates a custom runtime exception.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Add a `finally` block to code that closes a `connection`.',
        starterCode: 'try {} catch {} ',
        solution: 'finally { connection.close() }',
        explanation: 'The `finally` block runs regardless of success or failure.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Define a custom error class `AuthError` extending `Error`.',
        starterCode: 'class ',
        solution: 'AuthError extends Error {}',
        explanation: 'Custom error classes allow for specific error categorization.'
      },
      // Lesson 7: Web APIs & Storage
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Store the string "Dark" in localStorage under "theme".',
        starterCode: 'localStorage.',
        solution: 'setItem("theme", "Dark")',
        explanation: '`setItem` persists data across browser sessions.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Parse a JSON string `json_str` back into an object.',
        starterCode: 'const obj = ',
        solution: 'JSON.parse(json_str)',
        explanation: '`JSON.parse` converts strings to usable JS objects.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Get a URL parameter "id" using `URLSearchParams`.',
        starterCode: 'const params = new URLSearchParams(window.location.search);\nconst id = ',
        solution: 'params.get("id")',
        explanation: '`URLSearchParams` makes parsing queries effortless.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Remove the item "temp_session" from `sessionStorage`.',
        starterCode: 'sessionStorage.',
        solution: 'removeItem("temp_session")',
        explanation: '`removeItem` deletes specific keys from storage.'
      }
    ]
  },
  {
    id: 'java',
    name: 'Java',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.44 2.1c.42.02.84.08 1.25.18h.01c1.3.33 2.15 1.22 2.89 2.3.92 1.35 1.54 2.94 2.14 4.5.3 1.02.59 2.06.87 3.09.28.82.52 1.63.74 2.44.17.65.23 1.34.1 2.01-.13.68-.46 1.29-.9 1.81-.66.8-1.57 1.31-2.56 1.53M9.6 4.31c.91.07 1.81.33 2.6.82.78.52 1.4 1.28 1.9 2.09.68 1.1.95 2.4 1.34 3.65.29.98.53 1.96.84 2.92.3.69.64 1.37.94 2.07.25.68.21 1.45-.19 2.07-.46.74-1.22 1.2-2.05 1.42M14.6 21c-2.43.5-4.99.39-7.46-.24a7.84 7.84 0 0 1-5.71-5.61c.64-.13 1.31-.19 1.96-.28.08-.01.17-.03.26-.06.77-.28 1.42-.81 1.92-1.46.22 2.84 1.96 5.37 4.6 6.55zM6.91 3.51c.36.03.73.1 1.09.21.72.19 1.36.6 1.88 1.16.65.73.96 1.68 1.36 2.61.32.74.63 1.47.88 2.23.23.63.4 1.28.6 1.91.24.63.46 1.25.66 1.89.28.84.44 1.76.2 2.62M5.18 5.4c.16 0 .33.02.49.05.54.12 1.02.41 1.38.82.49.55.8 1.24 1.12 1.91.29.61.54 1.23.77 1.86.19.52.32 1.06.49 1.58.21.58.37 1.16.53 1.76.23.76.35 1.58.15 2.35M6.6 2C6.16 2 5.71 2.07 5.28 2.19L2 3.19v2.1l1.63-.5c.89-.28 1.85-.35 2.76-.17M4.4 7a2 2 0 0 0-1.81 1.1c-.26.54-.25 1.16-.01 1.68v.02c.24.5.64.91 1.13 1.16l2.09 1V9.9L5.8 9.2A2 2 0 0 1 4.4 7M2 12.8a2 2 0 0 0-1.23 2.17c.1.59.43 1.12.92 1.46l.03.02c.48.33 1.07.45 1.64.33l2.25-.5v-2.04l-1.85.4a2 2 0 0 1-1.76-.04z"/></svg>',
    color: '#ff9900',
    bgColor: 'rgba(255, 153, 0, 0.15)',
    borderColor: 'rgba(255, 153, 0, 0.3)',
    description: 'Enterprise-grade language for Android, web applications, and large-scale systems.',
    lessons: [
      { title: 'Java Basics', summary: 'JVM architecture, compilation, and the foundational program structure.' },
      { title: 'Data Types & Operators', summary: 'Strict typing, primitive vs wrapper classes, and memory efficiency.' },
      { title: 'Control Structures', summary: 'Decision making, modern switch expressions, and loop patterns.' },
      { title: 'Object-Oriented Programming', summary: 'State encapsulation, constructors, and static class members.' },
      { title: 'Inheritance & Polymorphism', summary: 'Hierarchical design, interfaces, and dynamic method dispatch.' },
      { title: 'Collections Framework', summary: 'High-performance data structures and functional stream processing.' },
      { title: 'Exception Handling', summary: 'Try-catch strategies, checked exceptions, and resource management.' },
      { title: 'Advanced Streams & I/O', summary: 'File NIO, Optionals, and parallel data operations.' }
    ],
    topics: ['JVM', 'OOP', 'Inheritance', 'Collections', 'Exceptions', 'Streams', 'NIO'],
    practiceQuestions: [
      // Lesson 0: Java Basics
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Write the main method signature for a Java class.',
        starterCode: 'public static ',
        solution: 'void main(String[] args)',
        explanation: 'The main method is the entry point for Java applications.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Import the Scanner class from java.util.',
        starterCode: '',
        solution: 'import java.util.Scanner;',
        explanation: 'Scanner is used for reading user input from the console.'
      },
      // Lesson 0: Introduction to Java
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print "Hello Java" using System.out.println.',
        starterCode: 'public class Main {\n    public static void main(String[] args) {\n        // code here\n    }\n}',
        solution: 'System.out.println("Hello Java");',
        explanation: 'Every message in Java must be printed using `System.out.println()`.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Add a comment that says "Starting Java".',
        starterCode: 'public class Main {\n    public static void main(String[] args) {\n        // code here\n    }\n}',
        solution: '// Starting Java',
        explanation: 'Single-line comments in Java start with `//`.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Create an integer variable named `year` and set it to 2024.',
        starterCode: 'public class Main {\n    public static void main(String[] args) {\n        // code here\n    }\n}',
        solution: 'int year = 2024;',
        explanation: 'Java is "Strongly Typed", so we must specify `int` for whole numbers.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print the value of the variable `year`.',
        starterCode: 'public class Main {\n    public static void main(String[] args) {\n        int year = 2024;\n        // code here\n    }\n}',
        solution: 'System.out.println(year);',
        explanation: 'Pass the variable name to the println function to see its value.'
      },
      // Lesson 1: Data Types & Operators
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Declare a long variable named "debt" and set it to 5000.',
        starterCode: '',
        solution: 'long debt = 5000L;',
        explanation: 'Longs use the L suffix for literal values.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Cast a double "d" to an integer "i".',
        starterCode: 'double d = 10.5;\nint i = ',
        solution: '(int) d;',
        explanation: 'Narrowing casting requires an explicit type in parentheses.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Compare two strings s1 and s2 for content equality.',
        starterCode: 'boolean match = ',
        solution: 's1.equals(s2)',
        explanation: '.equals() compares content, while == compares references.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Use shorthand to add 10 to variable "balance".',
        starterCode: 'balance ',
        solution: '+= 10;',
        explanation: '+= is a compound assignment operator.'
      },
      // Lesson 2: Control Structures
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write a for-each loop header for a list of Integers "nums".',
        starterCode: 'for (',
        solution: 'Integer n : nums)',
        explanation: 'Enhanced for-loops are the standard for collection iteration.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write a while loop condition to run while "isRunning" is true.',
        starterCode: 'while (',
        solution: 'isRunning)',
        explanation: 'The while loop repeats as long as the condition is met.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Use a ternary to set "status" to "OK" if "val" is 200.',
        starterCode: 'String status = ',
        solution: 'val == 200 ? "OK" : "Error";',
        explanation: 'Ternaries provide a concise if-else alternative.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write the default case for a switch statement.',
        starterCode: '',
        solution: 'default:',
        explanation: 'Default handlescases not explicitly matched in the switch.'
      },
      // Lesson 3: Object-Oriented Programming
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Define a constructor for class "Node" taking "id".',
        starterCode: 'public Node(String id) {\n    ',
        solution: 'this.id = id;',
        explanation: 'this resolves ambiguity between parameters and fields.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Declare a static integer "count" initialized to 0.',
        starterCode: 'public ',
        solution: 'static int count = 0;',
        explanation: 'Static variables are shared across all instances.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Mark a field "secret" so it is only visible in its class.',
        starterCode: '',
        solution: 'private String secret;',
        explanation: 'Private encapsulation protects internal state.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Access a class-level constant "MAX" from class "Auth".',
        starterCode: 'int m = ',
        solution: 'Auth.MAX;',
        explanation: 'Static members are accessed via the class name.'
      },
      // Lesson 4: Inheritance & Polymorphism
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Make class "Manager" inherit from "Employee".',
        starterCode: 'class Manager ',
        solution: 'extends Employee',
        explanation: 'extends establishes a parent-child relationship.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Override a parent method "run" from the child class.',
        starterCode: '@Override\npublic void run() {\n    ',
        solution: 'super.run();',
        explanation: 'super calls the method in the immediate parent class.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define an interface "Plug" with a method "connect".',
        starterCode: 'interface Plug {\n    ',
        solution: 'void connect();',
        explanation: 'Interfaces define contracts for behavior.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Mark a class so it cannot be instantiated.',
        starterCode: 'public ',
        solution: 'abstract class Base {}',
        explanation: 'Abstract classes are blueprint templates.'
      },
      // Lesson 5: Collections Framework
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Create an ArrayList for storing Strings.',
        starterCode: 'List<String> list = ',
        solution: 'new ArrayList<>();',
        explanation: 'ArrayList provides a dynamic array implementation.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Add the value "Data" to a list named "bucket".',
        starterCode: 'bucket.',
        solution: 'add("Data");',
        explanation: 'add() appends elements to the collection.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Convert a stream to a List using collectors.',
        starterCode: 'list.stream().',
        solution: 'collect(Collectors.toList())',
        explanation: 'Collectors transform stream data back into collections.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Get a value from a HashMap "map" using key "id".',
        starterCode: 'int val = ',
        solution: 'map.get("id");',
        explanation: 'get() retrieves values associated with specific keys.'
      },
      // Lesson 6: Exception Handling
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Catch a specific ArithmeticException "e".',
        starterCode: 'try { int i = 1/0; } ',
        solution: 'catch (ArithmeticException e) {}',
        explanation: 'Catch blocks handle runtime failures specifically.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Throw a new Exception with message "Failure".',
        starterCode: '',
        solution: 'throw new Exception("Failure");',
        explanation: 'throw manually triggers an error state.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Declare that a method might throw an IOException.',
        starterCode: 'public void load() ',
        solution: 'throws IOException {}',
        explanation: 'throws in signature delegates error handling to caller.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Add a block that runs even if an error occurs.',
        starterCode: 'try {} catch(Exception e) {} ',
        solution: 'finally {}',
        explanation: 'finally blocks are for guaranteed cleanup.'
      },
      // Lesson 7: Advanced Streams & I/O
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Create an Optional containing "Active".',
        starterCode: 'Optional<String> o = ',
        solution: 'Optional.of("Active");',
        explanation: 'Optionals represent data that may or may not exist.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Read all lines from a Path "p" as a List.',
        starterCode: 'List<String> lines = ',
        solution: 'Files.readAllLines(p);',
        explanation: 'Files.readAllLines is a simple NIO utility for I/O.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Check if an optional "opt" is present.',
        starterCode: 'if (',
        solution: 'opt.isPresent())',
        explanation: 'isPresent() verifies the container is not empty.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Run a stream in parallel for multi-core processing.',
        starterCode: 'list.',
        solution: 'parallelStream()',
        explanation: 'parallelStream enables concurrent data processing.'
      }
    ]
  },
  {
    id: 'cpp',
    name: 'C++',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9v-2H7v-2h2V9h2v2h2v2h-2v2zm6 0h-2v-2h-2v-2h2V9h2v2h2v2h-2v2z"/></svg>',
    color: '#007fff',
    bgColor: 'rgba(0, 127, 255, 0.15)',
    borderColor: 'rgba(0, 127, 255, 0.3)',
    description: 'High-performance language for game engines, systems programming, and competitive coding.',
    lessons: [
      { title: 'Introduction to C++', summary: 'Compilers (g++), standard I/O (cin/cout), and the anatomy of a C++ program.' },
      { title: 'Variables & Memory', summary: 'Primitive types, Pointers, References, and deep-dive memory management.' },
      { title: 'Control Flow & Loops', summary: 'Branching logic, modern switch statements, and efficient iteration patterns.' },
      { title: 'Functions & Overloading', summary: 'Function signatures, overloading, default arguments, and inline optimization.' },
      { title: 'Object-Oriented C++', summary: 'Classes, access control, constructors, and the Rule of Three/Five.' },
      { title: 'Inheritance & STL', summary: 'Polymorphism, virtual functions, and the Standard Template Library containers.' },
      { title: 'Templates & Generics', summary: 'Generic programming with templates (T) and the power of metaprogramming.' },
      { title: 'Modern C++ Features', summary: 'Smart pointers, Lambda expressions, and concurrency with Threads.' }
    ],
    topics: ['Pointers', 'STL', 'Templates', 'Memory', 'OOP', 'Smart Pointers', 'Concurrency'],
    practiceQuestions: [
      // Lesson 0: Introduction to C++
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print "Hello C++" using std::cout.',
        starterCode: '#include <iostream>\n\nint main() {\n    // code here\n    return 0;\n}',
        solution: 'std::cout << "Hello C++";',
        explanation: '`std::cout` is the standard output stream in C++.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Add a comment that says "First C++ app".',
        starterCode: '#include <iostream>\n\nint main() {\n    // code here\n    return 0;\n}',
        solution: '// First C++ app',
        explanation: 'Like many languages, C++ uses `//` for comments.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Create an integer variable `level` and set it to 1.',
        starterCode: '#include <iostream>\n\nint main() {\n    // code here\n    return 0;\n}',
        solution: 'int level = 1;',
        explanation: 'We use `int` to store whole numbers in C++.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print the value of the variable `level`.',
        starterCode: '#include <iostream>\n\nint main() {\n    int level = 1;\n    // code here\n    return 0;\n}',
        solution: 'std::cout << level;',
        explanation: 'You can "push" a variable to cout to display its value.'
      },
      // Lesson 1: Variables & Memory
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Declare a pointer "p" that points to an integer.',
        starterCode: '',
        solution: 'int* p;',
        explanation: 'Pointers store the memory addresses of other variables.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Get the memory address of "x" and store it in "ptr".',
        starterCode: 'int x = 10;\nint* ptr = ',
        solution: '&x;',
        explanation: 'The & operator retrieves the address of a variable.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Declare a reference "ref" to the integer "val".',
        starterCode: 'int val = 5;\n',
        solution: 'int& ref = val;',
        explanation: 'A reference is an alias for an existing variable.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Allocate a single integer on the heap using "new".',
        starterCode: 'int* p = ',
        solution: 'new int(10);',
        explanation: 'new allocates dynamic memory on the heap at runtime.'
      },
      // Lesson 2: Control Flow & Loops
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write a range-based for loop header for vector "v".',
        starterCode: 'for (',
        solution: 'int n : v)',
        explanation: 'Range-based for-loops simplify container iteration.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Check if "score" is between 0 and 100 inclusive.',
        starterCode: 'if (',
        solution: 'score >= 0 && score <= 100)',
        explanation: 'Logical AND (&&) combines Boolean expressions.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Break out of a loop if "found" becomes true.',
        starterCode: 'if (found) ',
        solution: 'break;',
        explanation: 'break immediately terminates the innermost loop.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write a switch statement case for the value 1.',
        starterCode: '',
        solution: 'case 1:',
        explanation: 'switch cases handle discrete integral values.'
      },
      // Lesson 3: Functions & Overloading
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Define an inline function "sq" that returns n*n.',
        starterCode: 'inline int sq(int n) {\n    ',
        solution: 'return n * n;',
        explanation: 'inline suggests the compiler replace the call with code.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Write a function prototype for "log" taking a string.',
        starterCode: '',
        solution: 'void log(string s);',
        explanation: 'Prototypes declare function signatures before definition.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Set a default value of 10 for parameter "mult".',
        starterCode: 'void calc(int n, int mult = ',
        solution: '10) {}',
        explanation: 'Default arguments allow calling functions with fewer params.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Overload "print" to take a double instead of an int.',
        starterCode: 'void print(int n) {}\n',
        solution: 'void print(double n) {}',
        explanation: 'Overloading allows same-named functions with different params.'
      },
      // Lesson 4: Object-Oriented C++
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a class "Bot" with a public section.',
        starterCode: 'class Bot {\n',
        solution: 'public:\n    Bot() {}',
        explanation: 'public members are accessible from outside the class.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a destructor for the class "Vault".',
        starterCode: 'class Vault {\n    ',
        solution: '~Vault() {}',
        explanation: 'Destructors clean up resources when an object is destroyed.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Use the "this" pointer to return the current object.',
        starterCode: 'Bot& sync() {\n    ',
        solution: 'return *this;',
        explanation: 'this is a pointer to the calling object instance.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Mark a member function "count" as constant.',
        starterCode: 'int count() ',
        solution: 'const { return 0; }',
        explanation: 'const methods cannot modify object members.'
      },
      // Lesson 5: Inheritance & STL
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Inherit "User" publicly from "Entity".',
        starterCode: 'class User : ',
        solution: 'public Entity {};',
        explanation: 'Public inheritance preserves access modifiers.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Declare a virtual function "render" in a base class.',
        starterCode: '',
        solution: 'virtual void render() = 0;',
        explanation: 'Virtual functions enable runtime polymorphism.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Create a vector to store integers named "data".',
        starterCode: 'std::',
        solution: 'vector<int> data;',
        explanation: 'vector is a dynamic array from the STL.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Push the value 50 to the end of vector "v".',
        starterCode: 'v.',
        solution: 'push_back(50);',
        explanation: 'push_back adds an element to the end of a vector.'
      },
      // Lesson 6: Templates & Generics
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Define a template function "max" for type T.',
        starterCode: 'template <',
        solution: 'typename T> T max(T a, T b) { return a; }',
        explanation: 'Templates allow writing generic code for any type.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Instantiate a template class "Stack" for doubles.',
        starterCode: 'Stack<',
        solution: 'double> myStack;',
        explanation: 'Template instantiation creates a specific type version.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Use "auto" to deduce the type of "iter".',
        starterCode: '',
        solution: 'auto iter = v.begin();',
        explanation: 'auto automatically deduces the type from initialization.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Specify a template parameter as a constant integer.',
        starterCode: 'template <',
        solution: 'int Size> class Buffer {};',
        explanation: 'Non-type template parameters can be integral constants.'
      },
      // Lesson 7: Modern C++ Features
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Create a shared_ptr for an integer.',
        starterCode: 'std::',
        solution: 'shared_ptr<int> p = make_shared<int>(10);',
        explanation: 'shared_ptr provides automated reference-counted memory.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Create a unique_ptr for type "Bot".',
        starterCode: 'auto p = std::',
        solution: 'unique_ptr<Bot>(new Bot());',
        explanation: 'unique_ptr manages an object with exclusive ownership.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Start a new thread running the function "task".',
        starterCode: 'std::',
        solution: 'thread t(task);',
        explanation: 'std::thread enables concurrent execution of functions.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Use a lambda to print "Hi" in a single line.',
        starterCode: 'auto f = []() { ',
        solution: 'cout << "Hi"; };',
        explanation: 'Lambdas are anonymous, inline function objects.'
      }
    ]
  },
  {
    id: 'c',
    name: 'C',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.42 15.08c-1.03.55-2.22.84-3.42.84-3.1 0-5.61-2.51-5.61-5.61s2.51-5.61 5.61-5.61c1.2 0 2.39.29 3.42.84l-.84 1.81c-.73-.42-1.55-.65-2.58-.65-2.1 0-3.81 1.71-3.81 3.81s1.71 3.81 3.81 3.81c1.03 0 1.85-.23 2.58-.65l.84 1.81z"/></svg>',
    color: '#00ffcc',
    bgColor: 'rgba(0, 255, 204, 0.15)',
    borderColor: 'rgba(0, 255, 204, 0.3)',
    description: 'The foundation of modern computing — a powerful, low-level language for systems and hardware.',
    lessons: [
      { title: 'Introduction to C', summary: 'The history of C, GCC compilation, and the anatomy of a minimal C program.' },
      { title: 'Data Types & Variables', summary: 'Exploring primitive types, format specifiers, and memory footprints.' },
      { title: 'Control Structures', summary: 'Branching logic and iterative cycles using standard C syntax.' },
      { title: 'Pointers & Memory', summary: 'The power of memory addresses, pointer arithmetic, and dereferencing.' },
      { title: 'Functions & Scope', summary: 'Declaration, definition, and the lifecycle of variables in memory.' },
      { title: 'Dynamic Memory', summary: 'Heap management using malloc, calloc, realloc, and the critical free().' },
      { title: 'Structs & Unions', summary: 'User-defined data types and memory-sharing structures (Unions).' },
      { title: 'File I/O & Preprocessor', summary: 'Stream handling (fopen) and the preliminary compilation stage.' }
    ],
    topics: ['Pointers', 'Memory', 'Structs', 'File I/O', 'Preprocessor', 'Dynamic Allocation'],
    practiceQuestions: [
      // Lesson 0: Introduction to C
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print "Hello C" using `printf`.',
        starterCode: '#include <stdio.h>\n\nint main() {\n    // code here\n    return 0;\n}',
        solution: 'printf("Hello C\\n");',
        explanation: '`printf` is used for formatted output to the console.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Add a comment that says "My first C program".',
        starterCode: '#include <stdio.h>\n\nint main() {\n    // code here\n    return 0;\n}',
        solution: '// My first C program',
        explanation: 'Single-line comments in C start with `//`.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Create an integer variable `age` and set it to 30.',
        starterCode: '#include <stdio.h>\n\nint main() {\n    // code here\n    return 0;\n}',
        solution: 'int age = 30;',
        explanation: '`int` is used to declare integer variables in C.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print the value of the variable `age`.',
        starterCode: '#include <stdio.h>\n\nint main() {\n    int age = 30;\n    // code here\n    return 0;\n}',
        solution: 'printf("%d\\n", age);',
        explanation: '`%d` is a format specifier for printing integers with `printf`.'
      },
      // Lesson 1: Data Types & Variables
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Declare a character variable "grade" and set it to "A".',
        starterCode: '',
        solution: "char grade = 'A';",
        explanation: 'Characters in C use single quotes.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Print an integer "x" using the correct format specifier.',
        starterCode: 'int x = 100;\nprintf("',
        solution: '%d", x);',
        explanation: '%d represents a signed decimal integer.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Find the size in bytes of a "double" using an operator.',
        starterCode: 'int size = ',
        solution: 'sizeof(double);',
        explanation: 'sizeof returns the memory footprint of a type or variable.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Declare a constant integer "MAX" set to 500.',
        starterCode: '',
        solution: 'const int MAX = 500;',
        explanation: 'const prevents the variable from being modified.'
      },
      // Lesson 2: Control Structures
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write a for loop header that runs from i=0 to i < 5.',
        starterCode: 'for (',
        solution: 'int i = 0; i < 5; i++)',
        explanation: 'C for-loops use three parts: init, condition, and increment.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Check if "val" is even using the modulo operator.',
        starterCode: 'if (',
        solution: 'val % 2 == 0)',
        explanation: '% returns the remainder of division.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write a while loop that runs as long as "active" is 1.',
        starterCode: 'while (',
        solution: 'active == 1)',
        explanation: 'In C, 1 represents true in boolean contexts.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Write an else-if clause for "score > 80".',
        starterCode: 'if (score > 90) {} ',
        solution: 'else if (score > 80) {}',
        explanation: 'else if adds further conditions to a branch.'
      },
      // Lesson 3: Pointers & Memory
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Declare a pointer "pp" to an integer pointer.',
        starterCode: 'int** ',
        solution: 'pp;',
        explanation: 'Pointers to pointers allow for multi-level indirection.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Get the value at a memory address stored in "ptr".',
        starterCode: 'int x = *',
        solution: 'ptr;',
        explanation: 'The * operator dereferences a pointer to get the value.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Initialize "ptr" to the address of variable "data".',
        starterCode: 'int* ptr = ',
        solution: '&data;',
        explanation: 'The address-of operator (&) points a pointer to a variable.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Move a pointer "p" to the next element in an array.',
        starterCode: '',
        solution: 'p++;',
        explanation: 'Pointer arithmetic shifts the address by the size of the type.'
      },
      // Lesson 4: Functions & Scope
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Write a function prototype for "add" taking two ints.',
        starterCode: 'int add(',
        solution: 'int a, int b);',
        explanation: 'Prototypes allow functions to be used before they are defined.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Mark a variable so it retains its value between calls.',
        starterCode: '',
        solution: 'static int count = 0;',
        explanation: 'Static variables in functions persist across execution calls.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Call the function "reset" and pass the address of "val".',
        starterCode: 'reset(',
        solution: '&val);',
        explanation: 'Passing an address allows a function to modify original data.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a function "quit" that returns nothing.',
        starterCode: '',
        solution: 'void quit() {}',
        explanation: 'void indicates a function does not return a value.'
      },
      // Lesson 5: Dynamic Memory
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Allocate 100 bytes on the heap using malloc.',
        starterCode: 'void* buf = ',
        solution: 'malloc(100);',
        explanation: 'malloc allocates a requested number of bytes on the heap.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Free memory pointed to by "node_ptr".',
        starterCode: '',
        solution: 'free(node_ptr);',
        explanation: 'Always free dynamic memory to prevent leaks.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Allocate 10 integers and clear the memory to zero.',
        starterCode: 'int* arr = ',
        solution: 'calloc(10, sizeof(int));',
        explanation: 'calloc clears memory after allocation.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Change the size of buffer "b" to 200 bytes.',
        starterCode: 'b = ',
        solution: 'realloc(b, 200);',
        explanation: 'realloc resizes an existing dynamic memory block.'
      },
      // Lesson 6: Structs & Unions
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Define a struct "Node" with an integer "id".',
        starterCode: 'struct Node {\n    ',
        solution: 'int id;\n};',
        explanation: 'Structs group different variables under a single name.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Access member "val" from a struct pointer "p".',
        starterCode: 'int x = p',
        solution: '->val;',
        explanation: 'The arrow operator (->) accesses members via pointers.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Create a type alias "byte" for "unsigned char".',
        starterCode: 'typedef ',
        solution: 'unsigned char byte;',
        explanation: 'typedef creates custom aliases for existing types.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Define a union "Data" with a float member "f".',
        starterCode: 'union Data {\n    ',
        solution: 'float f;\n};',
        explanation: 'Unions allow multiple members to share the same memory.'
      },
      // Lesson 7: File I/O & Preprocessor
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Open "log.txt" for writing using fopen.',
        starterCode: 'FILE* f = ',
        solution: 'fopen("log.txt", "w");',
        explanation: '"w" mode opens a file for writing (and truncates it).'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Define a macro "PI" as 3.1415.',
        starterCode: '#define ',
        solution: 'PI 3.1415',
        explanation: '#define creates simple symbolic constants.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Close the file stream "ptr".',
        starterCode: '',
        solution: 'fclose(ptr);',
        explanation: 'fclose releases system resources used by a file stream.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Check if variable "BUF" is defined in preprocessor.',
        starterCode: '#ifdef ',
        solution: 'BUF',
        explanation: '#ifdef checks for the existence of a macro.'
      }
    ]
  },
  {
    id: 'rust',
    name: 'Rust',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.09 1c-.8 0-1.44.62-1.44 1.39v.3a10.96 10.96 0 0 1-5.06-1.28c-.28-.16-.62-.16-.9 0a10.94 10.94 0 0 1-5.07 1.28v-.3C6.6 1.62 5.96 1 5.16 1c-.8 0-1.44.62-1.44 1.4v2.09c0 .54.33 1 .8 1.24v.2A10.6 10.6 0 0 0 1.21 11.2a1.36 1.36 0 0 0-1.12.89 1.4 1.4 0 0 0 .54 1.65l1.65.98a10.74 10.74 0 0 0 0 5.09l-1.65.98a1.37 1.37 0 0 0-.54 1.65 1.37 1.37 0 0 0 1.56.7l.03-.01a10.75 10.75 0 0 0 2.87 2.05v.2c-.47.24-.8.71-.8 1.25 0 .8.64 1.43 1.44 1.43.8 0 1.43-.63 1.43-1.4v-.86c1.6.49 3.28.49 4.88 0v.85c0 .78.64 1.4 1.43 1.4.8 0 1.44-.63 1.44-1.4v-.2c1.23-.49 2.18-1 2.89-1.99v-.02a1.37 1.37 0 0 0 1.65-.63 1.4 1.4 0 0 0-.54-1.65l-1.65-.98a10.74 10.74 0 0 0 0-5.09l1.65-.98a1.36 1.36 0 0 0 .54-1.65 1.34 1.34 0 0 0-1.18-.84 10.59 10.59 0 0 0-3.35-4.47v-.3c.47-.23.8-.71.8-1.25 0-.78-.63-1.4-1.42-1.4zM12 5.61A6.67 6.67 0 0 1 18.67 12a10.42 10.42 0 0 1-2 6A6.67 6.67 0 0 1 12 18.67 6.67 6.67 0 1 1 12 5.61z"/></svg>',
    color: '#ff003c',
    bgColor: 'rgba(255, 0, 60, 0.15)',
    borderColor: 'rgba(255, 0, 60, 0.3)',
    description: 'Memory-safe systems language with zero-cost abstractions and fearless concurrency.',
    lessons: [
      { title: 'Rust Fundamentals', summary: 'The Rust ecosystem, Cargo, variables, mutability, and foundational types.' },
      { title: 'Ownership & Borrowing', summary: 'Mastering the core of Rust: move semantics, references, and the borrow checker.' },
      { title: 'Enums & Pattern Matching', summary: 'Expressive data types with Variants, Match, and Option/Result paradigms.' },
      { title: 'Structs & Implementation', summary: 'Data modeling with Named/Tuple structs and method implementation blocks.' },
      { title: 'Traits & Generics', summary: 'Defining shared behavior (Traits) and writing highly reusable generic code.' },
      { title: 'Error Handling', summary: 'Safe failure management using Panic, Unwrap, and the powerful ? operator.' },
      { title: 'Lifetimes & Smart Pointers', summary: 'Explicit memory management with Lifetimes (\'a) and containers like Box/Rc.' },
      { title: 'Concurrency & Iterators', summary: 'Fearless concurrency with Threads/Arc and functional data pipelines.' }
    ],
    topics: ['Ownership', 'Borrowing', 'Lifetimes', 'Traits', 'Generics', 'Enums', 'Concurrency'],
    practiceQuestions: [
      // Lesson 0: Introduction to Rust
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print "Hello Rust" using println!.',
        starterCode: 'fn main() {\n    // code here\n}',
        solution: 'println!("Hello Rust");',
        explanation: 'Macros in Rust end with `!` (like `println!`).'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Add a comment that says "Safe code".',
        starterCode: 'fn main() {\n    // code here\n}',
        solution: '// Safe code',
        explanation: 'Rust uses standard `//` for comments.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Create a variable named `score` and set it to 50.',
        starterCode: 'fn main() {\n    // code here\n}',
        solution: 'let score = 50;',
        explanation: 'We use `let` to create variables in Rust.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print the value of the variable `score`.',
        starterCode: 'fn main() {\n    let score = 50;\n    // code here\n}',
        solution: 'println!("{}", score);',
        explanation: '`{}` is a placeholder for variables in Rust macro calls.'
      },
      // Lesson 1: Ownership & Borrowing
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Create a reference to String "s" named "r".',
        starterCode: 'let s = String::from("Hi");\nlet r = ',
        solution: '&s;',
        explanation: 'References (&) allow viewing data without taking ownership.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Clone the String "s1" into "s2" to avoid moving ownership.',
        starterCode: 'let s1 = String::from("A");\nlet s2 = ',
        solution: 's1.clone();',
        explanation: 'cloning creates a deep copy on the heap.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Create a mutable reference to "x" called "m".',
        starterCode: 'let mut x = 5;\nlet m = ',
        solution: '&mut x;',
        explanation: '&mut allows modifying the borrowed data.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Write the scope-end for "s" where it is dropped.',
        starterCode: '{ let s = 1; ',
        solution: '}',
        explanation: 'Rust automatically drops variables at the end of their scope block.'
      },
      // Lesson 2: Enums & Pattern Matching
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Define an enum "State" with "On" and "Off" variants.',
        starterCode: 'enum State {\n    ',
        solution: 'On, Off\n}',
        explanation: 'Enums categorize data into discrete, named variants.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Use a match arm to handle "Some(x)".',
        starterCode: 'match val {\n    ',
        solution: 'Some(x) => x,\n    None => 0\n}',
        explanation: 'Match expressions must handle every possible variant.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Return an Option with value 5.',
        starterCode: '',
        solution: 'Some(5)',
        explanation: 'Some is the variant of Option that contains data.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Use if-let to match "Some(3)".',
        starterCode: 'if let ',
        solution: 'Some(3) = val {}',
        explanation: 'if-let is sugar for matching a single specific variant.'
      },
      // Lesson 3: Structs & Implementation
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Define a struct "Point" with x and y fields (i32).',
        starterCode: 'struct Point {\n    ',
        solution: 'x: i32, y: i32\n}',
        explanation: 'Structs group related data into named properties.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Define an impl block for struct "User".',
        starterCode: '',
        solution: 'impl User {}',
        explanation: 'impl blocks house the methods for a specific type.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Write a method signature that takes a reference to self.',
        starterCode: 'fn login(',
        solution: '&self) {}',
        explanation: '&self indicates the method borrows the instance.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Define a tuple struct "Color" with three i32s.',
        starterCode: 'struct Color(',
        solution: 'i32, i32, i32);',
        explanation: 'Tuple structs have types but no named labels for fields.'
      },
      // Lesson 4: Traits & Generics
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a trait "Summary" with method "read".',
        starterCode: 'trait Summary {\n    ',
        solution: 'fn read(&self) -> String;',
        explanation: 'Traits define shared behavior interfaces.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a function "log" with generic type T.',
        starterCode: 'fn log<',
        solution: 'T>(item: T) {}',
        explanation: 'Generics allow functions to handle multiple types safely.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Constraint T to only types that implement "Display".',
        starterCode: 'fn print<T: ',
        solution: 'Display>(t: T) {}',
        explanation: 'Trait bounds restrict generic types to specific behaviors.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Implement trait "Speak" for struct "Dog".',
        starterCode: 'impl Speak ',
        solution: 'for Dog {}',
        explanation: 'use "for" in impl to connect a trait to a type.'
      },
      // Lesson 5: Error Handling
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Use the "?" operator to propagate an error.',
        starterCode: 'let val = func()',
        solution: '?;',
        explanation: 'The question mark operator extracts value or returns error.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Panic the program with message "CRASH".',
        starterCode: '',
        solution: 'panic!("CRASH");',
        explanation: 'panic! stops execution immediately on unrecoverable errors.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Unwrap an Option, panicking on None.',
        starterCode: 'val.',
        solution: 'unwrap();',
        explanation: 'unwrap() gets the value or panics if it is None.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Provide a default value "0" if Option is None.',
        starterCode: 'val.',
        solution: 'unwrap_or(0);',
        explanation: 'unwrap_or provides a safe fallback for Option/Result.'
      },
      // Lesson 6: Lifetimes & Smart Pointers
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Annotate a reference with lifetime "\'a".',
        starterCode: 'fn get<',
        solution: "'a>(s: &'a str) -> &'a str { s }",
        explanation: 'Lifetimes ensure references do not outlive their data.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Put an integer "5" in a Box on the heap.',
        starterCode: 'let b = ',
        solution: 'Box::new(5);',
        explanation: 'Box allocates a fixed-size value on the heap.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Create an Rc (Reference Counted) pointer to "v".',
        starterCode: 'let r = ',
        solution: 'Rc::new(v);',
        explanation: 'Rc enables multiple ownership of the same data.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Wrap a value in RefCell for interior mutability.',
        starterCode: 'let c = ',
        solution: 'RefCell::new(10);',
        explanation: 'RefCell allows mutating data even through immutable refs.'
      },
      // Lesson 7: Concurrency & Iterators
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Spawn a thread moving "v" into its closure.',
        starterCode: 'thread::spawn(',
        solution: 'move || { println!("{:?}", v); });',
        explanation: 'The move keyword transfers ownership to the thread.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Collect an iterator into a Vector.',
        starterCode: 'let v: Vec<i32> = iter.',
        solution: 'collect();',
        explanation: 'collect() transforms an iterator back into a collection.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Filter an iterator for values > 10.',
        starterCode: 'iter.',
        solution: 'filter(|x| *x > 10)',
        explanation: 'filter() is a functional adapter for stream processing.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Lock a Mutex "m" for safe access.',
        starterCode: 'let val = m.',
        solution: 'lock().unwrap();',
        explanation: 'lock() provides exclusive access to guarded data.'
      }
    ]
  },
  {
    id: 'go',
    name: 'Go',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.88 15.35c-2.45 0-4.59-1.39-5.59-3.46l2.12-.87c.6 1.25 1.83 2.1 3.29 2.1 2.05 0 3.73-1.68 3.73-3.73 0-2.05-1.68-3.73-3.73-3.73-1.35 0-2.52.75-3.15 1.87h1.49v2.23H7.47v-4.5h2.23v1.65c.95-1.29 2.45-2.12 4.18-2.12 2.89 0 5.25 2.36 5.25 5.25s-2.36 5.31-5.25 5.31z"/></svg>',
    color: '#00add8',
    bgColor: 'rgba(0, 173, 216, 0.15)',
    borderColor: 'rgba(0, 173, 216, 0.3)',
    description: 'Google\'s fast, concurrent language for cloud services, microservices, and DevOps tools.',
    lessons: [
      { title: 'Go Basics', summary: 'The Go workspace, package structure, imports, and building your first binary.' },
      { title: 'Types & Variables', summary: 'Static typing, short declarations (:=), zero values, and numeric limits.' },
      { title: 'Functions & Errors', summary: 'Multiple return values, named returns, and idiomatic error handling.' },
      { title: 'Control Flow', summary: 'Branching logic and the versatile "for" keyword for all iterative needs.' },
      { title: 'Structs & Methods', summary: 'Data grouping with Structs and behavioral extension via Receiver Functions.' },
      { title: 'Interfaces & Composition', summary: 'Implicit interface implementation (duck typing) and type embedding.' },
      { title: 'Goroutines & Channels', summary: 'High-performance concurrency using CSP-style message passing.' },
      { title: 'Standard Library & Tooling', summary: 'Utilizing "defer", "select", and internal testing frameworks.' }
    ],
    topics: ['Goroutines', 'Channels', 'Interfaces', 'Error Handling', 'Structs', 'Tooling'],
    practiceQuestions: [
      // Lesson 0: Introduction to Go
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print "Hello Go" using fmt.Println.',
        starterCode: 'package main\nimport "fmt"\n\nfunc main() {\n    // code here\n}',
        solution: 'fmt.Println("Hello Go")',
        explanation: '`fmt.Println` is the standard way to print output in Go.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Add a comment that says "Learning Go".',
        starterCode: 'package main\nimport "fmt"\n\nfunc main() {\n    // code here\n}',
        solution: '// Learning Go',
        explanation: 'Go uses `//` for single-line comments.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Create a variable named `count` and set it to 10.',
        starterCode: 'package main\nimport "fmt"\n\nfunc main() {\n    // code here\n}',
        solution: 'var count int = 10',
        explanation: 'We use `var` to declare variables with an explicit type.'
      },
      {
        lessonIndex: 0,
        type: 'coding',
        question: 'Print the value of the variable `count`.',
        starterCode: 'package main\nimport "fmt"\n\nfunc main() {\n    var count int = 10\n    // code here\n}',
        solution: 'fmt.Println(count)',
        explanation: 'Pass the variable name to fmt.Println to display it.'
      },
      // Lesson 1: Types & Variables
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Use short declaration to set "count" to 10.',
        starterCode: '',
        solution: 'count := 10',
        explanation: ':= infers the type of the variable from the value.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Declare a string variable "msg" without a value.',
        starterCode: 'var ',
        solution: 'msg string',
        explanation: 'Uninitialized variables in Go get their "zero value" (empty string for strings).'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Create a constant "Key" with value "A1".',
        starterCode: '',
        solution: 'const Key = "A1"',
        explanation: 'Constants are fixed values known at compile time.'
      },
      {
        lessonIndex: 1,
        type: 'coding',
        question: 'Cast integer "i" to a float64.',
        starterCode: 'var i int = 10;\nf := ',
        solution: 'float64(i)',
        explanation: 'Go requires explicit casting between numeric types.'
      },
      // Lesson 2: Functions & Errors
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Define a function "add" that returns an int.',
        starterCode: 'func add(a, b int) ',
        solution: 'int { return a + b }',
        explanation: 'The return type is specified after the parameters.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Return both a result "10" and nil error.',
        starterCode: 'return ',
        solution: '10, nil',
        explanation: 'Go functions often return multiple values (result, error).'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Check if error "err" occurred (is not nil).',
        starterCode: 'if ',
        solution: 'err != nil { return err }',
        explanation: 'Explicit error checking is the hallmark of Go code.'
      },
      {
        lessonIndex: 2,
        type: 'coding',
        question: 'Defer the closing of "file".',
        starterCode: '',
        solution: 'defer file.Close()',
        explanation: 'defer schedules a function call to run when the scope ends.'
      },
      // Lesson 3: Control Flow
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Write a for loop that runs 5 times.',
        starterCode: 'for i := 0; ',
        solution: 'i < 5; i++ {}',
        explanation: 'Go only has one loop keyword: for.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Iterate over slice "s" using range.',
        starterCode: 'for index, val := ',
        solution: 'range s {}',
        explanation: 'range iterates over slices, maps, and channels.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'A switch statement on "status".',
        starterCode: 'switch ',
        solution: 'status { case 1: return }',
        explanation: 'Switch provides clean multi-way branching.'
      },
      {
        lessonIndex: 3,
        type: 'coding',
        question: 'Write an infinite loop.',
        starterCode: '',
        solution: 'for {}',
        explanation: 'for without conditions creates an infinite loop.'
      },
      // Lesson 4: Structs & Methods
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Define a struct "Bot" with string "Name".',
        starterCode: 'type Bot struct {\n    ',
        solution: 'Name string\n}',
        explanation: 'Structs are collections of typed fields.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Add a method "Speak" to struct "Bot".',
        starterCode: 'func (b Bot) ',
        solution: 'Speak() {}',
        explanation: 'Receiver functions attach behavior to types.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Add a pointer receiver method to modify "b".',
        starterCode: 'func (b *Bot) ',
        solution: 'Rename(n string) { b.Name = n }',
        explanation: 'Pointer receivers (*Bot) allow modifying the original instance.'
      },
      {
        lessonIndex: 4,
        type: 'coding',
        question: 'Initialize Bot with Name "Z1".',
        starterCode: 'b := ',
        solution: 'Bot{Name: "Z1"}',
        explanation: 'Struct literals initialize fields by name.'
      },
      // Lesson 5: Interfaces & Composition
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Define interface "Coder" with method "Code".',
        starterCode: 'type Coder interface {\n    ',
        solution: 'Code() string\n}',
        explanation: 'Interfaces define behavioral contracts.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Define a function taking any type via empty interface.',
        starterCode: 'func Do(val ',
        solution: 'interface{}) {}',
        explanation: 'interface{} can hold any value (type-safe in modern Go).'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Embed struct "Base" into "User".',
        starterCode: 'type User struct {\n    ',
        solution: 'Base\n}',
        explanation: 'Embedding provides a form of composition/inheritance.'
      },
      {
        lessonIndex: 5,
        type: 'coding',
        question: 'Assert that "i" is a string.',
        starterCode: 's, ok := i.',
        solution: '(string)',
        explanation: 'Type assertions check the concrete type of an interface.'
      },
      // Lesson 6: Goroutines & Channels
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Launch the "process" function concurrently.',
        starterCode: '',
        solution: 'go process()',
        explanation: 'The go keyword starts a lightweight goroutine.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Make a channel for integers.',
        starterCode: 'ch := ',
        solution: 'make(chan int)',
        explanation: 'Channels facilitate communication between goroutines.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Send value 10 to channel "ch".',
        starterCode: '',
        solution: 'ch <- 10',
        explanation: 'The arrow indicates data flow into the channel.'
      },
      {
        lessonIndex: 6,
        type: 'coding',
        question: 'Receive value from channel "ch" into "v".',
        starterCode: '',
        solution: 'v := <-ch',
        explanation: 'Reading from a channel blocks until data is available.'
      },
      // Lesson 7: Standard Library & Tooling
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Use select to wait on multiple channels.',
        starterCode: 'select {\n    case msg := <-ch1: \n    ',
        solution: 'case msg := <-ch2:\n}',
        explanation: 'Select blocks until one of its cases is ready.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Format a string with "fmt.Sprintf".',
        starterCode: 's := ',
        solution: 'fmt.Sprintf("Code: %d", 10)',
        explanation: 'Sprintf returns a formatted string without printing.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Recover from a panic.',
        starterCode: 'defer func() { if r := ',
        solution: 'recover(); r != nil {} }',
        explanation: 'recover() regains control of a panicking goroutine.'
      },
      {
        lessonIndex: 7,
        type: 'coding',
        question: 'Create a buffered channel of size 2.',
        starterCode: 'ch := ',
        solution: 'make(chan int, 2)',
        explanation: 'Buffered channels don\'t block until the buffer is full.'
      }
    ]
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.33 15.22c-2.45 0-3.55-1.12-4.14-2.19l1.63-.98c.45.89 1.13 1.5 2.45 1.5 1.34 0 2.04-.6 2.04-1.4 0-1-.87-1.3-2.39-1.84-2.03-.73-3.23-1.67-3.23-3.32 0-1.83 1.4-3.14 3.68-3.14 1.94 0 3.05.85 3.74 1.87l-1.57 1.05c-.48-.75-1.13-1.15-2.13-1.15-1.07 0-1.74.55-1.74 1.25 0 .97.89 1.26 2.43 1.84 2.16.8 3.2 1.7 3.2 3.4 0 1.9-1.46 3.11-3.97 3.11zM7 8.35v1.8H9.3v7.05h2v-7.05h2.32v-1.8H7z"/></svg>',
    color: '#3178c6',
    bgColor: 'rgba(49, 120, 198, 0.15)',
    borderColor: 'rgba(49, 120, 198, 0.3)',
    description: 'JavaScript with types — catch errors at compile time and build robust applications.',
    lessons: [
      { title: 'TypeScript Basics', summary: 'The TS compiler (tsc), configuration, basic type annotations, and strict mode.' },
      { title: 'Interfaces & Objects', summary: 'Structural typing, interface definition, optional properties, and readonly modifiers.' },
      { title: 'Functions & Overloads', summary: 'Strictly typed parameters, return types, and function overloading patterns.' },
      { title: 'Generics & Reusability', summary: 'Writing type-agnostic code with Generics, constraints, and generic interfaces.' },
      { title: 'Advanced Types', summary: 'Mastering Union/Intersection types, Type Guards, and Literal types.' },
      { title: 'Utility Types', summary: 'Leveraging built-in helpers like Partial, Pick, Omit, and Record for rapid modeling.' },
      { title: 'Mapped & Conditional Types', summary: 'Dynamic type generation using keyof, typeof, and extends logic.' },
      { title: 'Modules & Decorators', summary: 'Organizing code with ES Modules and using Decorators for meta-programming.' }
    ],
    topics: ['Static Typing', 'Generics', 'Interfaces', 'Utility Types', 'Decorators', 'Structural Typing'],
    practiceQuestions: [
      // Lesson 0: Introduction to TypeScript
      { 
        lessonIndex: 0, 
        type: 'coding',
        question: 'Log "Hello TS" to the console.', 
        starterCode: '', 
        solution: 'console.log("Hello TS");', 
        explanation: 'TypeScript is compatible with console.log from JavaScript.' 
      },
      { 
        lessonIndex: 0, 
        type: 'coding',
        question: 'Add a comment that says "Strict typing".', 
        starterCode: '', 
        solution: '// Strict typing', 
        explanation: 'Comments are identical to JavaScript.' 
      },
      { 
        lessonIndex: 0, 
        type: 'coding',
        question: 'Create a string variable `user` and set it to "Member".', 
        starterCode: '', 
        solution: 'let user: string = "Member";', 
        explanation: 'In TS, we can specify types using `name: type`.' 
      },
      { 
        lessonIndex: 0, 
        type: 'coding',
        question: 'Display the value of `user` using console log.', 
        starterCode: 'let user: string = "Member";\n', 
        solution: 'console.log(user);', 
        explanation: 'Pass the variable name to log to see its value.' 
      },
      // Lesson 1: Interfaces & Objects
      { 
        lessonIndex: 1, 
        type: 'coding',
        question: 'Define interface "Point" with optional "z" coordinate.', 
        starterCode: 'interface Point {\n    x: number;\n    y: number;\n    ', 
        solution: 'z?: number;\n}', 
        explanation: 'Question marks denote optional properties.' 
      },
      { 
        lessonIndex: 1, 
        type: 'coding',
        question: 'Mark "id" in "User" as readonly.', 
        starterCode: 'interface User {\n    ', 
        solution: 'readonly id: string;\n}', 
        explanation: 'readonly prevents modification after initialization.' 
      },
      { 
        lessonIndex: 1, 
        type: 'coding',
        question: 'Define an index signature for string keys/values.', 
        starterCode: 'interface Dict {\n    ', 
        solution: '[key: string]: string;\n}', 
        explanation: 'Index signatures describe types for property keys.' 
      },
      { 
        lessonIndex: 1, 
        type: 'coding',
        question: 'Extend "Point" to create interface "Point3D".', 
        starterCode: 'interface Point3D ', 
        solution: 'extends Point { z: number; }', 
        explanation: 'The extends keyword allows copying properties from another interface.' 
      },
      // Lesson 2: Functions & Overloads
      { 
        lessonIndex: 2, 
        type: 'coding',
        question: 'Type a function that returns nothing.', 
        starterCode: 'function log(msg: string): ', 
        solution: 'void {}', 
        explanation: 'void indicates the function does not return a value.' 
      },
      { 
        lessonIndex: 2, 
        type: 'coding',
        question: 'Define a function type alias "Calc".', 
        starterCode: 'type Calc = ', 
        solution: '(a: number, b: number) => number;', 
        explanation: 'Types can describe function signatures.' 
      },
      { 
        lessonIndex: 2, 
        type: 'coding',
        question: 'Provide a default value for param "prefix".', 
        starterCode: 'function run(prefix', 
        solution: ': string = "LOG") {}', 
        explanation: 'Default parameters provide fallbacks if arguments are missing.' 
      },
      { 
        lessonIndex: 2, 
        type: 'coding',
        question: 'Write a rest parameter for "nums".', 
        starterCode: 'function sum(', 
        solution: '...nums: number[]) {}', 
        explanation: 'Rest parameters capture multiple arguments into an array.' 
      },
      // Lesson 3: Generics & Reusability
      { 
        lessonIndex: 3, 
        type: 'coding',
        question: 'Write a generic function "identity" for type T.', 
        starterCode: 'function identity<', 
        solution: 'T>(arg: T): T { return arg; }', 
        explanation: 'Generics allow components to work over a variety of types.' 
      },
      { 
        lessonIndex: 3, 
        type: 'coding',
        question: 'Constraint T to have a "length" property.', 
        starterCode: 'interface Arg { length: number; }\nfunction log<T ', 
        solution: 'extends Arg>(arg: T) {}', 
        explanation: 'Constraints restrict the types a generic can accept.' 
      },
      { 
        lessonIndex: 3, 
        type: 'coding',
        question: 'Create a generic interface "Box" for type T.', 
        starterCode: 'interface Box<', 
        solution: 'T> { contents: T; }', 
        explanation: 'Interfaces themselves can be generic.' 
      },
      { 
        lessonIndex: 3, 
        type: 'coding',
        question: 'Instantiate Box with string type.', 
        starterCode: 'let b: Box<', 
        solution: 'string> = { contents: "A" };', 
        explanation: 'Explicitly provide the type argument in angle brackets.' 
      },
      // Lesson 4: Advanced Types
      { 
        lessonIndex: 4, 
        type: 'coding',
        question: 'Create a union type "Score" (string or number).', 
        starterCode: 'type Score = ', 
        solution: 'string | number;', 
        explanation: 'Unions allow a value to be one of several types.' 
      },
      { 
        lessonIndex: 4, 
        type: 'coding',
        question: 'Define a literal type "Status" (Ready/Wait).', 
        starterCode: 'type Status = ', 
        solution: '"Ready" | "Wait";', 
        explanation: 'Literals allow exact values as types.' 
      },
      { 
        lessonIndex: 4, 
        type: 'coding',
        question: 'Perform an intersection of "A" and "B".', 
        starterCode: 'type Combined = ', 
        solution: 'A & B;', 
        explanation: 'Intersections combine multiple types into one.' 
      },
      { 
        lessonIndex: 4, 
        type: 'coding',
        question: 'Check if x is a string using "typeof" guard.', 
        starterCode: 'if (', 
        solution: 'typeof x === "string") {}', 
        explanation: 'Type guards narrow down types within a block.' 
      },
      // Lesson 5: Utility Types
      { 
        lessonIndex: 5, 
        type: 'coding',
        question: 'Make all properties of "User" optional.', 
        starterCode: 'type PartialUser = ', 
        solution: 'Partial<User>;', 
        explanation: 'Partial makes all properties in a type optional.' 
      },
      { 
        lessonIndex: 5, 
        type: 'coding',
        question: 'Pick only "id" and "name" from "User".', 
        starterCode: 'type Summary = ', 
        solution: 'Pick<User, "id" | "name">;', 
        explanation: 'Pick creates a new type by choosing keys from an existing one.' 
      },
      { 
        lessonIndex: 5, 
        type: 'coding',
        question: 'Omit "password" from "User".', 
        starterCode: 'type PublicUser = ', 
        solution: 'Omit<User, "password">;', 
        explanation: 'Omit removes specific keys from a type.' 
      },
      { 
        lessonIndex: 5, 
        type: 'coding',
        question: 'Create a record mapping strings to numbers.', 
        starterCode: 'type Stats = ', 
        solution: 'Record<string, number>;', 
        explanation: 'Record creates a map-like type definition.' 
      },
      // Lesson 6: Mapped & Conditional Types
      { 
        lessonIndex: 6, 
        type: 'coding',
        question: 'Get keys of "User" as a union.', 
        starterCode: 'type UserKeys = ', 
        solution: 'keyof User;', 
        explanation: 'keyof produces a union of a type\'s property names.' 
      },
      { 
        lessonIndex: 6, 
        type: 'coding',
        question: 'Conditionally return string if T is number.', 
        starterCode: 'type Check<T> = T ', 
        solution: 'extends number ? string : boolean;', 
        explanation: 'Conditional types perform logic at the type level.' 
      },
      { 
        lessonIndex: 6, 
        type: 'coding',
        question: 'Infer the return type R of function T.', 
        starterCode: 'type GetReturn<T> = T extends (...args: any) => ', 
        solution: 'infer R ? R : any;', 
        explanation: 'infer allows declaring a type variable inside a condition.' 
      },
      { 
        lessonIndex: 6, 
        type: 'coding',
        question: 'Create a mapped type that makes all properties Readonly.', 
        starterCode: 'type Read<T> = { ', 
        solution: 'readonly [P in keyof T]: T[P] };', 
        explanation: 'Mapped types iterate over property keys to transform them.' 
      },
      // Lesson 7: Modules & Decorators
      { 
        lessonIndex: 7, 
        type: 'coding',
        question: 'Export "Config" from a module.', 
        starterCode: '', 
        solution: 'export const Config = {};', 
        explanation: 'export makes code accessible to other files.' 
      },
      { 
        lessonIndex: 7, 
        type: 'coding',
        question: 'Import "User" from "./types".', 
        starterCode: 'import { ', 
        solution: 'User } from "./types";', 
        explanation: 'import brings in exported members from other modules.' 
      },
      { 
        lessonIndex: 7, 
        type: 'coding',
        question: 'Apply a class decorator "@sealed" to "Car".', 
        starterCode: '', 
        solution: '@sealed\nclass Car {}', 
        explanation: 'Decorators are special annotations for classes and methods.' 
      },
      { 
        lessonIndex: 7, 
        type: 'coding',
        question: 'Define a namespace "Tools".', 
        starterCode: '', 
        solution: 'namespace Tools { export const X = 1; }', 
        explanation: 'Namespaces (deprecated but common) group related code.' 
      }
    ]
  }
];
