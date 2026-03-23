// ============================================
// EchoLearn — Lesson Content Data
// ============================================

import { extraLessons } from './lessons_extra.js';

export const lessonContent = {
  ...extraLessons,
  python: [
    {
      title: 'Introduction to Python',
      content: `
        <p>Python is a powerful, clear, and easy-to-learn programming language. It is used for everything from building websites to artificial intelligence.</p>

        <h3>What is Python?</h3>
        <p>Python is known for its readability. It uses English-like keywords, making it a great first language. Instead of complex symbols, it uses simple structure.</p>

        <h3>Writing Code</h3>
        <p>To tell Python to show a message, we use the <code>print()</code> function.</p>
        <ul>
          <li><strong>Output</strong>: Use <code>print("message")</code></li>
          <li><strong>Comments</strong>: Start a line with <code>#</code> to add notes.</li>
          <li><strong>Variables</strong>: Store data by naming it (e.g., <code>x = 5</code>).</li>
        </ul>

        <h2>2. Getting Started: The REPL</h2>
        <p>The REPL (Read-Eval-Print Loop) is an interactive environment to test code instantly.</p>
        <div class="code-block"><span class="comment"># Type 'python' in terminal</span>
>>> <span class="number">2</span> + <span class="number">2</span>
4
>>> name = <span class="string">"Isidor"</span>
>>> <span class="function">print</span>(name)</div>

        <h2>3. Your First Script</h2>
        <p>Create <code>hello.py</code>. Use the <code>print()</code> function to send output to the console.</p>
        <div class="code-block"><span class="keyword">def</span> <span class="function">main</span>():
    <span class="function">print</span>(<span class="string">"Initializing EchoLearn..."</span>)
    <span class="function">print</span>(<span class="string">"Python System: Ready."</span>)

<span class="keyword">if</span> __name__ == <span class="string">"__main__"</span>:
    <span class="function">main</span>()</div>

        <h2>4. Comments & Documentation</h2>
        <p>Use <code>#</code> for single-line comments and triple quotes for docstrings.</p>
        <div class="code-block"><span class="comment"># This is a focused comment</span>
<span class="string">"""
This is a multi-line docstring
used for module documentation.
"""</span>
x = <span class="number">10</span>  <span class="comment"># Inline comment</span></div>

        <h2>5. Standard Library Basics</h2>
        <p>Python comes with "batteries included," meaning many tools are built-in.</p>
        <div class="code-block"><span class="keyword">import</span> sys
<span class="keyword">import</span> os

<span class="function">print</span>(sys.version)
<span class="function">print</span>(os.getcwd())</div>
      `,
      summary: 'Python is a high-level, readable language that emphasizes simplicity. Learn the "Zen of Python," use the interactive REPL for testing, and write your first structured script using functions and comments.'
    },
    {
      title: 'Variables & Data Types',
      content: `
        <p>Variables in Python are pointers to objects in memory. You don't need to declare types; Python infers them at runtime.</p>
        
        <h2>1. Dynamic Typing & Assignment</h2>
        <div class="code-block">x = <span class="number">100</span>          <span class="comment"># Now an int</span>
x = <span class="string">"EchoLearn"</span>   <span class="comment"># Now a str (legal!)</span>
a, b = <span class="number">1</span>, <span class="number">2</span>      <span class="comment"># Multiple assignment</span></div>

        <h2>2. Fundamental Data Types</h2>
        <div class="code-block">is_valid = <span class="keyword">True</span>    <span class="comment"># bool</span>
pi = <span class="number">3.14159</span>      <span class="comment"># float</span>
nothing = <span class="keyword">None</span>      <span class="comment"># NoneType (null)</span>
binary = <span class="number">0b1010</span>    <span class="comment"># binary literal (10)</span></div>

        <h2>3. Advanced Type Casting</h2>
        <p>Convert data between formats carefully to avoid errors.</p>
        <div class="code-block">raw_input = <span class="string">"250"</span>
age = <span class="function">int</span>(raw_input)
binary_str = <span class="function">bin</span>(<span class="number">10</span>)    <span class="comment"># '0b1010'</span>
char_code = <span class="function">ord</span>(<span class="string">'A'</span>)   <span class="comment"># 65</span></div>

        <h2>4. Professional String Formatting</h2>
        <p>F-Strings are the fastest and most readable way to format text in modern Python.</p>
        <div class="code-block">user = <span class="string">"Isidor"</span>
score = <span class="number">98.567</span>
<span class="comment"># Format with precision</span>
msg = <span class="string">f"User: {user} | Score: {score:.2f}%"</span></div>

        <h2>5. Immutability Principle</h2>
        <p>Strings and Numbers are <strong>immutable</strong>. Modifying them creates a new object.</p>
        <div class="code-block">s = <span class="string">"hello"</span>
<span class="function">print</span>(<span class="function">id</span>(s))
s += <span class="string">" world"</span>
<span class="function">print</span>(<span class="function">id</span>(s))  <span class="comment"># Different memory ID</span></div>
      `,
      summary: 'Python uses dynamic typing and reassignment. Key types include int, float, bool, and None. Use F-Strings for high-fidelity formatting and understand the immutability of core types.'
    },
    {
      title: 'Control Flow',
      content: `
        <p>Control flow allows your program to make decisions based on dynamic state and logic.</p>
        
        <h2>1. If-Elif-Else Chains</h2>
        <div class="code-block">power = <span class="number">15</span>

<span class="keyword">if</span> power > <span class="number">80</span>:
    status = <span class="string">"High"</span>
<span class="keyword">elif</span> power > <span class="number">20</span>:
    status = <span class="string">"Normal"</span>
<span class="keyword">else</span>:
    status = <span class="string">"CRITICAL"</span></div>

        <h2>2. Logical Operators</h2>
        <p>Combine conditions using <code>and</code>, <code>or</code>, and <code>not</code>.</p>
        <div class="code-block">authenticated = <span class="keyword">True</span>
is_admin = <span class="keyword">False</span>

<span class="keyword">if</span> authenticated <span class="keyword">and</span> <span class="keyword">not</span> is_admin:
    <span class="function">print</span>(<span class="string">"Standard User Access"</span>)</div>

        <h2>3. The Ternary Operator</h2>
        <p>A concise way to assign values based on a condition.</p>
        <div class="code-block">mode = <span class="string">"Dark"</span> <span class="keyword">if</span> sys_theme == <span class="string">"midnight"</span> <span class="keyword">else</span> <span class="string">"Light"</span></div>

        <h2>4. The 'match' Statement (Python 3.10+)</h2>
        <p>Similar to 'switch' in other languages, this is powerful for pattern matching.</p>
        <div class="code-block"><span class="keyword">match</span> command:
    <span class="keyword">case</span> <span class="string">"START"</span>: <span class="function">boot</span>()
    <span class="keyword">case</span> <span class="string">"STOP"</span>: <span class="function">shutdown</span>()
    <span class="keyword">case</span> _: <span class="function">print</span>(<span class="string">"Unknown op"</span>)</div>

        <h2>5. Membership & Identity</h2>
        <div class="code-block">tags = [<span class="string">"python"</span>, <span class="string">"ai"</span>, <span class="string">"web"</span>]
<span class="keyword">if</span> <span class="string">"ai"</span> <span class="keyword">in</span> tags:
    <span class="function">print</span>(<span class="string">"AI Ready"</span>)

x = [<span class="number">1</span>]
y = [<span class="number">1</span>]
<span class="function">print</span>(x == y)  <span class="comment"># True (Value equality)</span>
<span class="function">print</span>(x <span class="keyword">is</span> y)   <span class="comment"># False (Memory identity check)</span></div>
      `,
      summary: 'Master logical branching with if/elif/else and logical operators. Use ternary expressions for cleaner code and the modern match statement for complex pattern routing.'
    },
    {
      title: 'Loops & Iteration',
      content: `
        <p>Loops allow you to execute a block of code multiple times. Python provides <code>for</code> and <code>while</code> loops.</p>
        
        <h2>1. Range-based For Loops</h2>
        <div class="code-block"><span class="keyword">for</span> i <span class="keyword">in</span> <span class="function">range</span>(<span class="number">3</span>):
    <span class="function">print</span>(<span class="string">f"Iteration {i}"</span>)

<span class="comment"># Custom steps</span>
<span class="keyword">for</span> x <span class="keyword">in</span> <span class="function">range</span>(<span class="number">0</span>, <span class="number">10</span>, <span class="number">2</span>):
    <span class="function">print</span>(x)  <span class="comment"># 0, 2, 4, 6, 8</span></div>

        <h2>2. Sequence Iteration & Enumerate</h2>
        <div class="code-block">colors = [<span class="string">"Cyan"</span>, <span class="string">"Magenta"</span>, <span class="string">"Yellow"</span>]
<span class="keyword">for</span> index, color <span class="keyword">in</span> <span class="function">enumerate</span>(colors):
    <span class="function">print</span>(<span class="string">f"[{index}] {color}"</span>)</div>

        <h2>3. Break, Continue & Else</h2>
        <p>The <code>else</code> block in a loop runs only if the loop completed <strong>without</strong> hitting a <code>break</code>.</p>
        <div class="code-block"><span class="keyword">for</span> n <span class="keyword">in</span> <span class="function">range</span>(<span class="number">10</span>):
    <span class="keyword">if</span> n == <span class="number">7</span>:
        <span class="keyword">break</span>
    <span class="keyword">if</span> n % <span class="number">2</span> == <span class="number">0</span>:
        <span class="keyword">continue</span>
    <span class="function">print</span>(n)</div>

        <h2>4. List Comprehensions (Pro)</h2>
        <p>A concise, readable way to create lists in a single line.</p>
        <div class="code-block">numbers = [<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>, <span class="number">4</span>, <span class="number">5</span>]
squares = [n**<span class="number">2</span> <span class="keyword">for</span> n <span class="keyword">in</span> numbers]
evens = [n <span class="keyword">for</span> n <span class="keyword">in</span> numbers <span class="keyword">if</span> n % <span class="number">2</span> == <span class="number">0</span>]</div>

        <h2>5. Nested Loops</h2>
        <div class="code-block">matrix = [[<span class="number">1</span>, <span class="number">2</span>], [<span class="number">3</span>, <span class="number">4</span>]]
<span class="keyword">for</span> row <span class="keyword">in</span> matrix:
    <span class="keyword">for</span> item <span class="keyword">in</span> row:
        <span class="function">print</span>(item)</div>
      `,
      summary: 'Leverage for loops with range() and enumerate() for efficient iteration. Use break/continue to control flow, and master list comprehensions for pythonic data generation.'
    },
    {
      title: 'Functions',
      content: `
        <p>Functions are modular blocks of code that perform specific tasks. They promote reusability and clean architecture.</p>
        
        <h2>1. Parameters & Return Values</h2>
        <div class="code-block"><span class="keyword">def</span> <span class="function">calculate_tax</span>(amount, rate=<span class="number">0.05</span>):
    <span class="keyword">return</span> amount * rate

total = <span class="function">calculate_tax</span>(<span class="number">1000</span>)
<span class="function">print</span>(<span class="string">f"Tax: {total}"</span>)</div>

        <h2>2. Type Hinting (Modern Python)</h2>
        <p>Help IDEs and teammates understand your code with type annotations.</p>
        <div class="code-block"><span class="keyword">def</span> <span class="function">greet</span>(name: <span class="function">str</span>) -> <span class="function">str</span>:
    <span class="keyword">return</span> <span class="string">f"Salutations, {name}"</span></div>

        <h2>3. Arbitrary Arguments (*args)</h2>
        <p>Pass a variable number of positional arguments as a tuple.</p>
        <div class="code-block"><span class="keyword">def</span> <span class="function">assemble_team</span>(*members):
    <span class="keyword">for</span> m <span class="keyword">in</span> members:
        <span class="function">print</span>(<span class="string">f"Adding {m} to squad..."</span>)

<span class="function">assemble_team</span>(<span class="string">"Isidor"</span>, <span class="string">"Neural"</span>, <span class="string">"Vortex"</span>)</div>

        <h2>4. Lambda Expressions</h2>
        <p>Inline, anonymous functions for quick operations.</p>
        <div class="code-block">players = [{<span class="string">"id"</span>: <span class="number">5</span>}, {<span class="string">"id"</span>: <span class="number">2</span>}]
<span class="comment"># Sort by ID using lambda</span>
players.<span class="function">sort</span>(key=<span class="keyword">lambda</span> p: p[<span class="string">"id"</span>])</div>

        <h2>5. Recursion</h2>
        <div class="code-block"><span class="keyword">def</span> <span class="function">factorial</span>(n):
    <span class="keyword">if</span> n == <span class="number">1</span>: <span class="keyword">return</span> <span class="number">1</span>
    <span class="keyword">return</span> n * <span class="function">factorial</span>(n - <span class="number">1</span>)</div>
      `,
      summary: 'Define reusable logic with def, using type hints for clarity. Master default parameters, *args for flexibility, and lambda expressions for mapping/sorting logic.'
    },
    {
      title: 'Data Structures',
      content: `
        <p>Python provides versatile built-in collections to organize and manage complex data.</p>
        
        <h2>1. Lists & Memory Slicing</h2>
        <p>Lists are mutable and support powerful slicing notation <code>[start:stop:step]</code>.</p>
        <div class="code-block">data = [<span class="number">0</span>, <span class="number">10</span>, <span class="number">20</span>, <span class="number">30</span>, <span class="number">40</span>, <span class="number">50</span>]
<span class="function">print</span>(data[<span class="number">1</span>:<span class="number">4</span>])   <span class="comment"># [10, 20, 30]</span>
<span class="function">print</span>(data[::-<span class="number">1</span>])  <span class="comment"># Reversed core list</span></div>

        <h2>2. Dictionaries (Key-Value)</h2>
        <div class="code-block">vault = {<span class="string">"code"</span>: <span class="string">"778"</span>, <span class="string">"id"</span>: <span class="number">101</span>}
<span class="comment"># Safe access with .get()</span>
val = vault.<span class="function">get</span>(<span class="string">"status"</span>, <span class="string">"SECURE"</span>)</div>

        <h2>3. Tuples vs Lists</h2>
        <p>Tuples are <strong>immutable</strong> and slightly faster. Use them for data that shouldn't change.</p>
        <div class="code-block">coords = (<span class="number">4.5</span>, <span class="number">12.1</span>)
<span class="comment"># coords[0] = 5.0  # Would fail</span></div>

        <h2>4. Sets & Unique Operations</h2>
        <p>Sets are unordered and automatically handle duplicates.</p>
        <div class="code-block">ids = {<span class="number">1</span>, <span class="number">2</span>, <span class="number">2</span>, <span class="number">3</span>}
<span class="comment"># Set theory methods</span>
<span class="function">print</span>(ids.<span class="function">intersection</span>({<span class="number">2</span>, <span class="number">4</span>}))  <span class="comment"># {2}</span></div>

        <h2>5. Unpacking</h2>
        <div class="code-block">first, *middle, last = [<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>, <span class="number">4</span>, <span class="number">5</span>]
<span class="comment"># first=1, middle=[2,3,4], last=5</span></div>
      `,
      summary: 'Leverage Python\'s core structures: Lists (ordered), Dictionaries (mapped), Tuples (fixed), and Sets (unique). Use slicing and unpacking for high-performance data manipulation.'
    },
    {
      title: 'OOP Basics',
      content: `
        <p>Object-Oriented Programming (OOP) is a paradigm based on the concept of "objects", which can contain data (attributes) and code (methods).</p>
        
        <h2>1. Defining a Class & Constructor</h2>
        <p>The <code>__init__</code> method is the constructor that initializes an object's state.</p>
        <div class="code-block"><span class="keyword">class</span> <span class="function">SmartDevice</span>:
    <span class="keyword">def</span> <span class="function">__init__</span>(self, model, power_level):
        self.model = model
        self.power_level = power_level
        self.is_on = <span class="keyword">False</span>

<span class="comment"># Creating an instance</span>
phone = <span class="function">SmartDevice</span>(<span class="string">"iPhone 15"</span>, <span class="number">85</span>)</div>

        <h2>2. Instance Methods & Logic</h2>
        <p>Methods define the behavior of an object. Always include <code>self</code> as the first parameter.</p>
        <div class="code-block">    <span class="keyword">def</span> <span class="function">toggle_power</span>(self):
        self.is_on = <span class="keyword">not</span> self.is_on
        state = <span class="string">"ON"</span> <span class="keyword">if</span> self.is_on <span class="keyword">else</span> <span class="string">"OFF"</span>
        <span class="keyword">return</span> <span class="string">f"{self.model} is now {state}"</span>

<span class="function">print</span>(phone.<span class="function">toggle_power</span>())  <span class="comment"># ... is now ON</span></div>

        <h2>3. Inheritance & Method Overriding</h2>
        <p>Subclasses can inherit from parents and provide specific implementations (Polymorphism).</p>
        <div class="code-block"><span class="keyword">class</span> <span class="function">Laptop</span>(SmartDevice):
    <span class="keyword">def</span> <span class="function">__init__</span>(self, model, battery, cpu):
        <span class="function">super</span>().<span class="function">__init__</span>(model, battery)
        self.cpu = cpu
    
    <span class="keyword">def</span> <span class="function">run_benchmark</span>(self):
        <span class="keyword">return</span> <span class="string">f"Running on {self.cpu}..."</span>

mac = <span class="function">Laptop</span>(<span class="string">"MacBook Pro"</span>, <span class="number">100</span>, <span class="string">"M3 Max"</span>)</div>

        <h2>4. Encapsulation (Private Members)</h2>
        <p>Use double underscores (<code>__</code>) to make attributes private to the class.</p>
        <div class="code-block"><span class="keyword">class</span> <span class="function">BankVault</span>:
    <span class="keyword">def</span> <span class="function">__init__</span>(self, balance):
        self.__balance = balance  <span class="comment"># Private attribute</span>

    <span class="keyword">def</span> <span class="function">get_balance</span>(self):
        <span class="keyword">return</span> <span class="string">f"Protected Balance: ${self.__balance}"</span>

vault = <span class="function">BankVault</span>(<span class="number">50000</span>)
<span class="comment"># print(vault.__balance)  # This would raise an AttributeError</span></div>

        <h2>5. Property Decorators (Getters/Setters)</h2>
        <p>Use <code>@property</code> to treat methods like attributes for cleaner logic.</p>
        <div class="code-block">    <span class="variable">@property</span>
    <span class="keyword">def</span> <span class="function">is_low_battery</span>(self):
        <span class="keyword">return</span> self.power_level < <span class="number">20</span>

<span class="keyword">if</span> phone.is_low_battery:
    <span class="function">print</span>(<span class="string">"Please charge device."</span>)</div>
      `,
      summary: 'OOP in Python uses classes, inheritance (super()), and encapsulation (__private). Property decorators allow for elegant data access, while method overriding enables polymorphic behavior.'
    },
    {
      title: 'File I/O & Modules',
      content: `
        <p>File management and modular code organization are essential for building scalable Python applications.</p>
        
        <h2>1. Context Managers (With)</h2>
        <p>Always use <code>with</code> to ensure files are closed automatically, even if errors occur.</p>
        <div class="code-block"><span class="keyword">with</span> <span class="function">open</span>(<span class="string">"vault.log"</span>, <span class="string">"a"</span>) <span class="keyword">as</span> log:
    log.<span class="function">write</span>(<span class="string">"Access granted to Isidor\\n"</span>)</div>

        <h2>2. Iterative Reading</h2>
        <p>Avoid loading massive files into memory; iterate over lines instead.</p>
        <div class="code-block"><span class="keyword">with</span> <span class="function">open</span>(<span class="string">"data.csv"</span>) <span class="keyword">as</span> f:
    <span class="keyword">for</span> line <span class="keyword">in</span> f:
        <span class="function">process</span>(line.<span class="function">strip</span>())</div>

        <h2>3. Modular Architecture</h2>
        <p>Split code into <code>.py</code> files and link them using imports.</p>
        <div class="code-block"><span class="comment"># main.py</span>
<span class="keyword">from</span> engine.<span class="function">core</span> <span class="keyword">import</span> run_sim
<span class="keyword">import</span> config <span class="keyword">as</span> cfg</div>

        <h2>4. The OS Module</h2>
        <p>Interact with the operating system: check paths, create dirs, etc.</p>
        <div class="code-block"><span class="keyword">import</span> os
<span class="keyword">if</span> <span class="keyword">not</span> os.path.<span class="function">exists</span>(<span class="string">"logs"</span>):
    os.<span class="function">mkdir</span>(<span class="string">"logs"</span>)</div>

        <h2>5. JSON Integration</h2>
        <div class="code-block"><span class="keyword">import</span> json
data = {<span class="string">"id"</span>: <span class="number">1</span>}
json_str = json.<span class="function">dumps</span>(data)</div>
      `,
      summary: 'Safely handle files using context managers (with). Organize your logic across modules and use the OS/JSON standard libraries for professional system integration.'
    }
  ],

  javascript: [
    {
      title: 'JavaScript Fundamentals',
      content: `
        <p>JavaScript is the language that makes the web come alive. While HTML provides the structure, JS provides the behavior and interaction.</p>

        <h3>Why JavaScript?</h3>
        <p>JavaScript runs in every web browser. It allows you to create buttons that do things, forms that validate data, and dynamic content that updates without refreshing.</p>

        <h3>Your First Command</h3>
        <p>The most common way to see if your code is working is to use <code>console.log()</code>. This "logs" a message to a hidden window in your browser called the console.</p>
        <ul>
          <li><strong>Output</strong>: Use <code>console.log("message")</code></li>
          <li><strong>Comments</strong>: Use <code>//</code> for a single-line note.</li>
          <li><strong>Variables</strong>: Use <code>let</code> to store items that can change.</li>
        </ul>
        
        <h2>1. Modern Variable Declaration</h2>
        <div class="code-block"><span class="keyword">const</span> PI = <span class="number">3.14159</span>;   <span class="comment">// Recommended (immutable)</span>
<span class="keyword">let</span> score = <span class="number">0</span>;      <span class="comment">// Block-scoped (mutable)</span>
<span class="keyword">var</span> legacy = <span class="string">"old"</span>;  <span class="comment">// Avoid (function-scoped)</span></div>

        <h2>2. Dynamic Typing & Primitive Types</h2>
        <div class="code-block"><span class="keyword">let</span> data = <span class="string">"Neural"</span>;    <span class="comment">// string</span>
data = <span class="number">42</span>;              <span class="comment">// number (now an int)</span>
<span class="keyword">let</span> isActive = <span class="keyword">true</span>;   <span class="comment">// boolean</span>
<span class="keyword">let</span> nothing = <span class="keyword">null</span>;     <span class="comment">// null (intentional empty)</span>
<span class="keyword">let</span> hidden;             <span class="comment">// undefined</span></div>

        <h2>3. Template Literals & Interpolation</h2>
        <p>Use backticks for multi-line strings and easy variable injection.</p>
        <div class="code-block"><span class="keyword">const</span> user = <span class="string">"Isidor"</span>;
<span class="keyword">const</span> welcome = <span class="string">\`Welcome, \${user}!
System initialized at \${Date.now()}\`</span>;</div>

        <h2>4. Basic Operators & Coercion</h2>
        <div class="code-block"><span class="function">console.log</span>(<span class="number">5</span> + <span class="string">"5"</span>);   <span class="comment">// "55" (String Coercion!)</span>
<span class="function">console.log</span>(<span class="number">10</span> > <span class="number">5</span> && <span class="number">3</span> < <span class="number">1</span>); <span class="comment">// false</span>
<span class="keyword">const</span> isAdult = age >= <span class="number">18</span> ? <span class="string">'Yes'</span> : <span class="string">'No'</span>;</div>

        <h2>5. Strict Equality (===)</h2>
        <p>Always use <code>===</code> to check both value and type, avoiding unexpected coercion.</p>
        <div class="code-block"><span class="function">console.log</span>(<span class="number">1</span> == <span class="string">"1"</span>);   <span class="comment">// true (Not recommended)</span>
<span class="function">console.log</span>(<span class="number">1</span> === <span class="string">"1"</span>);  <span class="comment">// false (Correct)</span></div>
      `,
      summary: 'JS uses modern const/let for block scoping. Master its 7 primitive types, template literals for string formatting, and always use strict equality (===) to prevent type coercion bugs.'
    },
    {
      title: 'Functions & Scope',
      content: `
        <p>Functions are first-class citizens in JS, meaning they can be stored in variables and passed as arguments.</p>
        
        <h2>1. Declarations vs Expressions</h2>
        <div class="code-block"><span class="comment">// Declaration (Hoisted)</span>
<span class="keyword">function</span> <span class="function">calc</span>(x) { <span class="keyword">return</span> x * <span class="number">2</span>; }

<span class="comment">// Expression (Not Hoisted)</span>
<span class="keyword">const</span> <span class="function">calc</span> = <span class="keyword">function</span>(x) { <span class="keyword">return</span> x * <span class="number">2</span>; };</div>

        <h2>2. Arrow Functions</h2>
        <p>Short syntax that preserves the <code>this</code> context of the surrounding scope.</p>
        <div class="code-block"><span class="keyword">const</span> <span class="function">greet</span> = name => <span class="string">\`Hi \${name}\`</span>;
<span class="keyword">const</span> <span class="function">add</span> = (a, b) => {
    <span class="keyword">const</span> res = a + b;
    <span class="keyword">return</span> res;
};</div>

        <h2>3. Closures</h2>
        <p>A function "remembers" the environment in which it was created.</p>
        <div class="code-block"><span class="keyword">function</span> <span class="function">createVault</span>(secret) {
    <span class="keyword">return</span> () => <span class="string">\`The code is \${secret}\`</span>;
}
<span class="keyword">const</span> myVault = <span class="function">createVault</span>(<span class="string">"778"</span>);
<span class="function">console.log</span>(<span class="function">myVault</span>());</div>

        <h2>4. Default & Rest Parameters</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">log</span>(msg = <span class="string">"Default"</span>, ...args) {
    <span class="function">console.log</span>(msg, args);
}
<span class="function">log</span>(<span class="string">"Error"</span>, <span class="number">404</span>, <span class="string">"Missing"</span>);</div>

        <h2>5. Immediately Invoked (IIFE)</h2>
        <div class="code-block">(<span class="keyword">function</span>() {
    <span class="keyword">const</span> private = <span class="string">"isolated"</span>;
    <span class="function">console.log</span>(<span class="string">"Running module..."</span>);
})();</div>
      `,
      summary: 'JS functions offer various syntaxes: Declarations, Expressions, and Arrows. Closures provide powerful data encapsulation, while Rest parameters handle variable input efficiently.'
    },
    {
      title: 'DOM Manipulation',
      content: `
        <p>The DOM (Document Object Model) represents the page structure as a tree of objects you can manipulate.</p>
        
        <h2>1. Advanced Selection</h2>
        <div class="code-block"><span class="keyword">const</span> nav = document.<span class="function">querySelector</span>(<span class="string">'#main-nav'</span>);
<span class="keyword">const</span> links = document.<span class="function">querySelectorAll</span>(<span class="string">'.nav-link:not(.active)'</span>);
<span class="keyword">const</span> parent = nav.closest(<span class="string">'.container'</span>);</div>

        <h2>2. Dynamic Attribute Modification</h2>
        <div class="code-block">img.setAttribute(<span class="string">'src'</span>, <span class="string">'neural.png'</span>);
btn.disabled = <span class="keyword">true</span>;
card.style.setProperty(<span class="string">'--glow-color'</span>, <span class="string">'#00ffea'</span>);</div>

        <h2>3. Classes & Content</h2>
        <div class="code-block">node.classList.<span class="function">add</span>(<span class="string">'visible'</span>);
node.classList.<span class="function">toggle</span>(<span class="string">'expanded'</span>);
node.textContent = <span class="string">"Update ready."</span>;</div>

        <h2>4. Event Listeners & Delegation</h2>
        <div class="code-block">container.<span class="function">addEventListener</span>(<span class="string">'click'</span>, (e) => {
    <span class="keyword">if</span> (e.target.matches(<span class="string">'.btn'</span>)) {
        <span class="function">console.log</span>(<span class="string">'Button ID:'</span>, e.target.id);
    }
});</div>

        <h2>5. Creating & Removing Nodes</h2>
        <div class="code-block"><span class="keyword">const</span> box = document.<span class="function">createElement</span>(<span class="string">'div'</span>);
box.className = <span class="string">"status-box"</span>;
document.body.<span class="function">appendChild</span>(box);
<span class="comment">// box.remove();</span></div>
      `,
      summary: 'Manipulate the structural tree of your website. Use querySelector for powerful CSS-style selection and event delegation for efficient high-volume interaction handling.'
    },
    {
      title: 'Arrays & Objects',
      content: `
        <p>JavaScript collections provide powerful functional methods to transform and manage data efficiently.</p>
        
        <h2>1. The Big Three: Map, Filter, Reduce</h2>
        <div class="code-block"><span class="keyword">const</span> prices = [<span class="number">10</span>, <span class="number">20</span>, <span class="number">30</span>];
<span class="keyword">const</span> taxed = prices.<span class="function">map</span>(p => p * <span class="number">1.1</span>);
<span class="keyword">const</span> small = taxed.<span class="function">filter</span>(p => p < <span class="number">50</span>);
<span class="keyword">const</span> total = prices.<span class="function">reduce</span>((acc, p) => acc + p, <span class="number">0</span>);</div>

        <h2>2. Advanced Destructuring</h2>
        <div class="code-block"><span class="keyword">const</span> user = { id: <span class="number">1</span>, profile: { name: <span class="string">"Vortex"</span> } };
<span class="keyword">const</span> { id, profile: { name } } = user;
<span class="keyword">const</span> [head, ...tail] = [<span class="number">10</span>, <span class="number">20</span>, <span class="number">30</span>];</div>

        <h2>3. Property Enhancements</h2>
        <div class="code-block"><span class="keyword">const</span> key = <span class="string">"status"</span>;
<span class="keyword">const</span> node = {
    [key]: <span class="string">"Active"</span>,  <span class="comment">// Computed property</span>
    <span class="function">shorthand</span>() { <span class="keyword">return</span> <span class="number">101</span>; }
};</div>

        <h2>4. The Spread (...) Operator</h2>
        <p>Use spread for immutable updates to arrays and objects.</p>
        <div class="code-block"><span class="keyword">const</span> update = { ...user, active: <span class="keyword">true</span> };
<span class="keyword">const</span> combined = [...nums1, ...nums2];</div>

        <h2>5. Array Search & Logic</h2>
        <div class="code-block"><span class="keyword">const</span> hasEven = nums.<span class="function">some</span>(n => n % <span class="number">2</span> === <span class="number">0</span>);
<span class="keyword">const</span> allEven = nums.<span class="function">every</span>(n => n % <span class="number">2</span> === <span class="number">0</span>);
<span class="keyword">const</span> target = nums.<span class="function">find</span>(n => n > <span class="number">100</span>);</div>
      `,
      summary: 'Master functional array methods to write cleaner, declarative code. Use destructuring and spread operators for sophisticated object management and immutable state updates.'
    },
    {
      title: 'Async JavaScript',
      content: `
        <p>Async programming allows JS to handle long-running tasks like data fetching without freezing the main thread.</p>
        
        <h2>1. The Promise Lifecycle</h2>
        <p>Promises represent a value that will be available in the future. States: Pending, Fulfilled, Rejected.</p>
        <div class="code-block"><span class="keyword">const</span> delay = ms => <span class="keyword">new</span> <span class="function">Promise</span>(res => <span class="function">setTimeout</span>(res, ms));</div>

        <h2>2. Async / Await Basics</h2>
        <div class="code-block"><span class="keyword">async</span> <span class="keyword">function</span> <span class="function">boot</span>() {
    <span class="keyword">await</span> <span class="function">delay</span>(<span class="number">2000</span>);
    <span class="keyword">return</span> <span class="string">"System Loaded."</span>;
}</div>

        <h2>3. Modern Fetch Patterns</h2>
        <div class="code-block"><span class="keyword">const</span> <span class="function">getData</span> = <span class="keyword">async</span> () => {
    <span class="keyword">const</span> res = <span class="keyword">await</span> <span class="function">fetch</span>(<span class="string">'/api'</span>);
    <span class="keyword">if</span> (!res.ok) <span class="keyword">throw</span> <span class="keyword">new</span> Error(<span class="string">'Network error'</span>);
    <span class="keyword">return</span> res.<span class="function">json</span>();
};</div>

        <h2>4. Handling Parallel Promises</h2>
        <p>Use <code>Promise.all</code> to run multiple async tasks simultaneously for better performance.</p>
        <div class="code-block"><span class="keyword">const</span> [u, p] = <span class="keyword">await</span> Promise.<span class="function">all</span>([
    <span class="function">fetchUser</span>(),
    <span class="function">fetchPosts</span>()
]);</div>

        <h2>5. Try-Catch with Async</h2>
        <div class="code-block"><span class="keyword">try</span> {
    <span class="keyword">const</span> data = <span class="keyword">await</span> <span class="function">fetchData</span>();
} <span class="keyword">catch</span> (err) {
    <span class="function">console.error</span>(<span class="string">'Fatal:'</span>, err);
}</div>
      `,
      summary: 'Promises and Async/Await allow non-blocking code execution. Use the Fetch API for networking and Promise.all to optimize parallel operations. Always wrap async calls in try/catch.'
    },
    {
      title: 'ES6+ Features',
      content: `
        <p>Modern JavaScript continues to evolve, adding tools for more robust and cleaner codebases.</p>
        
        <h2>1. Classes & Inheritance</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">Component</span> {
    <span class="function">constructor</span>(id) { <span class="keyword">this</span>.id = id; }
    <span class="function">render</span>() { <span class="keyword">return</span> <span class="string">\`Rendering \${this.id}\`</span>; }
}

<span class="keyword">class</span> <span class="function">Card</span> <span class="keyword">extends</span> <span class="function">Component</span> {
    <span class="function">render</span>() { <span class="keyword">return</span> <span class="string">\`&lt;section&gt;\${<span class="keyword">super</span>.<span class="function">render</span>()}&lt;/section&gt;\`</span>; }
}</div>

        <h2>2. Optional Chaining (?.)</h2>
        <p>Safely access deeply nested properties without manual null checks.</p>
        <div class="code-block"><span class="keyword">const</span> zip = user?.address?.zip ?? <span class="string">"00000"</span>;</div>

        <h2>3. ES Modules</h2>
        <div class="code-block"><span class="comment">// export.js</span>
<span class="keyword">export</span> <span class="keyword">const</span> <span class="function">run</span> = () => {};

<span class="comment">// import.js</span>
<span class="keyword">import</span> { run } <span class="keyword">from</span> <span class="string">'./export.js'</span>;</div>

        <h2>4. Private Class Fields</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">Vault</span> {
    #code = <span class="number">778</span>;  <span class="comment">// Fully private (#)</span>
    <span class="function">unlock</span>(val) { <span class="keyword">return</span> val === <span class="keyword">this</span>.#code; }
}</div>

        <h2>5. Object Features</h2>
        <div class="code-block"><span class="keyword">const</span> keys = Object.<span class="function">keys</span>(obj);
<span class="keyword">const</span> entries = Object.<span class="function">entries</span>(obj);</div>
      `,
      summary: 'ES6 classes provide a formal structure for OOP. Use optional chaining and nullish coalescing for safe data access, and leverage private class fields for true encapsulation.'
    },
    {
      title: 'Error Handling',
      content: `
        <p>Robust applications must anticipate and handle runtime failures gracefully.</p>
        
        <h2>1. Try-Catch-Finally</h2>
        <div class="code-block"><span class="keyword">try</span> {
    <span class="function">riskyCode</span>();
} <span class="keyword">catch</span> (err) {
    <span class="function">console.error</span>(err.message);
} <span class="keyword">finally</span> {
    <span class="function">cleanup</span>(); <span class="comment">// Always runs</span>
}</div>

        <h2>2. Throwing Custom Errors</h2>
        <div class="code-block"><span class="keyword">if</span> (!user) {
    <span class="keyword">throw new</span> Error(<span class="string">"User authentication failed"</span>);
}</div>

        <h2>3. Custom Error Classes</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">NetworkError</span> <span class="keyword">extends</span> Error {
    <span class="function">constructor</span>(url) {
        <span class="keyword">super</span>(<span class="string">\`Failed to fetch \${url}\`</span>);
        <span class="keyword">this</span>.name = <span class="string">"NetworkError"</span>;
    }
}</div>

        <h2>4. Global Error Catching</h2>
        <div class="code-block">window.<span class="function">addEventListener</span>(<span class="string">'unhandledrejection'</span>, (e) => {
    <span class="function">console.log</span>(<span class="string">'Async failure:'</span>, e.reason);
});</div>

        <h2>5. Logic Guarding</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">safeParse</span>(json) {
    <span class="keyword">try</span> { <span class="keyword">return</span> JSON.<span class="function">parse</span>(json); }
    <span class="keyword">catch</span> { <span class="keyword">return</span> {}; }
}</div>
      `,
      summary: 'Manage failures with try/catch blocks. Create custom Error classes for enterprise-grade debugging and handle unhandled promise rejections globally for better stability.'
    },
    {
      title: 'Web APIs & Storage',
      content: `
        <p>JavaScript provides built-in browser APIs to persist data and communicate with external servers.</p>
        
        <h2>1. Local vs Session Storage</h2>
        <div class="code-block"><span class="comment">// Persists after closing browser</span>
localStorage.<span class="function">setItem</span>(<span class="string">'theme'</span>, <span class="string">'synth'</span>);

<span class="comment">// Cleared after tab is closed</span>
sessionStorage.<span class="function">setItem</span>(<span class="string">'session_id'</span>, <span class="string">'778x'</span>);</div>

        <h2>2. JSON Serialization</h2>
        <p>Storage APIs only support strings; use <code>JSON.stringify</code> for objects.</p>
        <div class="code-block"><span class="keyword">const</span> user = { id: <span class="number">1</span>, name: <span class="string">"Isidor"</span> };
localStorage.<span class="function">setItem</span>(<span class="string">'user'</span>, JSON.<span class="function">stringify</span>(user));
<span class="keyword">const</span> data = JSON.<span class="function">parse</span>(localStorage.<span class="function">getItem</span>(<span class="string">'user'</span>));</div>

        <h2>3. The Intersection Observer</h2>
        <p>Detect when an element enters or leaves the viewport (great for lazy loading).</p>
        <div class="code-block"><span class="keyword">const</span> obs = <span class="keyword">new</span> <span class="function">IntersectionObserver</span>(([entry]) => {
    <span class="keyword">if</span> (entry.isIntersecting) <span class="function">animateIn</span>(entry.target);
});
obs.<span class="function">observe</span>(card);</div>

        <h2>4. URLSearchParams</h2>
        <div class="code-block"><span class="keyword">const</span> params = <span class="keyword">new</span> <span class="function">URLSearchParams</span>(window.location.search);
<span class="keyword">const</span> query = params.<span class="function">get</span>(<span class="string">'q'</span>);</div>

        <h2>5. Debouncing Input (Logic)</h2>
        <div class="code-block"><span class="keyword">let</span> timer;
input.<span class="function">addEventListener</span>(<span class="string">'input'</span>, () => {
    <span class="function">clearTimeout</span>(timer);
    timer = <span class="function">setTimeout</span>(<span class="function">searchAPI</span>, <span class="number">500</span>);
});</div>
      `,
      summary: 'Persist data with LocalStorage and SessionStorage. Use JSON for complex data conversion, and leverage advanced APIs like Intersection Observer for smooth, performance-driven UI.'
    }
  ],
  java: [
    {
      title: 'Java Basics',
      content: `
        <p>Java is a robust, object-oriented language that runs on the JVM (Java Virtual Machine). It follows the "Write Once, Run Anywhere" (WORA) principle.</p>
        
        <h2>1. Program Structure</h2>
        <div class="code-block"><span class="keyword">public class</span> <span class="function">Main</span> {
    <span class="keyword">public static void</span> <span class="function">main</span>(String[] args) {
        System.out.println(<span class="string">"System Online."</span>);
    }
}</div>

        <h2>2. The Compilation Process</h2>
        <p>Java code (.java) is compiled into Bytecode (.class), which the JVM executes.</p>
        <div class="code-block"><span class="comment">// Compile: javac Main.java</span>
<span class="comment">// Run: java Main</span></div>

        <h2>3. JVM Architecture (Simplified)</h2>
        <p>Memory is divided into Heap (objects) and Stack (method calls/local variables).</p>
        <ul>
            <li><strong>Class Loader:</strong> Links .class files.</li>
            <li><strong>Execution Engine:</strong> JIT (Just-In-Time) compiler.</li>
        </ul>

        <h2>4. Basic Input (Scanner)</h2>
        <div class="code-block"><span class="keyword">import</span> java.util.Scanner;
<span class="keyword">Scanner</span> sc = <span class="keyword">new</span> <span class="keyword">Scanner</span>(System.in);
System.out.print(<span class="string">"Enter ID: "</span>);
<span class="keyword">int</span> id = sc.nextInt();</div>

        <h2>5. Comments & Documentation</h2>
        <div class="code-block"><span class="comment">// Single line</span>
<span class="comment">/* Multi-line */</span>
<span class="comment">/** Javadoc for auto-generation */</span></div>
      `,
      summary: 'Java programs start with a main method inside a class. Code is compiled to cross-platform Bytecode. Mastering the JRE/JDK/JVM ecosystem is the first step toward enterprise development.'
    },
    {
      title: 'Data Types & Operators',
      content: `
        <p>Java is strictly typed, requiring explicit declaration of variable types for memory safety.</p>
        
        <h2>1. Primitive Types</h2>
        <div class="code-block"><span class="keyword">int</span> age = <span class="number">25</span>;           <span class="comment">// 4 bytes</span>
<span class="keyword">double</span> price = <span class="number">19.99</span>;   <span class="comment">// 8 bytes</span>
<span class="keyword">char</span> grade = <span class="string">'A'</span>;       <span class="comment">// 2 bytes (Unicode)</span>
<span class="keyword">boolean</span> isReady = <span class="keyword">true</span>; <span class="comment">// 1 bit (virtual)</span></div>

        <h2>2. Wrapper Classes (Boxing)</h2>
        <p>Wrappers allow primitives to be treated as objects (e.g., in Collections).</p>
        <div class="code-block"><span class="keyword">Integer</span> val = <span class="number">100</span>;      <span class="comment">// Auto-boxing</span>
<span class="keyword">int</span> n = val;            <span class="comment">// Auto-unboxing</span></div>

        <h2>3. String Pool & Immutability</h2>
        <p>Strings are objects, not primitives. They are stored in a special "Constant Pool".</p>
        <div class="code-block">String s1 = <span class="string">"Java"</span>;
String s2 = <span class="string">"Java"</span>;
System.out.println(s1 == s2); <span class="comment">// true (same reference)</span></div>

        <h2>4. Mathematical Operators</h2>
        <div class="code-block"><span class="keyword">int</span> res = <span class="number">10</span> % <span class="number">3</span>;        <span class="comment">// Modulo</span>
<span class="keyword">double</span> root = Math.sqrt(<span class="number">64</span>); 
score += <span class="number">5</span>;               <span class="comment">// Shorthand</span></div>

        <h2>5. Type Casting</h2>
        <div class="code-block"><span class="keyword">double</span> d = <span class="number">10.5</span>;
<span class="keyword">int</span> i = (<span class="keyword">int</span>) d;        <span class="comment">// Explicit narrow casting</span></div>
      `,
      summary: 'Java has 8 primitives and corresponding Wrapper classes. Strings are immutable objects stored in a memory-efficient pool. Understand the difference between == (reference) and .equals() (content).'
    },
    {
      title: 'Control Structures',
      content: `
        <p>Direct the execution flow of your application using logic gates and repetitive cycles.</p>
        
        <h2>1. If-Else Maturity</h2>
        <div class="code-block"><span class="keyword">if</span> (score >= <span class="number">90</span>) {
    status = <span class="string">"Elite"</span>;
} <span class="keyword">else if</span> (score >= <span class="number">50</span>) {
    status = <span class="string">"Core"</span>;
} <span class="keyword">else</span> {
    status = <span class="string">"Initiate"</span>;
}</div>

        <h2>2. Switch Expressions (Modern)</h2>
        <div class="code-block">String result = <span class="keyword">switch</span> (day) {
    <span class="keyword">case</span> <span class="string">"MON"</span>, <span class="string">"FRI"</span> -> <span class="string">"Peak"</span>;
    <span class="keyword">case</span> <span class="string">"SAT"</span> -> <span class="string">"Maintenance"</span>;
    <span class="keyword">default</span> -> <span class="string">"Idle"</span>;
};</div>

        <h2>3. Enhanced For-Loop (ForEach)</h2>
        <div class="code-block"><span class="keyword">int</span>[] nums = {<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>};
<span class="keyword">for</span> (<span class="keyword">int</span> n : nums) {
    System.out.println(n);
}</div>

        <h2>4. While & Do-While</h2>
        <div class="code-block"><span class="keyword">while</span> (isRunning) {
    <span class="function">poll</span>();
}</div>

        <h2>5. Break & Continue Labels</h2>
        <div class="code-block">outer: <span class="keyword">for</span>(<span class="keyword">int</span> i=<span class="number">0</span>; i<<span class="number">5</span>; i++) {
    <span class="keyword">for</span>(<span class="keyword">int</span> j=<span class="number">0</span>; j<<span class="number">5</span>; j++) {
        <span class="keyword">if</span>(i*j > <span class="number">10</span>) <span class="keyword">break</span> outer;
    }
}</div>
      `,
      summary: 'Java supports traditional if-else, while, and for loops. Modern Java (14+) introduced powerful switch expressions. Use the enhanced for-loop for clean collection iteration.'
    },
    {
      title: 'Object-Oriented Programming',
      content: `
        <p>OOP is the pillar of Java. It focuses on creating objects that combine data and behaviors.</p>
        
        <h2>1. Class & Constructor</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">NeuralNode</span> {
    <span class="keyword">private</span> String id;
    <span class="keyword">public</span> <span class="function">NeuralNode</span>(String name) { <span class="keyword">this</span>.id = name; }
}</div>

        <h2>2. Encapsulation (Getters/Setters)</h2>
        <div class="code-block"><span class="keyword">public void</span> <span class="function">setId</span>(String id) { <span class="keyword">this</span>.id = id; }
<span class="keyword">public</span> String <span class="function">getId</span>() { <span class="keyword">return</span> <span class="keyword">this</span>.id; }</div>

        <h2>3. The 'static' Keyword</h2>
        <p>Static members belong to the class, not instances.</p>
        <div class="code-block"><span class="keyword">public static int</span> nodeCount = <span class="number">0</span>;
<span class="keyword">public static void</span> <span class="function">sync</span>() { ... }</div>

        <h2>4. The 'this' Argument</h2>
        <div class="code-block"><span class="keyword">public void</span> <span class="function">update</span>(<span class="keyword">int</span> val) {
    <span class="keyword">this</span>.val = val; <span class="comment">// Resolves naming conflict</span>
}</div>

        <h2>5. Initialization Blocks</h2>
        <div class="code-block">{ <span class="comment">// Instance init block</span>
    System.out.println(<span class="string">"Created."</span>);
}
<span class="keyword">static</span> { <span class="comment">// Static init block</span>
    <span class="function">loadDrivers</span>();
}</div>
      `,
      summary: 'Java objects encapsulate state (fields) and behavior (methods). Use access modifiers (private, public) for security and the static keyword for class-level shared data.'
    },
    {
      title: 'Inheritance & Polymorphism',
      content: `
        <p>Reuse code and build hierarchies. Polymorphism allows one interface to have multiple implementations.</p>
        
        <h2>1. 'extends' vs 'implements'</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">Admin</span> <span class="keyword">extends</span> <span class="function">User</span> { ... }
<span class="keyword">class</span> <span class="function">Vault</span> <span class="keyword"implements</span> <span class="function">Secure</span> { ... }</div>

        <h2>2. Method Overriding (@Override)</h2>
        <div class="code-block"><span class="annotation">@Override</span>
<span class="keyword">public void</span> <span class="function">login</span>() {
    <span class="function">super</span>.<span class="function">login</span>(); <span class="comment">// Call parent method</span>
    <span class="function">audit</span>();
}</div>

        <h2>3. Abstract Classes</h2>
        <div class="code-block"><span class="keyword">public abstract class</span> <span class="function">Shape</span> {
    <span class="keyword">public abstract double</span> <span class="function">area</span>();
}</div>

        <h2>4. Interfaces (Default Methods)</h2>
        <p>Interfaces can now have base implementations since Java 8.</p>
        <div class="code-block"><span class="keyword">interface</span> <span class="function">Logger</span> {
    <span class="keyword">default void</span> <span class="function">log</span>(String m) { System.out.println(m); }
}</div>

        <h2>5. Dynamic Method Dispatch</h2>
        <div class="code-block"><span class="keyword">User</span> u = <span class="keyword">new</span> <span class="function">Admin</span>();
u.<span class="function">login</span>(); <span class="comment">// Runs Admin's version at runtime</span></div>
      `,
      summary: 'Use inheritance (extends) to share logic and Interfaces (implements) to define contracts. Polymorphism enables flexible, decoupled designs through dynamic method dispatch.'
    },
    {
      title: 'Collections Framework',
      content: `
        <p>The Collections Framework provides high-performance data structures for storing objects.</p>
        
        <h2>1. ArrayList & LinkedList</h2>
        <div class="code-block"><span class="keyword">List</span>&lt;String&gt; users = <span class="keyword">new</span> <span class="keyword">ArrayList</span>&lt;&gt;();
users.<span class="function">add</span>(<span class="string">"Vortex"</span>);
users.<span class="function">remove</span>(<span class="number">0</span>);</div>

        <h2>2. HashMap & Set</h2>
        <div class="code-block"><span class="keyword">Map</span>&lt;String, <span class="keyword">Integer</span>&gt; scores = <span class="keyword">new</span> <span class="keyword">HashMap</span>&lt;&gt;();
scores.<span class="function">put</span>(<span class="string">"Core"</span>, <span class="number">95</span>);
<span class="keyword">Set</span>&lt;String&gt; unique = <span class="keyword">new</span> <span class="keyword">HashSet</span>&lt;&gt;();</div>

        <h2>3. Streams API (Functional)</h2>
        <p>Modern Java way to process collections using pipelines.</p>
        <div class="code-block">users.<span class="function">stream</span>()
     .<span class="function">filter</span>(u -> u.<span class="function">startsWith</span>(<span class="string">"A"</span>))
     .<span class="function">forEach</span>(System.out::println);</div>

        <h2>4. Iterators</h2>
        <div class="code-block"><span class="keyword">Iterator</span>&lt;String&gt; it = links.<span class="function">iterator</span>();
<span class="keyword">while</span> (it.<span class="function">hasNext</span>()) {
    System.out.println(it.<span class="function">next</span>());
}</div>

        <h2>5. Comparable & Comparator</h2>
        <div class="code-block">Collections.<span class="function">sort</span>(list, (a, b) -> a.val - b.val);</div>
      `,
      summary: 'Master the List, Set, and Map hierarchies. Leverage the Streams API for declarative data processing and functional pipes to reduce boilerplate code.'
    },
    {
      title: 'Exception Handling',
      content: `
        <p>Java uses an object-oriented approach to error handling to keep applications stable.</p>
        
        <h2>1. Try-Catch-Finally</h2>
        <div class="code-block"><span class="keyword">try</span> {
    <span class="keyword">int</span> res = <span class="number">10</span> / <span class="number">0</span>;
} <span class="keyword">catch</span> (<span class="keyword">ArithmeticException</span> e) {
    System.err.println(e.getMessage());
} <span class="keyword">finally</span> {
    <span class="function">closeData</span>();
}</div>

        <h2>2. Checked vs Unchecked</h2>
        <p>Checked exceptions (e.g. IOException) MUST be handled or declared (throws).</p>
        <div class="code-block"><span class="keyword">public void</span> <span class="function">read</span>() <span class="keyword">throws</span> IOException { ... }</div>

        <h2>3. Custom Exceptions</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">AuthError</span> <span class="keyword">extends</span> <span class="keyword">Exception</span> {
    <span class="keyword">public</span> <span class="function">AuthError</span>(String m) { <span class="function">super</span>(m); }
}</div>

        <h2>4. Try-With-Resources (AutoCloseable)</h2>
        <div class="code-block"><span class="keyword">try</span> (<span class="keyword">Scanner</span> sc = <span class="keyword">new</span> <span class="keyword">Scanner</span>(file)) {
    <span class="comment">// sc is closed automatically</span>
}</div>

        <h2>5. Multi-Catch</h2>
        <div class="code-block"><span class="keyword">catch</span> (IOException | SQLException e) {
    <span class="function">log</span>(e);
}</div>
      `,
      summary: 'Manage failures with try-catch blocks. Understand the hierarchy of Throwable, Error, and Exception. Use try-with-resources to prevent memory leaks in enterprise systems.'
    },
    {
      title: 'Advanced Streams & I/O',
      content: `
        <p>Handle data persistence and advanced functional operations for scalable services.</p>
        
        <h2>1. Files API (java.nio)</h2>
        <div class="code-block">Path path = Paths.<span class="function">get</span>(<span class="string">"config.txt"</span>);
Files.<span class="function">writeString</span>(path, <span class="string">"Mode: Production"</span>);
String data = Files.<span class="function">readString</span>(path);</div>

        <h2>2. Serialization</h2>
        <div class="code-block"><span class="keyword">public class</span> <span class="keyword">Data</span> <span class="keyword">implements</span> <span class="keyword">Serializable</span> { ... }</div>

        <h2>3. Method References</h2>
        <div class="code-block">list.<span class="function">forEach</span>(System.out::println);
users.<span class="function">stream</span>().<span class="function">map</span>(String::toUpperCase);</div>

        <h2>4. Optional Type</h2>
        <p>Eliminate NullPointerExceptions using Optionals.</p>
        <div class="code-block"><span class="keyword">Optional</span>&lt;User&gt; opt = <span class="function">find</span>(id);
opt.<span class="function">ifPresent</span>(u -> u.<span class="function">run</span>());</div>

        <h2>5. Parallel Streams</h2>
        <div class="code-block">list.<span class="function">parallelStream</span>().<span class="function">forEach</span>(<span class="function">heavyTask</span>);</div>
      `,
      summary: 'Modern Java uses the NIO Files API for efficient I/O. Leverage Optionals to avoid null bugs and Parallel Streams to utilize multi-core processors for heavy data tasks.'
    }
  ],
  cpp: [
    {
      title: 'Introduction to C++',
      content: `
        <p>C++ is a high-speed language used for building things that need to be fast, like video games, operating systems, and high-performance apps.</p>

        <h3>Why C++?</h3>
        <p>C++ gives you total control over the computer's memory. It is the "big brother" of the C language, adding powerful "Object Oriented" features.</p>

        <h3>Starting Out</h3>
        <p>C++ uses "Header files" to bring in features. To print text, we include the <code>iostream</code> tool.</p>
        <ul>
          <li><strong>Output</strong>: <code>std::cout << "Hello"</code></li>
          <li><strong>Main</strong>: All code starts inside the <code>int main() { ... }</code> function.</li>
        </ul>
        <div class="code-block"><span class="keyword">#include</span> &lt;iostream&gt;
<span class="keyword">int</span> <span class="function">main</span>() {
    <span class="keyword">std</span>::cout << <span class="string">"System Initialized."</span> << <span class="keyword">std</span>::endl;
    <span class="keyword">return</span> <span class="number">0</span>;
}</div>

        <h2>2. Namespaces</h2>
        <p>Namespaces prevent naming conflicts. The standard library resides in <code>std</code>.</p>
        <div class="code-block"><span class="keyword">using namespace std</span>; <span class="comment">// Use with caution</span></div>

        <h2>3. Standard I/O (cin/cout)</h2>
        <div class="code-block"><span class="keyword">int</span> data;
cout << <span class="string">"Enter Code: "</span>;
cin >> data;</div>

        <h2>4. Compilation with g++</h2>
        <div class="code-block"><span class="comment">// command: g++ -o app main.cpp</span>
<span class="comment">// run: ./app</span></div>

        <h2>5. Fast Execution</h2>
        <p>C++ compiles directly to machine code, bypassing virtual machines for maximum speed.</p>
      `,
      summary: 'C++ provides direct hardware access and high performance. Understanding the standard I/O stream and compilation process is fundamental for systems programming.'
    },
    {
      title: 'Variables & Memory',
      content: `
        <p>C++ gives you the power to manage memory manually, which is both an advantage and a responsibility.</p>
        
        <h2>1. Fundamental Types</h2>
        <div class="code-block"><span class="keyword">int</span> x = <span class="number">10</span>;
<span class="keyword">float</span> y = <span class="number">2.5f</span>;
<span class="keyword">char</span> c = <span class="string">'h'</span>;
<span class="keyword">bool</span> active = <span class="keyword">true</span>;</div>

        <h2>2. Pointers</h2>
        <p>Pointers store the memory address of another variable.</p>
        <div class="code-block"><span class="keyword">int</span> val = <span class="number">5</span>;
<span class="keyword">int</span>* p = &val; <span class="comment">// Address operator</span>
cout << *p;    <span class="comment">// De-referencing</span></div>

        <h2>3. References</h2>
        <p>A reference is an alias—it must be initialized and cannot be reassigned.</p>
        <div class="code-block"><span class="keyword">int</span>& ref = val;</div>

        <h2>4. Dynamic Memory (Heap)</h2>
        <div class="code-block"><span class="keyword">int</span>* p = <span class="keyword">new</span> <span class="keyword">int</span>(<span class="number">100</span>);
<span class="keyword">delete</span> p; <span class="comment">// Critical to prevent leaks</span></div>

        <h2>5. The Stack vs Heap</h2>
        <p>Stack memory is automatic and small; Heap memory is manual and large.</p>
      `,
      summary: 'Mastering pointers and references is the core of C++ proficiency. Always pair every "new" with a "delete" to ensure stable, leak-free applications.'
    },
    {
      title: 'Control Flow & Loops',
      content: `
        <p>Modern C++ provides several ways to iterate through data and branch logic efficiently.</p>
        
        <h2>1. Conditionals</h2>
        <div class="code-block"><span class="keyword">if</span> (val &gt; <span class="number">0</span>) {
    <span class="function">process</span>();
} <span class="keyword">else</span> {
    <span class="function">wait</span>();
}</div>

        <h2>2. Switch Statement</h2>
        <div class="code-block"><span class="keyword">switch</span>(code) {
    <span class="keyword">case</span> <span class="number">1</span>: <span class="function">init</span>(); <span class="keyword">break</span>;
    <span class="keyword">default</span>: <span class="function">fail</span>();
}</div>

        <h2>3. Range-based For Loop</h2>
        <div class="code-block"><span class="keyword">int</span> arr[] = {<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>};
<span class="keyword">for</span> (<span class="keyword">int</span> x : arr) {
    cout << x;
}</div>

        <h2>4. While Cycles</h2>
        <div class="code-block"><span class="keyword">while</span> (active) {
    <span class="function">update</span>();
}</div>

        <h2>5. Initialization in if</h2>
        <div class="code-block"><span class="keyword">if</span> (<span class="keyword">int</span> s = <span class="function">getStatus</span>(); s == <span class="number">1</span>) {
    cout << <span class="string">"Ready"</span>;
}</div>
      `,
      summary: 'C++ supports standard branching and loops. Range-based for loops are the preferred way to iterate over containers, providing safety and readability.'
    },
    {
      title: 'Functions & Overloading',
      content: `
        <p>Functions in C++ are highly configurable, supporting overloading and inline optimization.</p>
        
        <h2>1. Basic Functions</h2>
        <div class="code-block"><span class="keyword">void</span> <span class="function">greet</span>() { cout << <span class="string">"Hi"</span>; }</div>

        <h2>2. Function Overloading</h2>
        <div class="code-block"><span class="keyword">void</span> <span class="function">print</span>(<span class="keyword">int</span> i) { ... }
<span class="keyword">void</span> <span class="function">print</span>(String s) { ... }</div>

        <h2>3. Default Parameters</h2>
        <div class="code-block"><span class="keyword">void</span> <span class="function">config</span>(<span class="keyword">int</span> port = <span class="number">8080</span>) { ... }</div>

        <h2>4. Inline Functions</h2>
        <p>Suggestions to the compiler to expand code locally for performance.</p>
        <div class="code-block"><span class="keyword">inline int</span> <span class="function">add</span>(<span class="keyword">int</span> a, <span class="keyword">int</span> b) { <span class="keyword">return</span> a + b; }</div>

        <h2>5. Recursion</h2>
        <div class="code-block"><span class="keyword">int</span> <span class="function">fact</span>(<span class="keyword">int</span> n) {
    <span class="keyword">return</span> (n <= <span class="number">1</span>) ? <span class="number">1</span> : n * fact(n-<span class="number">1</span>);
}</div>
      `,
      summary: 'Functions form the smallest logic units in C++. Use overloading to handle different types and inline functions to optimize small, frequently called logic.'
    },
    {
      title: 'Object-Oriented C++',
      content: `
        <p>C++ uses classes to model real-world entities with explicit control over data layout and life cycles.</p>
        
        <h2>1. Classes & Access Control</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">Player</span> {
<span class="keyword">private</span>:
    <span class="keyword">int</span> id;
<span class="keyword">public</span>:
    <span class="function">Player</span>() : id(<span class="number">0</span>) {} <span class="comment">// Init list</span>
};</div>

        <h2>2. The 'this' Pointer</h2>
        <div class="code-block"><span class="keyword">void</span> <span class="function">sync</span>(<span class="keyword">int</span> id) { <span class="keyword">this</span>->id = id; }</div>

        <h2>3. Constructors & Destructors</h2>
        <div class="code-block"><span class="keyword">~Player</span>() { <span class="comment">// Runs on destruction</span>
    <span class="keyword">delete</span> buf;
}</div>

        <h2>4. Const Member Functions</h2>
        <div class="code-block"><span class="keyword">int</span> <span class="function">getId</span>() <span class="keyword">const</span> { <span class="keyword">return</span> id; }</div>

        <h2>5. Static Members</h2>
        <div class="code-block"><span class="keyword">static int</span> totalBots;
<span class="keyword">static void</span> <span class="function">count</span>() { ... }</div>
      `,
      summary: 'Classes organize C++ code into reusable objects. Use access modifiers to protect data and constructors/destructors to manage resource lifecycles effectively.'
    },
    {
      title: 'Inheritance & STL',
      content: `
        <p>Inheritance allows hierarchy; the Standard Template Library (STL) provides optimized utilities.</p>
        
        <h2>1. Inheritance</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">Admin</span> : <span class="keyword">public</span> <span class="function">User</span> { ... };</div>

        <h2>2. Virtual Functions (Polymorphism)</h2>
        <div class="code-block"><span class="keyword">virtual void</span> <span class="function">draw</span>() = <span class="number">0</span>; <span class="comment">// Pure virtual</span></div>

        <h2>3. STL Vectors</h2>
        <div class="code-block"><span class="keyword">std</span>::vector&lt;<span class="keyword">int</span>&gt; v = {<span class="number">1</span>, <span class="number">2</span>};
v.<span class="function">push_back</span>(<span class="number">3</span>);</div>

        <h2>4. STL Maps & Sets</h2>
        <div class="code-block"><span class="keyword">std</span>::map&lt;String, <span class="keyword">int</span>&gt; scores;
scores[<span class="string">"Vault"</span>] = <span class="number">100</span>;</div>

        <h2>5. STL Algorithms</h2>
        <div class="code-block"><span class="function">sort</span>(v.<span class="function">begin</span>(), v.<span class="function">end</span>());</div>
      `,
      summary: 'Inheritance enables polymorphism through virtual functions. The STL is a collection of high-performance containers and algorithms essential for modern C++ development.'
    },
    {
      title: 'Templates & Generics',
      content: `
        <p>Templates allow you to write code that works with any data type, promoting maximum reuse.</p>
        
        <h2>1. Function Templates</h2>
        <div class="code-block"><span class="keyword">template</span> &lt;<span class="keyword">typename</span> T&gt;
T <span class="function">add</span>(T a, T b) { <span class="keyword">return</span> a + b; }</div>

        <h2>2. Class Templates</h2>
        <div class="code-block"><span class="keyword">template</span> &lt;<span class="keyword">class</span> T&gt;
<span class="keyword">class</span> <span class="function">Box</span> { T data; };</div>

        <h2>3. Template Specialization</h2>
        <div class="code-block"><span class="keyword">template</span> &lt;&gt;
<span class="keyword">class</span> <span class="function">Box</span>&lt;<span class="keyword">bool</span>&gt; { ... };</div>

        <h2>4. The 'auto' Keyword</h2>
        <div class="code-block"><span class="keyword">auto</span> it = v.<span class="function">begin</span>(); <span class="comment">// Type inferred</span></div>

        <h2>5. Generic Algorithms</h2>
        <p>Template-based code is checked at compile-time, ensuring zero run-time overhead.</p>
      `,
      summary: 'Templates are the backbone of generic programming in C++. They allow you to define blueprints for classes and functions that can handle any data type with type safety.'
    },
    {
      title: 'Modern C++ Features',
      content: `
        <p>C++11 and later introduced powerful features that make the language safer and more expressive.</p>
        
        <h2>1. Smart Pointers</h2>
        <div class="code-block"><span class="keyword">auto</span> p = make_shared&lt;<span class="function">Bot</span>&gt;(); <span class="comment">// Ref counted</span>
<span class="keyword">auto</span> u = make_unique&lt;<span class="function">Bot</span>&gt;(); <span class="comment">// Exclusive</span></div>

        <h2>2. Lambda Expressions</h2>
        <div class="code-block"><span class="keyword">auto</span> f = [](int x) { return x * x; };</div>

        <h2>3. Multithreading</h2>
        <div class="code-block"><span class="keyword">std</span>::thread <span class="function">t1</span>(<span class="function">process</span>);
t1.<span class="function">join</span>();</div>

        <h2>4. Mutex & Locks</h2>
        <div class="code-block"><span class="keyword">std</span>::mutex mtx;
<span class="keyword">lock_guard</span>&lt;<span class="keyword">mutex</span>&gt; lock(mtx);</div>

        <h2>5. C++20 Concepts</h2>
        <p>Constrain template parameters for clearer error messages and better API design.</p>
      `,
      summary: 'Modern C++ focuses on RAII and memory safety through smart pointers. Multi-threading and lambdas allow for high-performance, asynchronous application architectures.'
    }
  ],
  c: [
    {
      title: 'Introduction to C',
      content: `
        <p>C is one of the oldest and most important programming languages. It is known as a "Middle-level" language because it is close to how the computer actually works.</p>

        <h3>Why Learn C?</h3>
        <p>Almost every modern operating system (like Windows, macOS, and Linux) is written in C. Understanding C helps you understand how computers manage memory and tasks.</p>

        <h3>Your First Program</h3>
        <p>To see text on your screen, we use the <code>printf()</code> function. Every C program must have a "main" function where the execution starts.</p>
        <ul>
          <li><strong>Output</strong>: Use <code>printf("Hello C")</code></li>
          <li><strong>Headers</strong>: We use <code>#include &lt;stdio.h&gt;</code> to get the printing tools.</li>
          <li><strong>Main</strong>: Code goes inside <code>int main() { ... }</code>.</li>
        </ul>
        <h2>1. Program Structure</h2>
        <div class="code-block"><span class="keyword">#include</span> &lt;stdio.h&gt;
<span class="keyword">int</span> <span class="function">main</span>() {
    <span class="function">printf</span>(<span class="string">"C-Core Initialized.\\n"</span>);
    <span class="keyword">return</span> <span class="number">0</span>;
}</div>

        <h2>2. Standard Library (stdio)</h2>
        <p>Input and output are handled via streams. <code>printf</code> and <code>scanf</code> are the workhorses of C I/O.</p>

        <h2>3. Compilation with GCC</h2>
        <p>The GNU Compiler Collection (GCC) is the industry standard for C compilation.</p>
        <div class="code-block"><span class="comment">// Command: gcc main.c -o app</span>
<span class="comment">// Run: ./app</span></div>

        <h2>4. Minimalist Philosophy</h2>
        <p>C lacks built-in garbage collection or complex OOP structures, offering maximum control and predictable performance.</p>

        <h2>5. The Main Function</h2>
        <p>Execution always begins in <code>main</code>, which must return an integer status to the OS.</p>
      `,
      summary: 'C is the "mother of all languages," offering unmatched control over hardware. Learning C build systems (GCC) and program entry points is the first step in systems engineering.'
    },
    {
      title: 'Data Types & Variables',
      content: `
        <p>In C, variables are typed memory locations. Understanding their size and range is critical for memory-constrained environments.</p>
        
        <h2>1. Fundamental Types</h2>
        <div class="code-block"><span class="keyword">int</span> x = <span class="number">10</span>;           <span class="comment">// Typically 4 bytes</span>
<span class="keyword">char</span> c = <span class="string">'A'</span>;         <span class="comment">// 1 byte</span>
<span class="keyword">float</span> f = <span class="number">3.14f</span>;       <span class="comment">// 4 bytes</span>
<span class="keyword">double</span> d = <span class="number">2.718</span>;      <span class="comment">// 8 bytes</span></div>

        <h2>2. Format Specifiers</h2>
        <div class="code-block"><span class="function">printf</span>(<span class="string">"Int: %d, Char: %c, Float: %f"</span>, x, c, f);</div>

        <h2>3. The sizeof Operator</h2>
        <div class="code-block"><span class="function">printf</span>(<span class="string">"Size: %zu"</span>, <span class="keyword">sizeof</span>(<span class="keyword">int</span>));</div>

        <h2>4. Constants & Modifiers</h2>
        <div class="code-block"><span class="keyword">const int</span> LIMIT = <span class="number">100</span>;
<span class="keyword">unsigned int</span> count = <span class="number">50</span>; <span class="comment">// Only non-negative</span></div>

        <h2>5. Arrays (Fixed Size)</h2>
        <div class="code-block"><span class="keyword">int</span> scores[<span class="number">5</span>] = {<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>, <span class="number">4</span>, <span class="number">5</span>};</div>
      `,
      summary: 'C has a small set of primitive types. Mastering format specifiers and the sizeof operator is essential for precise data manipulation and debugging.'
    },
    {
      title: 'Control Structures',
      content: `
        <p>C uses standard procedural flow control to build complex logic from simple gates.</p>
        
        <h2>1. Decision Making</h2>
        <div class="code-block"><span class="keyword">if</span> (val >= <span class="number">10</span>) {
    <span class="function">trigger</span>();
} <span class="keyword">else</span> {
    <span class="function">wait</span>();
}</div>

        <h2>2. Switch-Case</h2>
        <div class="code-block"><span class="keyword">switch</span>(option) {
    <span class="keyword">case</span> <span class="number">1</span>: <span class="function">start</span>(); <span class="keyword">break</span>;
    <span class="keyword">default</span>: <span class="function">logError</span>();
}</div>

        <h2>3. For Loops</h2>
        <div class="code-block"><span class="keyword">for</span> (<span class="keyword">int</span> i = <span class="number">0</span>; i &lt; <span class="number">10</span>; i++) {
    <span class="function">printf</span>(<span class="string">"%d "</span>, i);
}</div>

        <h2>4. While & Do-While</h2>
        <div class="code-block"><span class="keyword">while</span> (active) {
    <span class="function">poll</span>();
}</div>

        <h2>5. Logical Operators</h2>
        <p>Use <code>&&</code> (AND), <code>||</code> (OR), and <code>!</code> (NOT) to combine boolean conditions.</p>
      `,
      summary: 'Branching and iteration in C are straightforward. Loops (for, while) handle repetitive logic, while switch-case provides clean mapping for discrete values.'
    },
    {
      title: 'Pointers & Memory',
      content: `
        <p>Pointers are the most powerful—and dangerous—feature of C. They allow you to manipulate memory addresses directly.</p>
        
        <h2>1. Pointer Basics</h2>
        <div class="code-block"><span class="keyword">int</span> val = <span class="number">20</span>;
<span class="keyword">int</span>* ptr = &val; <span class="comment">// Address-of operator</span>
<span class="function">printf</span>(<span class="string">"%d"</span>, *ptr); <span class="comment">// Dereferencing</span></div>

        <h2>2. Pointer Arithmetic</h2>
        <div class="code-block">ptr++; <span class="comment">// Moves to next memory location</span></div>

        <h2>3. Pointers to Pointers</h2>
        <div class="code-block"><span class="keyword">int</span>** pp = &ptr;</div>

        <h2>4. Null Pointers</h2>
        <div class="code-block"><span class="keyword">int</span>* p = <span class="keyword">NULL</span>; <span class="comment">// Safety check</span></div>

        <h2>5. The Address Space</h2>
        <p>Variables on the stack have fixed addresses determined by the scope.</p>
      `,
      summary: 'Pointers store memory addresses. Mastering address manipulation via the & and * operators is the gateway to advanced C concepts like dynamic memory and data structures.'
    },
    {
      title: 'Functions & Scope',
      content: `
        <p>Functions encapsulate logic, while scope rules define where variables can be accessed.</p>
        
        <h2>1. Function Prototypes</h2>
        <div class="code-block"><span class="keyword">int</span> <span class="function">calc</span>(<span class="keyword">int</span>, <span class="keyword">int</span>); <span class="comment">// Declaration</span></div>

        <h2>2. Pass by Value vs Address</h2>
        <div class="code-block"><span class="keyword">void</span> <span class="function">reset</span>(<span class="keyword">int</span>* p) { *p = <span class="number">0</span>; }
<span class="function">reset</span>(&val); <span class="comment">// Modifies original</span></div>

        <h2>3. Recursion</h2>
        <div class="code-block"><span class="keyword">int</span> <span class="function">sum</span>(<span class="keyword">int</span> n) {
    <span class="keyword">if</span> (n <= <span class="number">0</span>) <span class="keyword">return</span> <span class="number">0</span>;
    <span class="keyword">return</span> n + <span class="function">sum</span>(n - <span class="number">1</span>);
}</div>

        <h2>4. Global vs Local Scope</h2>
        <p>Variables declared outside functions are Global; inside are Local.</p>

        <h2>5. The static Keyword</h2>
        <div class="code-block"><span class="keyword">static int</span> calls = <span class="number">0</span>; <span class="comment">// Persists within function</span></div>
      `,
      summary: 'C uses functional decomposition. Use pointers to pass data by reference for modification, and understand variable scope to manage memory and visibility.'
    },
    {
      title: 'Dynamic Memory',
      content: `
        <p>Allocate memory on the heap at runtime for data structures whose size is unknown during compilation.</p>
        
        <h2>1. malloc & free</h2>
        <div class="code-block"><span class="keyword">int</span>* arr = (<span class="keyword">int</span>*)<span class="function">malloc</span>(<span class="number">10</span> * <span class="keyword">sizeof</span>(<span class="keyword">int</span>));
<span class="function">free</span>(arr); <span class="comment">// Mandatory</span></div>

        <h2>2. calloc (Clear Allocated)</h2>
        <div class="code-block"><span class="keyword">int</span>* cleanArr = (<span class="keyword">int</span>*)<span class="function">calloc</span>(<span class="number">10</span>, <span class="keyword">sizeof</span>(<span class="keyword">int</span>));</div>

        <h2>3. realloc (Resize)</h2>
        <div class="code-block">arr = (<span class="keyword">int</span>*)<span class="function">realloc</span>(arr, <span class="number">20</span> * <span class="keyword">sizeof</span>(<span class="keyword">int</span>));</div>

        <h2>4. Memory Leaks</h2>
        <p>Failing to call <code>free()</code> results in your program consuming more and more RAM.</p>

        <h2>5. Void Pointers</h2>
        <div class="code-block"><span class="keyword">void</span>* generic = <span class="function">malloc</span>(<span class="number">100</span>);</div>
      `,
      summary: 'Dynamic memory management is manual in C. Master the heap allocation API (malloc/free) to build flexible programs, but beware of leaks and segmentation faults.'
    },
    {
      title: 'Structs & Unions',
      content: `
        <p>Group related variables into custom data structures (Structs) or share memory between variables (Unions).</p>
        
        <h2>1. Defining Structs</h2>
        <div class="code-block"><span class="keyword">struct</span> <span class="function">User</span> {
    <span class="keyword">int</span> id;
    <span class="keyword">char</span> name[<span class="number">20</span>];
};</div>

        <h2>2. accessing Members</h2>
        <div class="code-block"><span class="keyword">struct</span> <span class="function">User</span> u1;
u1.id = <span class="number">101</span>;</div>

        <h2>3. Struct Pointers (Arrow operator)</h2>
        <div class="code-block"><span class="keyword">struct</span> <span class="function">User</span>* ptr = &u1;
ptr-&gt;id = <span class="number">102</span>;</div>

        <h2>4. Unions</h2>
        <div class="code-block"><span class="keyword">union</span> <span class="function">Store</span> {
    <span class="keyword">int</span> i;
    <span class="keyword">float</span> f; <span class="comment">// Share same memory</span>
};</div>

        <h2>5. typedef Aliasing</h2>
        <div class="code-block"><span class="keyword">typedef struct</span> <span class="function">User</span> <span class="function">UserType</span>;</div>
      `,
      summary: 'Structs enable data abstraction in procedural C. Use the arrow operator (->) for pointer-based access and typedef to create cleaner, more readable type names.'
    },
    {
      title: 'File I/O & Preprocessor',
      content: `
        <p>Handle data persistence and automate code generation before the compiler takes over.</p>
        
        <h2>1. File Streams</h2>
        <div class="code-block"><span class="keyword">FILE</span>* f = <span class="function">fopen</span>(<span class="string">"data.txt"</span>, <span class="string">"r"</span>);
<span class="function">fclose</span>(f);</div>

        <h2>2. Reading/Writing</h2>
        <div class="code-block"><span class="function">fprintf</span>(f, <span class="string">"Log: %s"</span>, msg);
<span class="function">fscanf</span>(f, <span class="string">"%d"</span>, &val);</div>

        <h2>3. Preprocessor Macros</h2>
        <div class="code-block"><span class="keyword">#define</span> PI <span class="number">3.14159</span>
<span class="keyword">#define</span> <span class="function">SQ</span>(x) ((x)*(x))</div>

        <h2>4. Conditional Compilation</h2>
        <div class="code-block"><span class="keyword">#ifdef</span> DEBUG
    <span class="function">printf</span>(<span class="string">"Verbose Log..."</span>);
<span class="keyword">#endif</span></div>

        <h2>5. Binary I/O</h2>
        <div class="code-block"><span class="function">fread</span>(&data, <span class="keyword">sizeof</span>(data), <span class="number">1</span>, file);</div>
      `,
      summary: 'C uses file pointers for I/O. The preprocessor handles macros and conditional logic before compilation, serving as a powerful tool for configuration and efficiency.'
    }
  ],
  rust: [
    {
      title: 'Rust Fundamentals',
      content: `
        <p>Rust is a modern language designed for safety and speed. It prevents common mistakes that cause programs to crash or be hacked.</p>

        <h3>Why Rust?</h3>
        <p>Rust is "Memory Safe". This means it automatically manages the computer's memory without needing a "Garbage Collector" like Java or Python. It's used for web browsers and high-performance servers.</p>

        <h3>Printing to Console</h3>
        <p>In Rust, we use <code>println!()</code> to show messages. The <code>!</code> means it's a "Macro", a special kind of function.</p>
        <ul>
          <li><strong>Output</strong>: <code>println!("Hello Rust")</code></li>
          <li><strong>Variables</strong>: Use <code>let</code> to name data.</li>
          <li><strong>Structure</strong>: Code lives inside <code>fn main() { ... }</code>.</li>
        </ul>
        <h2>1. The Toolchain (rustup & cargo)</h2>
        <p><code>rustup</code> manages Rust versions, while <code>cargo</code> is the build system and package manager.</p>
        <div class="code-block"><span class="comment">// Create new project</span>
cargo new app && cd app
cargo run</div>

        <h2>2. Variables & Mutability</h2>
        <div class="code-block"><span class="keyword">let</span> x = <span class="number">5</span>; <span class="comment">// Immutable by default</span>
<span class="keyword">let mut</span> y = <span class="number">10</span>; <span class="comment">// Mutable</span></div>

        <h2>3. Shadowing</h2>
        <div class="code-block"><span class="keyword">let</span> spaces = <span class="string">"   "</span>;
<span class="keyword">let</span> spaces = spaces.<span class="function">len</span>(); <span class="comment">// Reuse name with different type</span></div>

        <h2>4. Constants</h2>
        <div class="code-block"><span class="keyword">const</span> <span class="keyword">MAX_POINTS</span>: <span class="keyword">u32</span> = <span class="number">100_000</span>;</div>

        <h2>5. Functions</h2>
        <div class="code-block"><span class="keyword">fn</span> <span class="function">main</span>() {
    <span class="function">println!</span>(<span class="string">"Rust Engaged."</span>);
}</div>
      `,
      summary: 'Rust provides safety and performance. Use Cargo to manage your projects and remember that variables are immutable by default to prevent accidental state changes.'
    },
    {
      title: 'Ownership & Borrowing',
      content: `
        <p>Ownership is Rust\'s most unique feature. It allows the compiler to manage memory without a runtime garbage collector.</p>
        
        <h2>1. Ownership Rules</h2>
        <ul>
            <li>Each value has a variable called its owner.</li>
            <li>There can only be one owner at a time.</li>
            <li>When the owner goes out of scope, the value is dropped.</li>
        </ul>

        <h2>2. Move Semantics</h2>
        <div class="code-block"><span class="keyword">let</span> s1 = String::<span class="function">from</span>(<span class="string">"hello"</span>);
<span class="keyword">let</span> s2 = s1; <span class="comment">// s1 is MOVED to s2 and is no longer valid</span></div>

        <h2>3. Borrowing (References)</h2>
        <div class="code-block"><span class="keyword">fn</span> <span class="function">calc</span>(s: &String) { ... } <span class="comment">// & denotes a reference</span></div>

        <h2>4. Mutable References</h2>
        <div class="code-block"><span class="keyword">let mut</span> s = String::<span class="function">from</span>(<span class="string">"A"</span>);
<span class="keyword">let</span> r = &mut s; <span class="comment">// Only ONE mutable reference allowed per scope</span></div>

        <h2>5. Slices</h2>
        <div class="code-block"><span class="keyword">let</span> src = <span class="string">"Hello World"</span>;
<span class="keyword">let</span> word = &src[<span class="number">0</span>..<span class="number">5</span>];</div>
      `,
      summary: 'Ownership ensures memory safety at compile-time. Borrowing allows multiple parts of code to access data without transferring ownership, maintaining strict safety guarantees.'
    },
    {
      title: 'Enums & Pattern Matching',
      content: `
        <p>Enums in Rust are algebraic data types, allowing variants to hold different types and amounts of data.</p>
        
        <h2>1. Defining Enums</h2>
        <div class="code-block"><span class="keyword">enum</span> <span class="function">Message</span> {
    <span class="function">Quit</span>,
    <span class="function">Move</span> { x: <span class="keyword">i32</span>, y: <span class="keyword">i32</span> },
    <span class="function">Write</span>(String),
}</div>

        <h2>2. Match Expression</h2>
        <div class="code-block"><span class="keyword">match</span> msg {
    Message::<span class="function">Quit</span> => <span class="function">println!</span>(<span class="string">"Exiting"</span>),
    Message::<span class="function">Write</span>(text) => <span class="function">println!</span>(<span class="string">"{}"</span>, text),
}</div>

        <h2>3. Option Enum</h2>
        <div class="code-block"><span class="keyword">let</span> some_num = <span class="function">Some</span>(<span class="number">5</span>);
<span class="keyword">let</span> no_num: <span class="keyword">Option</span>&lt;<span class="keyword">i32</span>&gt; = <span class="keyword">None</span>;</div>

        <h2>4. Result Enum (Error handling)</h2>
        <div class="code-block"><span class="keyword">enum</span> <span class="keyword">Result</span>&lt;T, E&gt; { <span class="function">Ok</span>(T), <span class="function">Err</span>(E) }</div>

        <h2>5. if-let Control Flow</h2>
        <div class="code-block"><span class="keyword">if let</span> <span class="function">Some</span>(val) = x { <span class="function">println!</span>(<span class="string">"{}"</span>, val); }</div>
      `,
      summary: 'Enums and Pattern Matching allow for expressive and safe code. Use Option to represent nullability and match to ensure all data variants are handled.'
    },
    {
      title: 'Structs & Implementation',
      content: `
        <p>Structs allow you to group related data into custom types, with implementation blocks for defining behavior.</p>
        
        <h2>1. Struct Definition</h2>
        <div class="code-block"><span class="keyword">struct</span> <span class="function">User</span> {
    active: <span class="keyword">bool</span>,
    username: String,
}</div>

        <h2>2. Tuple Structs</h2>
        <div class="code-block"><span class="keyword">struct</span> <span class="function">Color</span>(<span class="keyword">i32</span>, <span class="keyword">i32</span>, <span class="keyword">i32</span>);</div>

        <h2>3. impl Blocks (Methods)</h2>
        <div class="code-block"><span class="keyword">impl</span> <span class="function">User</span> {
    <span class="keyword">fn</span> <span class="function">get_name</span>(&self) -> &String { &<span class="keyword">self</span>.username }
}</div>

        <h2>4. Associated Functions (Static)</h2>
        <div class="code-block"><span class="keyword">impl</span> <span class="function">User</span> {
    <span class="keyword">fn</span> <span class="function">new</span>(name: String) -> <span class="keyword">User</span> { ... }
}</div>

        <h2>5. Instantiation</h2>
        <div class="code-block"><span class="keyword">let</span> u1 = <span class="function">User</span> { active: <span class="keyword">true</span>, username: String::<span class="function">from</span>(<span class="string">"Neo"</span>) };</div>
      `,
      summary: 'Structs model data in Rust. Use impl blocks to group logic with data, and associated functions like "new" to provide standardized instance creation.'
    },
    {
      title: 'Traits & Generics',
      content: `
        <p>Traits define shared behavior, while generics allow you to write code that works across many types.</p>
        
        <h2>1. Generics</h2>
        <div class="code-block"><span class="keyword">fn</span> <span class="function">largest</span>&lt;T&gt;(list: &[T]) -> T { ... }</div>

        <h2>2. Trait Definition</h2>
        <div class="code-block"><span class="keyword">pub trait</span> <span class="function">Summary</span> {
    <span class="keyword">fn</span> <span class="function">summarize</span>(&self) -> String;
}</div>

        <h2>3. Implementing Traits</h2>
        <div class="code-block"><span class="keyword">impl</span> Summary <span class="keyword">for</span> NewsArticle {
    <span class="keyword">fn</span> <span class="function">summarize</span>(&self) -> String { ... }
}</div>

        <h2>4. Trait Bounds</h2>
        <div class="code-block"><span class="keyword">pub fn</span> <span class="function">notify</span>&lt;T: Summary&gt;(item: &T) { ... }</div>

        <h2>5. Default Implementations</h2>
        <p>Traits can provide default method logic that implementors can override if needed.</p>
      `,
      summary: 'Traits provide a system for polymorphism in Rust. Use generics with trait bounds to create flexible and reusable components that maintain absolute type safety.'
    },
    {
      title: 'Error Handling',
      content: `
        <p>Rust groups errors into Unrecoverable (panic!) and Recoverable (Result) categories.</p>
        
        <h2>1. panic! Macro</h2>
        <p>Used for unrecoverable errors like out-of-bounds access.</p>
        <div class="code-block"><span class="function">panic!</span>(<span class="string">"System Failure"</span>);</div>

        <h2>2. Returning Results</h2>
        <div class="code-block"><span class="keyword">fn</span> <span class="function">read_file</span>() -> <span class="keyword">Result</span>&lt;String, io::Error&gt; { ... }</div>

        <h2>3. The ? Operator</h2>
        <p>Automatically propagates errors up the call stack.</p>
        <div class="code-block"><span class="keyword">let</span> f = File::<span class="function">open</span>(<span class="string">"log.txt"</span>)?;</div>

        <h2>4. expect & unwrap</h2>
        <div class="code-block"><span class="keyword">let</span> f = File::<span class="function">open</span>(<span class="string">"a.txt"</span>).<span class="function">expect</span>(<span class="string">"Need file!"</span>);</div>

        <h2>5. Custom Error Types</h2>
        <p>Implement the <code>std::error::Error</code> trait for your own error structures.</p>
      `,
      summary: 'Rust forces you to handle errors explicitly. Use Result for expected failure cases and the ? operator to keep your code clean and readable during propagation.'
    },
    {
      title: 'Lifetimes & Smart Pointers',
      content: `
        <p>Lifetimes ensure references are valid as long as we need them; smart pointers provide extra capabilities over standard refs.</p>
        
        <h2>1. Generic Lifetimes</h2>
        <div class="code-block"><span class="keyword">fn</span> <span class="function">longest</span>&lt;'a&gt;(x: &'a str, y: &'a str) -> &'a str { ... }</div>

        <h2>2. Box&lt;T&gt; (Heap)</h2>
        <div class="code-block"><span class="keyword">let</span> b = <span class="keyword">Box</span>::<span class="function">new</span>(<span class="number">5</span>);</div>

        <h2>3. Rc&lt;T&gt; (Ref Counted)</h2>
        <p>Enables multiple ownership in single-threaded scenarios.</p>
        <div class="code-block"><span class="keyword">let</span> r = <span class="keyword">Rc</span>::<span class="function">new</span>(v);</div>

        <h2>4. RefCell&lt;T&gt; (Interior Mutability)</h2>
        <p>Mutate data even when there are immutable references to it (checked at runtime).</p>

        <h2>5. Lifetime Elision</h2>
        <p>The compiler can often infer lifetimes automatically based on standard patterns.</p>
      `,
      summary: 'Lifetimes prevent dangling references. Smart pointers like Box and Rc provide flexible memory management patterns while upholding Rust\'s strict safety rules.'
    },
    {
      title: 'Concurrency & Iterators',
      content: `
        <p>Rust makes concurrency "fearless" by catching thread-safety bugs at compile time.</p>
        
        <h2>1. Thread Spawning</h2>
        <div class="code-block">thread::<span class="function">spawn</span>(|| { ... });</div>

        <h2>2. Message Passing (Channels)</h2>
        <div class="code-block"><span class="keyword">let</span> (tx, rx) = mpsc::<span class="function">channel</span>();</div>

        <h2>3. Shared State (Arc & Mutex)</h2>
        <div class="code-block"><span class="keyword">let</span> counter = <span class="keyword">Arc</span>::<span class="function">new</span>(<span class="keyword">Mutex</span>::<span class="function">new</span>(<span class="number">0</span>));</div>

        <h2>4. Iterators & Closures</h2>
        <div class="code-block"><span class="keyword">let</span> v2: <span class="keyword">Vec</span>&lt;_&gt; = v1.<span class="keyword">iter</span>().<span class="function">map</span>(|x| x + <span class="number">1</span>).<span class="function">collect</span>();</div>

        <h2>5. The Send & Sync Traits</h2>
        <p>Markers that indicate if types can be safely transferred or accessed across threads.</p>
      `,
      summary: 'Concurrency in Rust is safe by design. Use message passing or atomic reference counting (Arc) with Mutex to build high-performance, thread-safe applications.'
    }
  ],
  go: [
    {
      title: 'Go Basics',
      content: `
        <p>Go (also called Golang) was created at Google to make building large, reliable software easy. It is famous for its simplicity and speed.</p>

        <h3>Why Go?</h3>
        <p>Go is very easy to read and has built-in support for "Concurrency" (doing many things at once). It's the language behind tools like Docker and Kubernetes.</p>

        <h3>The Basics</h3>
        <p>Go uses "Packages" to organize code. The most common package is <code>fmt</code> (short for format), which we use for printing.</p>
        <ul>
          <li><strong>Output</strong>: <code>fmt.Println("Hello Go")</code></li>
          <li><strong>Packages</strong>: Every file starts with <code>package main</code>.</li>
          <li><strong>Imports</strong>: Use <code>import "fmt"</code> to get printing tools.</li>
        </ul>
        <h2>1. The Go Workspace</h2>
        <p>Go uses a module-based system. Initialize your project with <code>go mod</code>.</p>
        <div class="code-block"><span class="comment">// Setup</span>
go mod init dev_platform
<span class="comment">// Build and run</span>
go run main.go</div>

        <h2>2. Package Anatomy</h2>
        <div class="code-block"><span class="keyword">package</span> main
<span class="keyword">import</span> <span class="string">"fmt"</span>
<span class="keyword">func</span> <span class="function">main</span>() {
    fmt.<span class="function">Println</span>(<span class="string">"Go-Core Standby."</span>)
}</div>

        <h2>3. Zero Values</h2>
        <p>Variables without initialization get a default "zero value" (0 for ints, "" for strings, false for bools).</p>
        
        <h2>4. Compilation</h2>
        <div class="code-block">go build -o app main.go</div>

        <h2>5. Fast Execution</h2>
        <p>Go compiles directly to machine code, offering performance close to C++ with a much simpler syntax.</p>
      `,
      summary: 'Go focuses on simplicity and efficient compilation. Learning the basic package structure and module system is the foundation for building scalable backend services.'
    },
    {
      title: 'Types & Variables',
      content: `
        <p>Go is statically typed, but provides short-hand syntax for type inference within functions.</p>
        
        <h2>1. Variable Declaration</h2>
        <div class="code-block"><span class="keyword">var</span> status <span class="keyword">string</span> = <span class="string">"Active"</span>
<span class="keyword">var</span> x, y <span class="keyword">int</span> = <span class="number">1</span>, <span class="number">2</span></div>

        <h2>2. Short-Hand (:=)</h2>
        <p>The <code>:=</code> operator declares and initializes a variable in one step (only inside functions).</p>
        <div class="code-block">count := <span class="number">10</span></div>

        <h2>3. Built-in Types</h2>
        <div class="code-block"><span class="keyword">uint64</span>, <span class="keyword">float32</span>, <span class="keyword">complex128</span>, <span class="keyword">rune</span> <span class="comment">// (int32)</span></div>

        <h2>4. Constants</h2>
        <div class="code-block"><span class="keyword">const</span> <span class="keyword">API_KEY</span> = <span class="string">"secure-v1"</span></div>

        <h2>5. Type Casting</h2>
        <div class="code-block">f := <span class="keyword">float64</span>(count) <span class="comment">// Explicit conversion required</span></div>
      `,
      summary: 'Go requires explicit type safety. Use short-hand declarations (:=) for productivity within functions, but remember that Go never performs implicit type conversion.'
    },
    {
      title: 'Functions & Errors',
      content: `
        <p>Functions in Go are first-class citizens and support multiple return values, a pattern used for error handling.</p>
        
        <h2>1. Multiple Returns</h2>
        <div class="code-block"><span class="keyword">func</span> <span class="function">swap</span>(a, b <span class="keyword">string</span>) (<span class="keyword">string</span>, <span class="keyword">string</span>) {
    <span class="keyword">return</span> b, a
}</div>

        <h2>2. Named Returns</h2>
        <div class="code-block"><span class="keyword">func</span> <span class="function">split</span>(sum <span class="keyword">int</span>) (x, y <span class="keyword">int</span>) {
    x = sum * <span class="number">4</span> / <span class="number">9</span>
    y = sum - x
    <span class="keyword">return</span> <span class="comment">// "naked" return</span>
}</div>

        <h2>3. Idiomatic Error Handling</h2>
        <div class="code-block">val, err := <span class="function">doWork</span>()
<span class="keyword">if</span> err != <span class="keyword">nil</span> {
    <span class="keyword">return</span> err
}</div>

        <h2>4. Functions as Values</h2>
        <div class="code-block">hypot := <span class="keyword">func</span>(x, y <span class="keyword">float64</span>) <span class="keyword">float64</span> { ... }</div>

        <h2>5. Variadic Functions</h2>
        <div class="code-block"><span class="keyword">func</span> <span class="function">sum</span>(nums ...<span class="keyword">int</span>) { ... }</div>
      `,
      summary: 'Go functions are expressive and flexible. The multiple-return pattern for error handling is a core Go idiom that promotes robust and predictable code.'
    },
    {
      title: 'Control Flow',
      content: `
        <p>Go keeps control structures minimal, using a single loop keyword and powerful switch branching.</p>
        
        <h2>1. If with Init</h2>
        <div class="code-block"><span class="keyword">if</span> v := <span class="function">math.Pow</span>(x, n); v < lim { ... }</div>

        <h2>2. The Only Loop: for</h2>
        <div class="code-block"><span class="comment">// Standard</span>
<span class="keyword">for</span> i := <span class="number">0</span>; i < <span class="number">10</span>; i++ { ... }
<span class="comment">// While-style</span>
<span class="keyword">for</span> active { ... }
<span class="comment">// Infinite</span>
<span class="keyword">for</span> { ... }</div>

        <h2>3. Range Iteration</h2>
        <div class="code-block"><span class="keyword">for</span> i, v := <span class="keyword">range</span> slice {
    fmt.<span class="keyword">Printf</span>(<span class="string">"index %d, value %v"</span>, i, v)
}</div>

        <h2>4. Switch (Implicit break)</h2>
        <div class="code-block"><span class="keyword">switch</span> os := runtime.<span class="keyword">GOOS</span>; os {
    <span class="keyword">case</span> <span class="string">"linux"</span>: <span class="function">init_linux</span>()
    <span class="keyword">default</span>: <span class="function">init_generic</span>()
}</div>

        <h2>5. Type Switch</h2>
        <div class="code-block"><span class="keyword">switch</span> v := i.(<span class="keyword">type</span>) {
    <span class="keyword">case</span> <span class="keyword">int</span>: fmt.<span class="function">Println</span>(<span class="string">"Integer"</span>)
}</div>
      `,
      summary: 'Go simplifies flow control. Use the multifaceted "for" loop for all types of iteration and "switch" with inline initialization for clean branching logic.'
    },
    {
      title: 'Structs & Methods',
      content: `
        <p>Go uses Structs to group data and Receiver Functions to attach behavior, avoiding traditional class-based inheritance.</p>
        
        <h2>1. Struct Definition</h2>
        <div class="code-block"><span class="keyword">type</span> <span class="function">Vertex</span> <span class="keyword">struct</span> {
    X, Y <span class="keyword">int</span>
}</div>

        <h2>2. Struct Literals</h2>
        <div class="code-block">v := <span class="function">Vertex</span>{X: <span class="number">1</span>, Y: <span class="number">2</span>}
p := &<span class="function">Vertex</span>{<span class="number">1</span>, <span class="number">2</span>} <span class="comment">// Pointer to struct</span></div>

        <h2>3. Value Receivers</h2>
        <div class="code-block"><span class="keyword">func</span> (v <span class="function">Vertex</span>) <span class="function">Abs</span>() <span class="keyword">float64</span> { ... }</div>

        <h2>4. Pointer Receivers</h2>
        <p>Necessary to modify the receiver instance or avoid large copy overhead.</p>
        <div class="code-block"><span class="keyword">func</span> (v *<span class="function">Vertex</span>) <span class="function">Scale</span>(f <span class="keyword">float64</span>) {
    v.X *= f; v.Y *= f
}</div>

        <h2>5. Internal Pointers</h2>
        <p>Go automatically handles dereferencing when calling methods on pointers.</p>
      `,
      summary: 'Structs and methods provide encapsulation in Go. Use pointer receivers whenever you need to modify an object or optimize for large data structures.'
    },
    {
      title: 'Interfaces & Composition',
      content: `
        <p>Interfaces in Go are implemented implicitly, providing a flexible decoupled system for polymorphism.</p>
        
        <h2>1. Defining Interfaces</h2>
        <div class="code-block"><span class="keyword">type</span> <span class="function">Abser</span> <span class="keyword">interface</span> {
    <span class="function">Abs</span>() <span class="keyword">float64</span>
}</div>

        <h2>2. Implicit Implementation</h2>
        <p>A type implements an interface by simply having the required methods. No "implements" keyword.</p>

        <h2>3. Empty Interface (any)</h2>
        <div class="code-block"><span class="keyword">func</span> <span class="function">describe</span>(i <span class="keyword">interface{}</span>) { ... }</div>

        <h2>4. Interface Embedding (Composition)</h2>
        <div class="code-block"><span class="keyword">type</span> <span class="function">ReadWriter</span> <span class="keyword">interface</span> {
    Reader
    Writer
}</div>

        <h2>5. Type Assertions</h2>
        <div class="code-block">s, ok := i.(<span class="keyword">string</span>)</div>
      `,
      summary: 'Go\'s implicit interfaces enable powerful decoupling. Design small interfaces (1-3 methods) and use composition to build complex, flexible system architectures.'
    },
    {
      title: 'Goroutines & Channels',
      content: `
        <p>Go concurrency is based on CSP (Communicating Sequential Processes), using goroutines and channels for safety.</p>
        
        <h2>1. Goroutines</h2>
        <p>Lightweight threads managed by the Go runtime.</p>
        <div class="code-block"><span class="keyword">go</span> <span class="function">f</span>(x, y, z)</div>

        <h2>2. Channels</h2>
        <p>Type-safe pipes for message passing.</p>
        <div class="code-block">ch := <span class="function">make</span>(<span class="keyword">chan int</span>)
ch &lt;- val <span class="comment">// Send</span>
v := &lt;-ch <span class="comment">// Receive</span></div>

        <h2>3. Buffered Channels</h2>
        <div class="code-block">ch := <span class="function">make</span>(<span class="keyword">chan int</span>, <span class="number">100</span>)</div>

        <h2>4. Closing Channels</h2>
        <div class="code-block"><span class="function">close</span>(ch)</div>

        <h2>5. Safety First</h2>
        <p>"Do not communicate by sharing memory; instead, share memory by communicating."</p>
      `,
      summary: 'Goroutines and channels make concurrent programming manageable. Always prefer message passing over shared state to avoid complex and buggy lock-based logic.'
    },
    {
      title: 'Standard Library & Tooling',
      content: `
        <p>Go provides a robust standard library and built-in tooling for testing, cleanup, and multiplexing.</p>
        
        <h2>1. defer</h2>
        <p>Schedules a function call to run immediately before the surrounding function returns.</p>
        <div class="code-block">f, _ := os.<span class="function">Open</span>(name)
<span class="keyword">defer</span> f.<span class="function">Close</span>()</div>

        <h2>2. select</h2>
        <p>Multiplexes channel operations—blocks until one of the cases can run.</p>
        <div class="code-block"><span class="keyword">select</span> {
    <span class="keyword">case</span> c &lt;- x: x, y = y, x+y
    <span class="keyword">case</span> &lt;-quit: <span class="keyword">return</span>
}</div>

        <h2>3. panic & recover</h2>
        <div class="code-block"><span class="keyword">defer func</span>() {
    <span class="keyword">if</span> r := <span class="function">recover</span>(); r != <span class="keyword">nil</span> { ... }
}()</div>

        <h2>4. Testing</h2>
        <div class="code-block"><span class="keyword">func</span> <span class="function">TestAdd</span>(t *testing.T) { ... }
<span class="comment">// command: go test</span></div>

        <h2>5. fmt Package</h2>
        <p>Formatting output and strings is standardized through <code>fmt</code>.</p>
      `,
      summary: 'Go\'s standard library is powerful yet minimal. Use "defer" for resource management and "select" for concurrent coordination to write idiomatic and safe Go code.'
    }
  ],
  typescript: [
    {
      title: 'TypeScript Basics',
      content: `
        <p>TypeScript is a strongly typed superset of JavaScript that compiles to plain JavaScript. It adds static types to the language, helping developers catch errors early.</p>
        
        <h2>1. Compilation (tsc)</h2>
        <div class="code-block"><span class="comment">// Install</span>
npm install -g typescript
<span class="comment">// Compile</span>
tsc main.ts</div>

        <h2>2. Basic Type Annotations</h2>
        <div class="code-block"><span class="keyword">let</span> identifier: <span class="keyword">string</span> = <span class="string">"Neo"</span>;
<span class="keyword">let</span> age: <span class="keyword">number</span> = <span class="number">28</span>;
<span class="keyword">let</span> active: <span class="keyword">boolean</span> = <span class="keyword">true</span>;</div>

        <h2>3. Arrays & Tuples</h2>
        <div class="code-block"><span class="keyword">let</span> list: <span class="keyword">number</span>[] = [<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>];
<span class="keyword">let</span> coord: [<span class="keyword">number</span>, <span class="keyword">number</span>] = [<span class="number">10</span>, <span class="number">20</span>];</div>

        <h2>4. The any & unknown Types</h2>
        <p><code>any</code> disables type checking, while <code>unknown</code> is a safer alternative that requires type checking before use.</p>

        <h2>5. Enums</h2>
        <div class="code-block"><span class="keyword">enum</span> Color { Red, Green, Blue }</div>
      `,
      summary: 'TypeScript provides a robust type system for JavaScript. Use basic annotations and configuration (tsconfig.json) to enable strict mode and catch common bugs at compile time.'
    },
    {
      title: 'Interfaces & Objects',
      content: `
        <p>Interfaces define the "shape" of objects, enabling structural typing and clear data contracts.</p>
        
        <h2>1. Interface Definition</h2>
        <div class="code-block"><span class="keyword">interface</span> <span class="function">User</span> {
    id: <span class="keyword">string</span>;
    name: <span class="keyword">string</span>;
}</div>

        <h2>2. Optional & Readonly Properties</h2>
        <div class="code-block"><span class="keyword">interface</span> <span class="function">Config</span> {
    <span class="keyword">readonly</span> id: <span class="keyword">number</span>;
    timeout?: <span class="keyword">number</span>; <span class="comment">// Optional</span>
}</div>

        <h2>3. Function Types in Interfaces</h2>
        <div class="code-block"><span class="keyword">interface</span> <span class="function">Gate</span> {
    <span class="function">open</span>(key: <span class="keyword">string</span>): <span class="keyword">boolean</span>;
}</div>

        <h2>4. Extending Interfaces</h2>
        <div class="code-block"><span class="keyword">interface</span> <span class="function">Admin</span> <span class="keyword">extends</span> <span class="function">User</span> {
    role: <span class="keyword">string</span>;
}</div>

        <h2>5. Structural Typing</h2>
        <p>TypeScript focuses on the shape that values have. If two objects have the same shape, they are considered to be of the same type.</p>
      `,
      summary: 'Interfaces are the primary way to model complex data structures. Use optional fields for flexibility and extending interfaces to build hierarchies without code duplication.'
    },
    {
      title: 'Functions & Overloads',
      content: `
        <p>TypeScript allows you to type function parameters, return values, and express complex call signatures via overloading.</p>
        
        <h2>1. Function Type Annotations</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">add</span>(x: <span class="keyword">number</span>, y: <span class="keyword">number</span>): <span class="keyword">number</span> {
    <span class="keyword">return</span> x + y;
}</div>

        <h2>2. Arrow Functions</h2>
        <div class="code-block"><span class="keyword">const</span> <span class="function">log</span> = (msg: <span class="keyword">string</span>): <span class="keyword">void</span> => console.<span class="function">log</span>(msg);</div>

        <h2>3. Optional & Default Parameters</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">init</span>(name: <span class="keyword">string</span>, debug = <span class="keyword">false</span>) { ... }</div>

        <h2>4. Function Overloading</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">make</span>(x: <span class="keyword">number</span>): <span class="keyword">number</span>;
<span class="keyword">function</span> <span class="function">make</span>(s: <span class="keyword">string</span>): <span class="keyword">string</span>;
<span class="keyword">function</span> <span class="function">make</span>(v: <span class="keyword">any</span>): <span class="keyword">any</span> { ... }</div>

        <h2>5. Rest Parameters</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">sum</span>(...nums: <span class="keyword">number</span>[]) { ... }</div>
      `,
      summary: 'Typed functions prevent "undefined" errors and improve IDE autocomplete. Use overloads when a function needs to handle different combinations of input types safely.'
    },
    {
      title: 'Generics & Reusability',
      content: `
        <p>Generics allow you to create components that work over a variety of types rather than a single one.</p>
        
        <h2>1. Generic Functions</h2>
        <div class="code-block"><span class="keyword">function</span> identity&lt;T&gt;(arg: T): T {
    <span class="keyword">return</span> arg;
}</div>

        <h2>2. Generic Interfaces</h2>
        <div class="code-block"><span class="keyword">interface</span> Box&lt;T&gt; {
    contents: T;
}</div>

        <h2>3. Generic Constraints</h2>
        <div class="code-block"><span class="keyword">interface</span> <span class="function">Lengthwise</span> { length: <span class="keyword">number</span>; }
<span class="keyword">function</span> <span class="function">log</span>&lt;T <span class="keyword">extends</span> <span class="function">Lengthwise</span>&gt;(arg: T) { ... }</div>

        <h2>4. Using Class Types in Generics</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">create</span>&lt;T&gt;(c: { <span class="keyword">new</span>(): T }): T { <span class="keyword">return</span> <span class="keyword">new</span> c(); }</div>

        <h2>5. Default Generics</h2>
        <div class="code-block"><span class="keyword">interface</span> <span class="function">Container</span>&lt;T = <span class="keyword">string</span>&gt; { ... }</div>
      `,
      summary: 'Generics are essential for building reusable utilities (like API response wrappers). Use constraints (extends) to limit generics to types that have specific properties.'
    },
    {
      title: 'Advanced Types',
      content: `
        <p>Type theory in TypeScript includes powerful tools for combining, narrowing, and specializing types.</p>
        
        <h2>1. Union & Intersection Types</h2>
        <div class="code-block"><span class="keyword">type</span> ID = <span class="keyword">string</span> | <span class="keyword">number</span>;
<span class="keyword">type</span> Combined = User & Permissions;</div>

        <h2>2. Literal Types</h2>
        <div class="code-block"><span class="keyword">type</span> Role = <span class="string">"admin"</span> | <span class="string">"user"</span> | <span class="string">"guest"</span>;</div>

        <h2>3. Type Guards (Narrowing)</h2>
        <div class="code-block"><span class="keyword">if</span> (<span class="keyword">typeof</span> val === <span class="string">"string"</span>) {
    <span class="comment">// val is now string</span>
}</div>

        <h2>4. User-Defined Type Guards</h2>
        <div class="code-block"><span class="keyword">function</span> <span class="function">isFish</span>(pet: Fish | Bird): pet <span class="keyword">is</span> Fish {
    <span class="keyword">return</span> (pet <span class="keyword">as</span> Fish).swim !== undefined;
}</div>

        <h2>5. Discriminated Unions</h2>
        <p>Use a single property (e.g., "kind") to distinguish between variants in a union.</p>
      `,
      summary: 'Advanced types allow you to model complex domain logic accurately. Use discriminated unions for state management and type guards for safe runtime checks.'
    },
    {
      title: 'Utility Types',
      content: `
        <p>TypeScript provides several global utility types to facilitate common type transformations.</p>
        
        <h2>1. Partial&lt;T&gt; & Required&lt;T&gt;</h2>
        <p>Makes all properties of T optional (Partial) or required (Required).</p>
        <div class="code-block"><span class="keyword">type</span> UpdateRequest = <span class="function">Partial</span>&lt;User&gt;;</div>

        <h2>2. Readonly&lt;T&gt;</h2>
        <div class="code-block"><span class="keyword">const</span> config: <span class="function">Readonly</span>&lt;AppConfig&gt; = { ... };</div>

        <h2>3. Record&lt;K, T&gt;</h2>
        <p>Constructs an object type with keys K and values T.</p>
        <div class="code-block"><span class="keyword">const</span> map: <span class="function">Record</span>&lt;<span class="keyword">string</span>, <span class="keyword">number</span>&gt; = { <span class="string">"a"</span>: <span class="number">1</span> };</div>

        <h2>4. Pick&lt;T, K&gt; & Omit&lt;T, K&gt;</h2>
        <div class="code-block"><span class="keyword">type</span> NameOnly = <span class="function">Pick</span>&lt;User, <span class="string">"name"</span>&gt;;
<span class="keyword">type</span> NoPassword = <span class="function">Omit</span>&lt;User, <span class="string">"password"</span>&gt;;</div>

        <h2>5. ReturnType&lt;T&gt;</h2>
        <div class="code-block"><span class="keyword">type</span> FuncResult = <span class="function">ReturnType</span>&lt;<span class="keyword">typeof</span> <span class="function">getData</span>&gt;;</div>
      `,
      summary: 'Utility types save time and keep your code DRY. Instead of declaring new types for every slight variation, transform existing ones with Partial, Omit, or Pick.'
    },
    {
      title: 'Mapped & Conditional Types',
      content: `
        <p>Mapped types build on top of keyof to transform existing types, while conditional types allow logic at the type level.</p>
        
        <h2>1. keyof Operator</h2>
        <div class="code-block"><span class="keyword">type</span> UserKeys = <span class="keyword">keyof</span> User; <span class="comment">// Union of keys</span></div>

        <h2>2. Mapped Types</h2>
        <div class="code-block"><span class="keyword">type</span> Stringify&lt;T&gt; = {
    [P <span class="keyword">in keyof</span> T]: <span class="keyword">string</span>;
};</div>

        <h2>3. Conditional Types</h2>
        <div class="code-block"><span class="keyword">type</span> TypeName&lt;T&gt; = T <span class="keyword">extends</span> <span class="keyword">string</span> ? <span class="string">"string"</span> : <span class="string">"object"</span>;</div>

        <h2>4. infer Keyword</h2>
        <div class="code-block"><span class="keyword">type</span> ParamType&lt;T&gt; = T <span class="keyword">extends</span> (arg: infer P) => <span class="keyword">any</span> ? P : <span class="keyword">any</span>;</div>

        <h2>5. Template Literal Types</h2>
        <div class="code-block"><span class="keyword">type</span> World = <span class="string">"world"</span>;
<span class="keyword">type</span> Greet = <span class="string">\`hello \${World}\`</span>;</div>
      `,
      summary: 'Mapped and Conditional types are advanced features for library authors and complex apps. They allow creating highly dynamic and responsive type definitions.'
    },
    {
      title: 'Modules & Decorators',
      content: `
        <p>Organize your project into modules and use decorators for declarative metadata and behavioral modification.</p>
        
        <h2>1. Export / Import</h2>
        <div class="code-block"><span class="keyword">export interface</span> <span class="function">API</span> { ... }
<span class="keyword">import</span> { API } <span class="keyword">from</span> <span class="string">"./api"</span>;</div>

        <h2>2. Class Decorators</h2>
        <div class="code-block"><span class="function">@sealed</span>
<span class="keyword">class</span> <span class="function">Greeter</span> { ... }</div>

        <h2>3. Method Decorators</h2>
        <div class="code-block"><span class="keyword">class</span> <span class="function">Bot</span> {
    <span class="function">@log</span>
    <span class="function">scan</span>() { ... }
}</div>

        <h2>4. Project Configuration</h2>
        <p>The <code>tsconfig.json</code> file controls how TypeScript files are transpiled into JavaScript.</p>

        <h2>5. Declaration Files (.d.ts)</h2>
        <p>Define types for existing JavaScript libraries that don\'t have them built-in.</p>
      `,
      summary: 'TypeScript\'s module system aligns with ES6 standards. Decorators (standardized in recent versions) provide a powerful way to add metadata and wrap class logic cleanly.'
    }
  ]
};

// Generate simple lesson content for languages that don't have full content yet
function generateSimpleContent(lang) {
  return lang.lessons.map((lesson, i) => ({
    title: lesson.title,
    content: `
      <h2>${lesson.title}</h2>
      <p>${lesson.summary}</p>
      <p>This lesson covers the essential concepts of ${lesson.title.toLowerCase()} in ${lang.name}. Study the key points below and practice with the exercises.</p>
      
      <h2>Key Concepts</h2>
      <ul>
        <li>Understanding the fundamentals of ${lesson.title.toLowerCase()}</li>
        <li>Practical examples and code patterns</li>
        <li>Common mistakes and best practices</li>
        <li>Real-world application scenarios</li>
      </ul>

      <h2>Practice Tip</h2>
      <p>After reading this lesson, head to the Practice section to test your understanding with interactive questions, then take the AI-powered test to challenge yourself!</p>
    `,
    summary: lesson.summary
  }));
}

// Lazy-load content for other languages
import { languages } from './languages.js';

languages.forEach(lang => {
  if (!lessonContent[lang.id]) {
    lessonContent[lang.id] = generateSimpleContent(lang);
  }
});
