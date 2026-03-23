export const extraLessons = {
  java: [
    {
      title: 'Java Basics',
      content: `<h2>Hello World</h2>
<p>Java is an object-oriented, class-based, concurrent language. Every application begins with a class name and a <code>main</code> method.</p>
<div class="code-block"><span class="keyword">public class</span> <span class="function">Main</span> {
    <span class="keyword">public static void</span> <span class="function">main</span>(String[] args) {
        System.out.<span class="function">println</span>(<span class="string">"Hello, World!"</span>);
    }
}</div>
<h2>Compilation & Execution</h2>
<p>Java code is compiled into bytecode that runs on the JVM (Java Virtual Machine).</p>
<div class="code-block"><span class="comment"># Compile the code</span>
javac Main.java

<span class="comment"># Run the compiled bytecode</span>
java Main</div>`,
      summary: 'Java is an object-oriented language that runs on the JVM. Every program requires a class and a main method. Use javac to compile and java to run.'
    },
    {
      title: 'Data Types & Operators',
      content: `<h2>Primitive Types</h2>
<p>Java has 8 primitive data types:</p>
<div class="code-block"><span class="keyword">int</span> age = <span class="number">25</span>;           <span class="comment">// 32-bit integer</span>
<span class="keyword">double</span> price = <span class="number">19.99</span>;  <span class="comment">// 64-bit floating point</span>
<span class="keyword">boolean</span> isValid = <span class="keyword">true</span>; <span class="comment">// true or false</span>
<span class="keyword">char</span> grade = <span class="string">'A'</span>;      <span class="comment">// 16-bit Unicode character</span></div>
<h2>Strings</h2>
<p>Strings are objects in Java, not primitives. They are immutable.</p>
<div class="code-block">String name = <span class="string">"Alice"</span>;
String greeting = <span class="string">"Hello, "</span> + name;
<span class="keyword">int</span> length = name.<span class="function">length</span>();</div>`,
      summary: 'Java has 8 primitive types including int, double, boolean, and char. Strings are immutable objects representing text.'
    },
    {
      title: 'Control Structures',
      content: `<h2>If-Else</h2>
<div class="code-block"><span class="keyword">int</span> score = <span class="number">85</span>;
<span class="keyword">if</span> (score >= <span class="number">90</span>) {
    System.out.<span class="function">println</span>(<span class="string">"A"</span>);
} <span class="keyword">else if</span> (score >= <span class="number">80</span>) {
    System.out.<span class="function">println</span>(<span class="string">"B"</span>);
} <span class="keyword">else</span> {
    System.out.<span class="function">println</span>(<span class="string">"F"</span>);
}</div>
<h2>Loops</h2>
<div class="code-block"><span class="comment">// For loop</span>
<span class="keyword">for</span> (<span class="keyword">int</span> i = <span class="number">0</span>; i < <span class="number">5</span>; i++) {
    System.out.<span class="function">println</span>(i);
}

<span class="comment">// Enhanced for loop (for-each)</span>
<span class="keyword">int</span>[] numbers = {<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>};
<span class="keyword">for</span> (<span class="keyword">int</span> n : numbers) {
    System.out.<span class="function">println</span>(n);
}</div>`,
      summary: 'Java uses standard C-style syntax for control flow. if-else statements handle logic branching, while for and while loops handle iteration. The enhanced for loop makes iterating over arrays and collections easier.'
    },
    {
      title: 'Object-Oriented Programming',
      content: `<h2>Classes and Objects</h2>
<p>Classes are blueprints for objects. They contain fields (state) and methods (behavior).</p>
<div class="code-block"><span class="keyword">public class</span> <span class="function">Dog</span> {
    <span class="comment">// Fields</span>
    <span class="keyword">private</span> String name;
    
    <span class="comment">// Constructor</span>
    <span class="keyword">public</span> <span class="function">Dog</span>(String name) {
        <span class="keyword">this</span>.name = name;
    }
    
    <span class="comment">// Method</span>
    <span class="keyword">public void</span> <span class="function">bark</span>() {
        System.out.<span class="function">println</span>(name + <span class="string">" says Woof!"</span>);
    }
}

<span class="comment">// Creating an object</span>
Dog myDog = <span class="keyword">new</span> <span class="function">Dog</span>(<span class="string">"Buddy"</span>);
myDog.<span class="function">bark</span>();</div>`,
      summary: 'Java is strictly object-oriented. Classes define fields and methods. Constructors initialize objects. The new keyword creates instances.'
    },
    {
      title: 'Inheritance & Polymorphism',
      content: `<h2>Inheritance</h2>
<p>Classes can inherit from other classes using the <code>extends</code> keyword.</p>
<div class="code-block"><span class="keyword">public class</span> <span class="function">Animal</span> {
    <span class="keyword">public void</span> <span class="function">makeSound</span>() {
        System.out.<span class="function">println</span>(<span class="string">"Some sound"</span>);
    }
}

<span class="keyword">public class</span> <span class="function">Cat</span> <span class="keyword">extends</span> <span class="function">Animal</span> {
    <span class="keyword">@Override</span>
    <span class="keyword">public void</span> <span class="function">makeSound</span>() {
        System.out.<span class="function">println</span>(<span class="string">"Meow!"</span>);
    }
}</div>
<h2>Interfaces</h2>
<div class="code-block"><span class="keyword">public interface</span> <span class="function">Swimmable</span> {
    <span class="keyword">void</span> <span class="function">swim</span>();
}

<span class="keyword">public class</span> <span class="function">Fish</span> <span class="keyword">implements</span> <span class="function">Swimmable</span> {
    <span class="keyword">public void</span> <span class="function">swim</span>() {
        System.out.<span class="function">println</span>(<span class="string">"Swimming..."</span>);
    }
}</div>`,
      summary: 'Inheritance allows a class to inherit fields and methods from a parent class. Interfaces define a contract that implementing classes must fulfill. Polymorphism allows methods to be overridden.'
    },
    {
      title: 'Collections Framework',
      content: `<h2>ArrayList</h2>
<p>Dynamically resizable arrays.</p>
<div class="code-block"><span class="keyword">import</span> java.util.ArrayList;

ArrayList&lt;String&gt; list = <span class="keyword">new</span> ArrayList&lt;&gt;();
list.<span class="function">add</span>(<span class="string">"Apple"</span>);
list.<span class="function">add</span>(<span class="string">"Banana"</span>);
System.out.<span class="function">println</span>(list.<span class="function">get</span>(<span class="number">0</span>)); <span class="comment">// Apple</span></div>
<h2>HashMap</h2>
<p>Key-value mappings.</p>
<div class="code-block"><span class="keyword">import</span> java.util.HashMap;

HashMap&lt;String, Integer&gt; map = <span class="keyword">new</span> HashMap&lt;&gt;();
map.<span class="function">put</span>(<span class="string">"Alice"</span>, <span class="number">25</span>);
System.out.<span class="function">println</span>(map.<span class="function">get</span>(<span class="string">"Alice"</span>)); <span class="comment">// 25</span></div>`,
      summary: 'The Java Collections Framework provides implementations of data structures like Lists (ArrayList), Sets (HashSet), and Maps (HashMap).'
    }
  ],

  cpp: [
    {
      title: 'Getting Started with C++',
      content: `<h2>Hello World</h2>
<p>C++ is a compiled language offering high performance and low-level memory control.</p>
<div class="code-block"><span class="keyword">#include</span> &lt;iostream&gt;

<span class="keyword">int</span> <span class="function">main</span>() {
    std::cout << <span class="string">"Hello, World!"</span> << std::endl;
    <span class="keyword">return</span> <span class="number">0</span>;
}</div>
<h2>Compilation</h2>
<div class="code-block">g++ main.cpp -o program
./program</div>`,
      summary: 'C++ programs begin at the main() function. Use <iostream> and std::cout to print text to the console. Compile code using g++ or clang++.'
    },
    {
      title: 'Variables & Memory',
      content: `<h2>Data Types</h2>
<div class="code-block"><span class="keyword">int</span> a = <span class="number">10</span>;
<span class="keyword">double</span> pi = <span class="number">3.14159</span>;
<span class="keyword">char</span> letter = <span class="string">'A'</span>;
<span class="keyword">bool</span> isTrue = <span class="keyword">true</span>;</div>
<h2>Pointers and References</h2>
<p>Pointers store memory addresses. References are aliases for existing variables.</p>
<div class="code-block"><span class="keyword">int</span> score = <span class="number">100</span>;
<span class="keyword">int</span>* ptr = &amp;score;   <span class="comment">// Pointer to memory address of score</span>
<span class="keyword">int</span>&amp; ref = score;    <span class="comment">// Reference to score</span>

*ptr = <span class="number">200</span>;          <span class="comment">// Changes score to 200</span>
ref = <span class="number">300</span>;           <span class="comment">// Changes score to 300</span></div>`,
      summary: 'C++ gives you direct control over memory via pointers and references. The & operator gets the address of a variable, and * dereferences a pointer.'
    },
    {
      title: 'Control Flow & Loops',
      content: `<h2>Conditionals</h2>
<div class="code-block"><span class="keyword">if</span> (age >= <span class="number">18</span>) {
    std::cout << <span class="string">"Adult"</span>;
} <span class="keyword">else</span> {
    std::cout << <span class="string">"Minor"</span>;
}</div>
<h2>Loops</h2>
<div class="code-block"><span class="comment">// Standard for loop</span>
<span class="keyword">for</span> (<span class="keyword">int</span> i = <span class="number">0</span>; i < <span class="number">5</span>; i++) {
    std::cout << i << <span class="string">" "</span>;
}

<span class="comment">// Range-based for loop (C++11)</span>
std::vector&lt;<span class="keyword">int</span>&gt; nums = {<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>};
<span class="keyword">for</span> (<span class="keyword">int</span> n : nums) {
    std::cout << n << <span class="string">" "</span>;
}</div>`,
      summary: 'C++ control flow includes if/else, switch case, while, and do-while loops. C++11 introduced range-based for loops for easier iteration over containers.'
    },
    {
      title: 'Functions & Overloading',
      content: `<h2>Functions</h2>
<div class="code-block"><span class="keyword">int</span> <span class="function">add</span>(<span class="keyword">int</span> a, <span class="keyword">int</span> b) {
    <span class="keyword">return</span> a + b;
}</div>
<h2>Function Overloading</h2>
<p>You can define multiple functions with the same name if their parameter lists differ.</p>
<div class="code-block"><span class="keyword">double</span> <span class="function">add</span>(<span class="keyword">double</span> a, <span class="keyword">double</span> b) {
    <span class="keyword">return</span> a + b;
}</div>
<h2>Pass by Reference</h2>
<p>Passing by reference avoids copying large objects and allows modifying the original variable.</p>
<div class="code-block"><span class="keyword">void</span> <span class="function">increment</span>(<span class="keyword">int</span>&amp; val) {
    val++;
}</div>`,
      summary: 'Functions in C++ can be overloaded based on data types. To avoid expensive copies of objects, pass parameters by reference using &.'
    },
    {
      title: 'OOP in C++',
      content: `<h2>Classes and Structs</h2>
<div class="code-block"><span class="keyword">class</span> <span class="function">Player</span> {
<span class="keyword">private</span>:
    <span class="keyword">int</span> health;

<span class="keyword">public</span>:
    <span class="comment">// Constructor</span>
    <span class="function">Player</span>(<span class="keyword">int</span> h) : health(h) {}
    
    <span class="comment">// Destructor</span>
    ~<span class="function">Player</span>() {
        <span class="comment">// Cleanup code</span>
    }
    
    <span class="keyword">void</span> <span class="function">damage</span>(<span class="keyword">int</span> amt) {
        health -= amt;
    }
};</div>`,
      summary: 'C++ classes manage encapsulation through public, private, and protected specifiers. Constructors initialize objects, while destructors run cleanup code when objects go out of scope.'
    },
    {
      title: 'STL Essentials',
      content: `<h2>Vectors</h2>
<p>Dynamic arrays from the Standard Template Library.</p>
<div class="code-block"><span class="keyword">#include</span> &lt;vector&gt;
<span class="keyword">#include</span> &lt;iostream&gt;

std::vector&lt;<span class="keyword">int</span>&gt; v;
v.<span class="function">push_back</span>(<span class="number">10</span>);
v.<span class="function">push_back</span>(<span class="number">20</span>);

std::cout << v.<span class="function">size</span>(); <span class="comment">// 2</span></div>
<h2>Maps</h2>
<div class="code-block"><span class="keyword">#include</span> &lt;map&gt;

std::map&lt;std::string, <span class="keyword">int</span>&gt; ages;
ages[<span class="string">"Alice"</span>] = <span class="number">25</span>;
std::cout << ages[<span class="string">"Alice"</span>]; <span class="comment">// 25</span></div>`,
      summary: 'The Standard Template Library (STL) provides powerful and highly-optimized data containers like vectors, maps, and sets, along with algorithms.'
    }
  ],

  c: [
    {
      title: 'Introduction to C',
      content: `<h2>Hello World in C</h2>
<p>C is a low-level, compiled systems programming language that heavily influenced C++, Java, and many others.</p>
<div class="code-block"><span class="keyword">#include</span> &lt;stdio.h&gt;

<span class="keyword">int</span> <span class="function">main</span>() {
    <span class="function">printf</span>(<span class="string">"Hello, World!\\n"</span>);
    <span class="keyword">return</span> <span class="number">0</span>;
}</div>
<h2>Compilation</h2>
<div class="code-block">gcc main.c -o program
./program</div>`,
      summary: 'C is a fast and efficient language. Standard I/O functions like printf come from the <stdio.h> header. Use gcc to compile C code.'
    },
    {
      title: 'Data Types & Variables',
      content: `<h2>Primitives</h2>
<div class="code-block"><span class="keyword">int</span> a = <span class="number">10</span>;
<span class="keyword">float</span> b = <span class="number">5.5f</span>;
<span class="keyword">double</span> c = <span class="number">3.14159</span>;
<span class="keyword">char</span> d = <span class="string">'A'</span>;</div>
<h2>Arrays and Strings</h2>
<p>In C, strings are simply null-terminated arrays of characters.</p>
<div class="code-block"><span class="keyword">int</span> numbers[<span class="number">5</span>] = {<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>, <span class="number">4</span>, <span class="number">5</span>};
<span class="keyword">char</span> greeting[] = <span class="string">"Hello"</span>; <span class="comment">// Size is 6 (H,e,l,l,o,\0)</span></div>`,
      summary: 'C provides standard primitive types. Strings do not have a dedicated type; they are arrays of characters ending with a null terminator character (\\0).'
    },
    {
      title: 'Control Structures',
      content: `<h2>If/Else</h2>
<div class="code-block"><span class="keyword">if</span> (x > <span class="number">0</span>) {
    <span class="function">printf</span>(<span class="string">"Positive"</span>);
} <span class="keyword">else</span> {
    <span class="function">printf</span>(<span class="string">"Non-positive"</span>);
}</div>
<h2>Switch Case</h2>
<div class="code-block"><span class="keyword">switch</span>(value) {
    <span class="keyword">case</span> <span class="number">1</span>:
        <span class="function">printf</span>(<span class="string">"One"</span>);
        <span class="keyword">break</span>;
    <span class="keyword">default</span>:
        <span class="function">printf</span>(<span class="string">"Other"</span>);
}</div>`,
      summary: 'Control structures in C use standard condition blocks and { } scoping. switch-case statements require break statements to avoid fall-through.'
    },
    {
      title: 'Pointers & Memory',
      content: `<h2>Pointers</h2>
<p>A pointer is a variable that stores a memory address.</p>
<div class="code-block"><span class="keyword">int</span> val = <span class="number">42</span>;
<span class="keyword">int</span> *ptr = &amp;val;  <span class="comment">// ptr holds address of val</span>

<span class="function">printf</span>(<span class="string">"Value: %d"</span>, *ptr); <span class="comment">// Dereference: prints 42</span></div>
<h2>Dynamic Memory</h2>
<p>Use <code>malloc()</code> and <code>free()</code> from <code>&lt;stdlib.h&gt;</code> for heap memory allocation.</p>
<div class="code-block"><span class="keyword">int</span> *arr = (<span class="keyword">int</span>*)<span class="function">malloc</span>(<span class="number">5</span> * <span class="keyword">sizeof</span>(<span class="keyword">int</span>));
arr[<span class="number">0</span>] = <span class="number">10</span>;

<span class="comment">// Must free memory to prevent leaks</span>
<span class="function">free</span>(arr);</div>`,
      summary: 'Pointers are the core of C data structures. Manual memory allocation using malloc() must always be matched with free() to prevent memory leaks.'
    },
    {
      title: 'Structs & File I/O',
      content: `<h2>Structs</h2>
<p>Structs group related variables under a single name.</p>
<div class="code-block"><span class="keyword">typedef struct</span> {
    <span class="keyword">int</span> id;
    <span class="keyword">char</span> name[<span class="number">50</span>];
} User;

User u1;
u1.id = <span class="number">1</span>;</div>
<h2>File I/O</h2>
<div class="code-block">FILE *f = <span class="function">fopen</span>(<span class="string">"data.txt"</span>, <span class="string">"w"</span>);
<span class="keyword">if</span> (f != NULL) {
    <span class="function">fprintf</span>(f, <span class="string">"Hello File"</span>);
    <span class="function">fclose</span>(f);
}</div>`,
      summary: 'Structs allow the creation of custom data types. File input/output is achieved using standard library functions like fopen, fprintf, and fclose.'
    }
  ],

  rust: [
    {
      title: 'Rust Fundamentals',
      content: `<h2>Hello World</h2>
<p>Rust aims for performance, safety, and fearless concurrency.</p>
<div class="code-block"><span class="keyword">fn</span> <span class="function">main</span>() {
    <span class="function">println!</span>(<span class="string">"Hello, World!"</span>);
}</div>
<h2>Variables & Mutability</h2>
<p>Variables in Rust are immutable by default.</p>
<div class="code-block"><span class="keyword">let</span> x = <span class="number">5</span>;       <span class="comment">// Immutable</span>
<span class="comment">// x = 6;       // ERROR</span>

<span class="keyword">let mut</span> y = <span class="number">10</span>;  <span class="comment">// Mutable</span>
y = <span class="number">20</span>;          <span class="comment">// OK</span></div>`,
      summary: 'Rust programs enter at the main() function. Use cargo to manage projects. Variables are immutable by default unless declared with mut.'
    },
    {
      title: 'Ownership & Borrowing',
      content: `<h2>The Ownership Rules</h2>
<ul>
  <li>Each value has a variable called its owner.</li>
  <li>There can only be one owner at a time.</li>
  <li>When the owner goes out of scope, the value is dropped.</li>
</ul>
<div class="code-block"><span class="keyword">let</span> s1 = String::<span class="function">from</span>(<span class="string">"hello"</span>);
<span class="keyword">let</span> s2 = s1; <span class="comment">// Ownership moves to s2. s1 is now invalid.</span></div>
<h2>Borrowing</h2>
<p>You can borrow references instead of moving ownership.</p>
<div class="code-block"><span class="keyword">let</span> s1 = String::<span class="function">from</span>(<span class="string">"hello"</span>);
<span class="keyword">let</span> len = <span class="function">calculate_length</span>(&amp;s1); <span class="comment">// Pass reference</span></div>`,
      summary: 'Rust\'s ownership system guarantees memory safety without a garbage collector. Variables move ownership rather than copy data, unless explicitly borrowed via references.'
    },
    {
      title: 'Enums & Pattern Matching',
      content: `<h2>Enums</h2>
<p>Rust enums can hold data.</p>
<div class="code-block"><span class="keyword">enum</span> <span class="function">Message</span> {
    Quit,
    Move { x: <span class="keyword">i32</span>, y: <span class="keyword">i32</span> },
    Write(String),
}</div>
<h2>Pattern Matching</h2>
<div class="code-block"><span class="keyword">let</span> msg = Message::Write(String::<span class="function">from</span>(<span class="string">"hello"</span>));

<span class="keyword">match</span> msg {
    Message::Quit => <span class="function">println!</span>(<span class="string">"Quit"</span>),
    Message::Move { x, y } => <span class="function">println!</span>(<span class="string">"Move to {},{}"</span>, x, y),
    Message::Write(text) => <span class="function">println!</span>(<span class="string">"Text: {}"</span>, text),
}</div>`,
      summary: 'Enums in Rust are highly powerful algebraic data types that can hold payloads. The match expression enforces exhaustive pattern matching over enums.'
    },
    {
      title: 'Structs & Implementation',
      content: `<h2>Structs</h2>
<div class="code-block"><span class="keyword">struct</span> <span class="function">User</span> {
    username: String,
    active: <span class="keyword">bool</span>,
}

<span class="keyword">let</span> user1 = User {
    username: String::<span class="function">from</span>(<span class="string">"alice"</span>),
    active: <span class="keyword">true</span>,
};</div>
<h2>Impl Blocks</h2>
<p>Methods are defined in <code>impl</code> blocks separate from the struct definition.</p>
<div class="code-block"><span class="keyword">impl</span> <span class="function">User</span> {
    <span class="keyword">fn</span> <span class="function">is_active</span>(&amp;self) -> <span class="keyword">bool</span> {
        self.active
    }
}</div>`,
      summary: 'Structs aggregate dissimilar types. Methods are implemented in an impl block, taking an explicit &self parameter for instance methods.'
    },
    {
      title: 'Error Handling & Traits',
      content: `<h2>Result Enum</h2>
<p>Rust handles recoverable errors through the <code>Result</code> type rather than exceptions.</p>
<div class="code-block"><span class="keyword">use</span> std::fs::File;

<span class="comment">// The ? operator propagates errors upwards</span>
<span class="keyword">fn</span> <span class="function">read_file</span>() -> Result&lt;String, std::io::Error&gt; {
    <span class="keyword">let</span> mut file = File::<span class="function">open</span>(<span class="string">"hello.txt"</span>)?;
    <span class="comment">// ...</span>
    Ok(String::<span class="function">from</span>(<span class="string">"data"</span>))
}</div>
<h2>Traits</h2>
<p>Traits are similar to interfaces, defining shared behavior.</p>`,
      summary: 'Error handling relies on the Result<T, E> and Option<T> enums. The ? operator is syntactic sugar for returning early on error. Traits define generic interfaces.'
    }
  ],

  go: [
    {
      title: 'Go Basics',
      content: `<h2>Hello World</h2>
<p>Go (Golang) is a statically typed, compiled language known for simplicity and high performance.</p>
<div class="code-block"><span class="keyword">package</span> main

<span class="keyword">import</span> <span class="string">"fmt"</span>

<span class="keyword">func</span> <span class="function">main</span>() {
    fmt.<span class="function">Println</span>(<span class="string">"Hello, World!"</span>)
}</div>`,
      summary: 'Every Go program belongs to a package. Standalone executables use the "main" package with a main() function.'
    },
    {
      title: 'Types & Variables',
      content: `<h2>Variables</h2>
<p>Go uses ` + "`var`" + ` for declaration, and ` + "`:=`" + ` for short hand definition.</p>
<div class="code-block"><span class="keyword">var</span> name <span class="keyword">string</span> = <span class="string">"Alice"</span>
age := <span class="number">25</span>  <span class="comment">// Type inferred as int</span></div>
<h2>Zero Values</h2>
<p>Go guarantees that uninitialized variables are assigned a default zero value (0, false, or "").</p>
<div class="code-block"><span class="keyword">var</span> count <span class="keyword">int</span>  <span class="comment">// count is 0</span></div>`,
      summary: 'Variables can be declared explicitly or inferred. Uninitialized variables are automatically assigned zero values, preventing undefined behavior.'
    },
    {
      title: 'Functions & Error Handling',
      content: `<h2>Functions with Multiple Returns</h2>
<p>Go natively supports multiple return values.</p>
<div class="code-block"><span class="keyword">func</span> <span class="function">divide</span>(a, b <span class="keyword">int</span>) (<span class="keyword">int</span>, <span class="keyword">error</span>) {
    <span class="keyword">if</span> b == <span class="number">0</span> {
        <span class="keyword">return</span> <span class="number">0</span>, fmt.<span class="function">Errorf</span>(<span class="string">"divide by zero"</span>)
    }
    <span class="keyword">return</span> a / b, <span class="keyword">nil</span>
}</div>
<h2>Error Handling</h2>
<p>Errors are normal return values in Go.</p>
<div class="code-block">res, err := <span class="function">divide</span>(<span class="number">10</span>, <span class="number">2</span>)
<span class="keyword">if</span> err != <span class="keyword">nil</span> {
    fmt.<span class="function">Println</span>(<span class="string">"Error:"</span>, err)
} <span class="keyword">else</span> {
    fmt.<span class="function">Println</span>(<span class="string">"Result:"</span>, res)
}</div>`,
      summary: 'Functions in Go can return multiple values. Error handling is explicit via returning the built-in error interface rather than throwing exceptions.'
    },
    {
      title: 'Structs & Interfaces',
      content: `<h2>Structs</h2>
<div class="code-block"><span class="keyword">type</span> <span class="function">User</span> <span class="keyword">struct</span> {
    Name <span class="keyword">string</span>
    Age  <span class="keyword">int</span>
}</div>
<h2>Interfaces</h2>
<p>Interfaces are fulfilled implicitly. If a struct implements all the methods of an interface, it automatically fulfills that interface.</p>
<div class="code-block"><span class="keyword">type</span> <span class="function">Greeter</span> <span class="keyword">interface</span> {
    <span class="function">Greet</span>()
}

<span class="comment">// User implicitly implements Greeter</span>
<span class="keyword">func</span> (u User) <span class="function">Greet</span>() {
    fmt.<span class="function">Println</span>(<span class="string">"Hi, I am"</span>, u.Name)
}</div>`,
      summary: 'Go has no classes. Instead, it uses structs for combining data, and methods bound to structs. Interfaces are implemented implicitly without an "implements" keyword.'
    },
    {
      title: 'Goroutines & Channels',
      content: `<h2>Goroutines</h2>
<p>Lightweight concurrent functions.</p>
<div class="code-block"><span class="keyword">func</span> <span class="function">task</span>() {
    fmt.<span class="function">Println</span>(<span class="string">"Running concurrently"</span>)
}

<span class="keyword">go</span> <span class="function">task</span>()  <span class="comment">// Starts task in a new goroutine</span></div>
<h2>Channels</h2>
<p>Channels allow goroutines to communicate safely.</p>
<div class="code-block">ch := <span class="function">make</span>(<span class="keyword">chan int</span>)

<span class="keyword">go func</span>() {
    ch &lt;- <span class="number">42</span>  <span class="comment">// Send 42 into the channel</span>
}()

val := &lt;-ch   <span class="comment">// Receive from the channel</span></div>`,
      summary: 'Concurrency in Go is a first-class citizen. Prefixing a function call with "go" runs it concurrently. Channels allow typed, synchronized communication between goroutines.'
    }
  ],

  typescript: [
    {
      title: 'TypeScript Setup & Basics',
      content: `<h2>What is TypeScript?</h2>
<p>TypeScript is a superset of JavaScript that adds static types. Code is transpiled back to standard JavaScript.</p>
<div class="code-block"><span class="comment">// Type Annotations</span>
<span class="keyword">let</span> name: <span class="keyword">string</span> = <span class="string">"Alice"</span>;
<span class="keyword">let</span> age: <span class="keyword">number</span> = <span class="number">25</span>;
<span class="keyword">let</span> isActive: <span class="keyword">boolean</span> = <span class="keyword">true</span>;

<span class="comment">// Type inference</span>
<span class="keyword">let</span> inferred = <span class="string">"Hello"</span>; <span class="comment">// inferred as string</span></div>`,
      summary: 'TypeScript introduces a static typing layer to JavaScript. Compilation drops types entirely, outputting clean, backwards-compatible JavaScript.'
    },
    {
      title: 'Interfaces & Type Aliases',
      content: `<h2>Interfaces</h2>
<p>Interfaces define the shape of objects.</p>
<div class="code-block"><span class="keyword">interface</span> <span class="function">User</span> {
    id: <span class="keyword">number</span>;
    name: <span class="keyword">string</span>;
    email?: <span class="keyword">string</span>; <span class="comment">// optional property</span>
}

<span class="keyword">const</span> user: <span class="function">User</span> = {
    id: <span class="number">1</span>,
    name: <span class="string">"Alice"</span>
};</div>
<h2>Type Aliases</h2>
<div class="code-block"><span class="keyword">type</span> <span class="function">ID</span> = <span class="keyword">string</span> | <span class="keyword">number</span>;
<span class="keyword">let</span> userId: <span class="function">ID</span> = <span class="number">123</span>;</div>`,
      summary: 'Interfaces mandate what properties and methods an object must contain. Type aliases provide a way to build composite and complex types using unions and intersections.'
    },
    {
      title: 'Functions & Generics',
      content: `<h2>Typed Functions</h2>
<div class="code-block"><span class="keyword">function</span> <span class="function">greet</span>(name: <span class="keyword">string</span>): <span class="keyword">string</span> {
    <span class="keyword">return</span> <span class="string">"Hello, "</span> + name;
}</div>
<h2>Generics</h2>
<p>Generics allow building reusable, multi-type components securely.</p>
<div class="code-block"><span class="keyword">function</span> <span class="function">identity</span>&lt;<span class="keyword">T</span>&gt;(arg: <span class="keyword">T</span>): <span class="keyword">T</span> {
    <span class="keyword">return</span> arg;
}

<span class="keyword">let</span> str = <span class="function">identity</span>&lt;<span class="keyword">string</span>&gt;(<span class="string">"text"</span>);
<span class="keyword">let</span> num = <span class="function">identity</span>&lt;<span class="keyword">number</span>&gt;(<span class="number">5</span>);</div>`,
      summary: 'Function parameters and return values can be strongly typed. Generics provide type parameters, ensuring reusability without losing strong types.'
    },
    {
      title: 'Advanced Types',
      content: `<h2>Union & Literal Types</h2>
<div class="code-block"><span class="keyword">type</span> <span class="function">Status</span> = <span class="string">"pending"</span> | <span class="string">"success"</span> | <span class="string">"error"</span>;

<span class="keyword">let</span> currentStatus: <span class="function">Status</span> = <span class="string">"success"</span>;
<span class="comment">// currentStatus = "failed"; // Error</span></div>
<h2>Utility Types</h2>
<p>TypeScript comes with built-in utility types.</p>
<div class="code-block"><span class="keyword">interface</span> <span class="function">Todo</span> {
    title: <span class="keyword">string</span>;
    description: <span class="keyword">string</span>;
}

<span class="comment">// Parital makes all fields optional</span>
<span class="keyword">const</span> update: <span class="function">Partial</span>&lt;<span class="function">Todo</span>&gt; = {
    title: <span class="string">"New Title"</span>
};</div>`,
      summary: 'TypeScript supports advanced features like union types, literal types for precise strictness, and utility types (Partial, Omit, Pick, Readonly) for rapid manipulations.'
    },
    {
      title: 'Modules & Decorators',
      content: `<h2>Modules</h2>
<p>Export and import just like ES6 JavaScript.</p>
<div class="code-block"><span class="keyword">export interface</span> <span class="function">User</span> { }
<span class="keyword">import</span> { <span class="function">User</span> } <span class="keyword">from</span> <span class="string">'./models'</span>;</div>
<h2>Decorators</h2>
<p>Experimental feature often used in Angular and NestJS.</p>
<div class="code-block"><span class="keyword">function</span> <span class="function">Logger</span>(target: <span class="keyword">Function</span>) {
    console.<span class="function">log</span>(<span class="string">"Class declared: "</span>, target);
}

<span class="keyword">@Logger</span>
<span class="keyword">class</span> <span class="function">Server</span> {}</div>`,
      summary: 'TypeScript supports modern ECMAScript module resolution. Decorators offer a declarative syntax for metaprogramming when enabled in tsconfig.json.'
    }
  ]
};
