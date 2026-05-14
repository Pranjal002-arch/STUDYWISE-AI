export type PYQQuestion = {
  question: string;
  marks?: number;
};

export type PYQSection = {
  title: string;
  instruction: string;
  questions: PYQQuestion[];
};

export type SubjectPYQ = {
  subject: string;
  sections: PYQSection[];
};

export const pyqData: Record<string, SubjectPYQ> = {
  'Discrete Mathematics': {
    subject: 'Discrete Mathematics',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define sets and explain set operations with examples (union, intersection, complement).', marks: 6 },
          { question: 'Explain propositional logic and logical connectives with truth tables.', marks: 6 },
          { question: 'Define relations and explain types of relations (reflexive, symmetric, transitive).', marks: 6 },
          { question: 'What is a graph? Explain types of graphs with examples.', marks: 6 },
          { question: 'Define recurrence relations and solve a simple recurrence relation.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Combinatorics: Explain permutations and combinations. Solve problems using pigeonhole principle.', marks: 8 },
          { question: 'Graph Theory: Explain Euler and Hamiltonian paths. Apply on given graphs.', marks: 8 },
          { question: 'Predicate Logic: Convert English statements to predicate logic. Apply rules of inference.', marks: 8 },
          { question: 'Lattices & Boolean Algebra: Explain lattice properties and simplify Boolean expressions.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Trees: Explain spanning trees and minimum spanning tree algorithms (Kruskal, Prim).', marks: 8 },
          { question: 'Generating Functions: Use generating functions to solve a recurrence relation problem.', marks: 8 },
        ],
      },
    ],
  },
  'Engineering Mathematics I': {
    subject: 'Engineering Mathematics I',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Evaluate limits and check continuity of a given function.', marks: 6 },
          { question: 'Find the derivative of composite functions using chain rule.', marks: 6 },
          { question: 'Evaluate definite and indefinite integrals using standard methods.', marks: 6 },
          { question: 'Solve a first-order differential equation using variable separable method.', marks: 6 },
          { question: 'Find eigenvalues and eigenvectors of a given matrix.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Matrix Operations: Solve a system of linear equations using Gauss elimination method.', marks: 8 },
          { question: 'Integration: Evaluate double integrals and find area using integration.', marks: 8 },
          { question: 'Differential Equations: Solve second-order linear differential equations with constant coefficients.', marks: 8 },
          { question: 'Taylor & Maclaurin Series: Expand a function using Taylor series and find radius of convergence.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Partial Derivatives: Find partial derivatives and apply Euler\'s theorem for homogeneous functions.', marks: 8 },
          { question: 'Numerical Methods: Apply Newton-Raphson method to find roots of a given equation.', marks: 8 },
        ],
      },
    ],
  },
  'Engineering Mathematics II': {
    subject: 'Engineering Mathematics II',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define probability and explain addition and multiplication theorems.', marks: 6 },
          { question: 'Explain Bayes\' theorem with an example.', marks: 6 },
          { question: 'Define random variable and explain probability distribution functions.', marks: 6 },
          { question: 'Explain normal distribution and its properties.', marks: 6 },
          { question: 'Find the Laplace transform of standard functions.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Probability Distributions: Solve problems on Binomial and Poisson distributions.', marks: 8 },
          { question: 'Laplace Transforms: Apply Laplace transforms to solve differential equations.', marks: 8 },
          { question: 'Vector Calculus: Find gradient, divergence, and curl of vector functions.', marks: 8 },
          { question: 'Fourier Series: Find the Fourier series expansion of a given periodic function.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Correlation & Regression: Find correlation coefficient and regression lines for given data.', marks: 8 },
          { question: 'Z-Transform: Find Z-transform of standard sequences and solve difference equations.', marks: 8 },
        ],
      },
    ],
  },
  'Engineering Mathematics III': {
    subject: 'Engineering Mathematics III',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain numerical methods for solving algebraic equations (Bisection, Newton-Raphson).', marks: 6 },
          { question: 'Find Fourier transform of a given function.', marks: 6 },
          { question: 'Solve partial differential equations using separation of variables.', marks: 6 },
          { question: 'Explain interpolation methods (Newton\'s forward and backward interpolation).', marks: 6 },
          { question: 'Apply numerical integration using Simpson\'s rule and Trapezoidal rule.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Numerical Differentiation & Integration: Solve problems using Runge-Kutta method.', marks: 8 },
          { question: 'Partial Differential Equations: Solve heat equation and wave equation using standard methods.', marks: 8 },
          { question: 'Complex Analysis: Find analytic functions using Cauchy-Riemann equations.', marks: 8 },
          { question: 'Curve Fitting: Fit a straight line and parabola to given data using least squares method.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Contour Integration: Evaluate complex integrals using Cauchy\'s integral formula.', marks: 8 },
          { question: 'Numerical Solution of ODE: Apply Adams-Bashforth method to solve a given ODE.', marks: 8 },
        ],
      },
    ],
  },
  'Programming for Problem Solving (C)': {
    subject: 'Programming for Problem Solving (C)',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain data types, variables, and operators in C with examples.', marks: 6 },
          { question: 'Explain control structures: if-else, switch, for, while, do-while with examples.', marks: 6 },
          { question: 'What are functions in C? Explain call by value and call by reference.', marks: 6 },
          { question: 'Explain arrays and strings in C with examples.', marks: 6 },
          { question: 'What are pointers? Explain pointer arithmetic and pointer to pointer.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Recursion: Write recursive programs for factorial, Fibonacci series, and Tower of Hanoi.', marks: 8 },
          { question: 'Structures & Unions: Explain structures and unions. Write a program using structure for student records.', marks: 8 },
          { question: 'File Handling: Explain file operations in C (fopen, fclose, fread, fwrite). Write a program to read/write a file.', marks: 8 },
          { question: 'Dynamic Memory Allocation: Explain malloc, calloc, realloc, free with examples.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Sorting & Searching: Write C programs for Bubble Sort, Selection Sort, and Binary Search.', marks: 8 },
          { question: 'Linked List: Implement singly linked list with insertion, deletion, and traversal operations in C.', marks: 8 },
        ],
      },
    ],
  },
  'Basic Electrical Engineering': {
    subject: 'Basic Electrical Engineering',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'State and explain Ohm\'s law with limitations.', marks: 6 },
          { question: 'Explain Kirchhoff\'s Current Law (KCL) and Kirchhoff\'s Voltage Law (KVL) with examples.', marks: 6 },
          { question: 'Differentiate between series and parallel circuits.', marks: 6 },
          { question: 'Define EMF, terminal voltage, and internal resistance of a battery.', marks: 6 },
          { question: 'Explain AC fundamentals: frequency, amplitude, RMS value, and phase.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Network Theorems: Apply Thevenin\'s theorem and Norton\'s theorem to solve a given circuit.', marks: 8 },
          { question: 'AC Circuits: Analyze series RLC circuit and find impedance, current, and power factor.', marks: 8 },
          { question: 'Transformers: Explain working principle of a single-phase transformer with EMF equation.', marks: 8 },
          { question: 'DC Machines: Explain working of DC motor and DC generator with applications.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Three-Phase Systems: Explain star and delta connections. Calculate line and phase voltages/currents.', marks: 8 },
          { question: 'Measuring Instruments: Explain working of voltmeter, ammeter, and wattmeter.', marks: 8 },
        ],
      },
    ],
  },
  'Computer Organization & Architecture': {
    subject: 'Computer Organization & Architecture',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain the basic structure of a computer with a block diagram.', marks: 6 },
          { question: 'Differentiate between RISC and CISC architectures.', marks: 6 },
          { question: 'Explain addressing modes with examples.', marks: 6 },
          { question: 'What is pipelining? Explain pipeline hazards.', marks: 6 },
          { question: 'Explain cache memory and its mapping techniques.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Instruction Cycle: Explain fetch-decode-execute cycle with timing diagram.', marks: 8 },
          { question: 'Memory Organization: Explain memory hierarchy, virtual memory, and page replacement algorithms.', marks: 8 },
          { question: 'I/O Organization: Explain I/O techniques – programmed I/O, interrupt-driven I/O, and DMA.', marks: 8 },
          { question: 'Arithmetic Operations: Explain addition, subtraction using 2\'s complement. Explain Booth\'s multiplication algorithm.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Control Unit: Explain hardwired and microprogrammed control units with differences.', marks: 8 },
          { question: 'Parallel Processing: Explain Flynn\'s classification and multiprocessor architecture.', marks: 8 },
        ],
      },
    ],
  },
  'Object Oriented Programming (C++/Java)': {
    subject: 'Object Oriented Programming (C++/Java)',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define OOP and explain its four pillars: encapsulation, abstraction, inheritance, polymorphism.', marks: 6 },
          { question: 'Explain classes and objects with a suitable example in C++/Java.', marks: 6 },
          { question: 'What is constructor and destructor? Explain types of constructors.', marks: 6 },
          { question: 'Explain function overloading and operator overloading with examples.', marks: 6 },
          { question: 'What is exception handling? Explain try, catch, throw with example.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Inheritance: Explain types of inheritance (single, multiple, multilevel, hierarchical) with examples.', marks: 8 },
          { question: 'Polymorphism: Explain compile-time and runtime polymorphism. Explain virtual functions and vtable.', marks: 8 },
          { question: 'Interfaces & Abstract Classes: Explain abstract classes and interfaces in Java with differences.', marks: 8 },
          { question: 'Collections & Generics: Explain ArrayList, HashMap, and generics in Java with examples.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'File Handling in Java: Explain file I/O operations using FileReader, FileWriter, BufferedReader.', marks: 8 },
          { question: 'Multithreading: Explain thread lifecycle, thread creation, and synchronization in Java.', marks: 8 },
        ],
      },
    ],
  },
  'Digital Electronics': {
    subject: 'Digital Electronics',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain number systems: binary, octal, hexadecimal and their conversions.', marks: 6 },
          { question: 'Explain basic logic gates (AND, OR, NOT, NAND, NOR, XOR) with truth tables.', marks: 6 },
          { question: 'Simplify Boolean expressions using K-map (3 and 4 variable).', marks: 6 },
          { question: 'Explain SR, JK, D, and T flip-flops with truth tables.', marks: 6 },
          { question: 'What are multiplexers and demultiplexers? Explain with examples.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Combinational Circuits: Design a full adder and full subtractor using logic gates.', marks: 8 },
          { question: 'Sequential Circuits: Design a 3-bit synchronous counter using JK flip-flops.', marks: 8 },
          { question: 'Registers & Shift Registers: Explain SISO, SIPO, PISO, PIPO shift registers with diagrams.', marks: 8 },
          { question: 'ADC & DAC: Explain working of Analog to Digital Converter and Digital to Analog Converter.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'PLDs: Explain ROM, PLA, and PAL as programmable logic devices.', marks: 8 },
          { question: 'State Machines: Design a Mealy and Moore machine for a given sequence detector.', marks: 8 },
        ],
      },
    ],
  },
  'Engineering Physics': {
    subject: 'Engineering Physics',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain interference of light and derive conditions for constructive and destructive interference.', marks: 6 },
          { question: 'What is diffraction? Explain single slit diffraction pattern.', marks: 6 },
          { question: 'Explain photoelectric effect and Einstein\'s photoelectric equation.', marks: 6 },
          { question: 'Define semiconductor. Explain intrinsic and extrinsic semiconductors.', marks: 6 },
          { question: 'Explain Heisenberg\'s uncertainty principle with examples.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          { question: 'Lasers: Explain the principle, construction, and working of a Ruby laser.', marks: 8 },
          { question: 'Optical Fibers: Explain total internal reflection, numerical aperture, and types of optical fibers.', marks: 8 },
          { question: 'Quantum Mechanics: Explain de Broglie hypothesis and derive Schrödinger\'s wave equation.', marks: 8 },
          { question: 'Superconductivity: Explain Meissner effect, BCS theory, and applications of superconductors.', marks: 8 },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          { question: 'Nanotechnology: Explain nanomaterials, their properties, and applications in engineering.', marks: 8 },
          { question: 'Crystal Structure: Explain Bragg\'s law and X-ray diffraction in crystals.', marks: 8 },
        ],
      },
    ],
  },
  'Data Structures & Algorithms': {
    subject: 'Data Structures & Algorithms',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define data structure. Differentiate between linear and non-linear data structures with examples.', marks: 6 },
          { question: 'Explain stack and queue with operations and applications.', marks: 6 },
          { question: 'What is a linked list? Explain types of linked lists.', marks: 6 },
          { question: 'Define binary tree and explain its traversal methods (Inorder, Preorder, Postorder).', marks: 6 },
          { question: 'What is hashing? Explain collision resolution techniques.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Sorting Algorithms: Explain and compare Bubble Sort, Merge Sort, and Quick Sort with time complexity analysis.',
            marks: 8,
          },
          {
            question: 'Tree Problems: Construct a Binary Search Tree (BST) for given data. Perform insertion, deletion, and search operations.',
            marks: 8,
          },
          {
            question: 'Graph Algorithms: Explain BFS and DFS traversal with examples. Apply on a given graph.',
            marks: 8,
          },
          {
            question: 'Dynamic Programming: Solve the Longest Common Subsequence (LCS) problem using dynamic programming. Show table construction.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Heap & Priority Queue: Explain max-heap and min-heap. Perform heapify and heap sort on given data.',
            marks: 8,
          },
          {
            question: 'Graph Shortest Path: Apply Dijkstra\'s algorithm on a given weighted graph and find shortest paths from source.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Operating Systems': {
    subject: 'Operating Systems',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain process states and process control block (PCB).', marks: 6 },
          { question: 'Define deadlock and state necessary conditions for deadlock.', marks: 6 },
          { question: 'Explain paging and segmentation with diagrams.', marks: 6 },
          { question: 'What is virtual memory? Explain its advantages.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question:
              'CPU Scheduling Problem: Given processes with arrival and burst times, apply FCFS, SJF, and Round Robin (Time Quantum = 2). Calculate waiting time and turnaround time.',
            marks: 8,
          },
          {
            question:
              'Deadlock Avoidance (Banker\'s Algorithm): Given Allocation, Max, and Available matrices, determine the safe sequence and whether the system is in a safe state.',
            marks: 8,
          },
          {
            question:
              'Memory Management: Explain paging mechanism and page replacement algorithms (FIFO, LRU, Optimal). Solve page fault problem for a given reference string.',
            marks: 8,
          },
          {
            question:
              'File System: Explain file allocation methods, directory structures, and disk scheduling algorithms (FCFS, SSTF, SCAN).',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question:
              'Deadlock Detection Problem: Given a resource allocation graph, detect deadlock and suggest a recovery method.',
            marks: 8,
          },
          {
            question:
              'Synchronization Problem: Solve the Producer-Consumer problem and Dining Philosophers problem using semaphores.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Theory of Computation': {
    subject: 'Theory of Computation',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define DFA and NFA. Explain their differences with examples.', marks: 6 },
          { question: 'What is a regular expression? Explain with applications.', marks: 6 },
          { question: 'Define context-free grammar (CFG) and give examples.', marks: 6 },
          { question: 'What is a Turing Machine? Explain its components.', marks: 6 },
          { question: 'Explain decidability and recognizability.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Automata Conversion Problem: Convert the given NFA to equivalent DFA and minimize the DFA.',
            marks: 8,
          },
          {
            question: 'Regular Expression Problem: Construct a regular expression for strings over {0,1} that: (i) End with "01", (ii) Contain even number of 0\'s.',
            marks: 8,
          },
          {
            question: 'Pushdown Automata (PDA): Design a PDA for the language L = { aⁿbⁿ | n ≥ 1 }.',
            marks: 8,
          },
          {
            question: 'Grammar Problem: Convert the given CFG into Chomsky Normal Form (CNF).',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Pumping Lemma: Prove that the language L = { aⁿbⁿcⁿ | n ≥ 1 } is not regular using the Pumping Lemma.',
            marks: 8,
          },
          {
            question: 'Turing Machine Design: Design a Turing Machine for (i) Checking palindrome over {0,1}, OR (ii) Recognizing the language aⁿbⁿ.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Database Management Systems (DBMS)': {
    subject: 'Database Management Systems (DBMS)',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain ACID properties of transactions with suitable examples.', marks: 6 },
          { question: 'Differentiate between 2NF, 3NF, and BCNF with examples.', marks: 6 },
          { question: 'Define transaction and explain its states with diagram.', marks: 6 },
          { question: 'What is indexing? Explain primary and secondary indexing.', marks: 6 },
          { question: 'Explain ER model and types of constraints (key, participation, etc.).', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'ER to Relational Model: Design an ER diagram for a Library Management System and convert it into relational schema with keys.',
            marks: 8,
          },
          {
            question: 'Normalization Problem: Given relation R(A, B, C, D, E) with functional dependencies A→B, B→C, AC→D, D→E. Normalize the relation up to BCNF.',
            marks: 8,
          },
          {
            question: 'SQL Queries: Write SQL queries for (i) Nested queries, (ii) Joins (INNER, LEFT), (iii) Aggregation with GROUP BY and HAVING.',
            marks: 8,
          },
          {
            question: 'Concurrency Control: Explain serializability, conflict vs view serializability, and lock-based protocols.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Transaction Scheduling Problem: Given a schedule, determine whether it is conflict serializable or view serializable. Draw the precedence graph.',
            marks: 8,
          },
          {
            question: 'Deadlock & Recovery: Explain deadlock detection and prevention, and recovery techniques (log-based recovery, checkpoints).',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Software Engineering': {
    subject: 'Software Engineering',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Software Engineering and explain its importance in software development.', marks: 6 },
          { question: 'Explain different Software Development Life Cycle (SDLC) models.', marks: 6 },
          { question: 'Define software requirements and explain types (functional & non-functional).', marks: 6 },
          { question: 'What is software testing? Explain its levels.', marks: 6 },
          { question: 'Explain software metrics and their significance.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'SDLC Models Comparison: Compare Waterfall, Spiral, and Agile models with advantages and disadvantages.',
            marks: 8,
          },
          {
            question: 'Requirement Engineering: Explain the process of requirement gathering and analysis. Prepare a Software Requirement Specification (SRS) outline for an online shopping system.',
            marks: 8,
          },
          {
            question: 'Software Design: Explain (i) Cohesion and Coupling, (ii) Structured design principles, (iii) Use of UML diagrams.',
            marks: 8,
          },
          {
            question: 'Software Testing: Explain (i) Black-box vs White-box testing, (ii) Unit, Integration, System, and Acceptance testing, (iii) Test case design techniques.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Case Study / Design Problem: Design a software system for a Library Management System including SRS and UML diagrams (Use Case / Class Diagram).',
            marks: 8,
          },
          {
            question: 'Project Management: Explain (i) Software project planning, (ii) Risk management, (iii) Cost estimation techniques (COCOMO model).',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Computer Networks': {
    subject: 'Computer Networks',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain the OSI reference model with functions of each layer.', marks: 6 },
          { question: 'Differentiate between TCP and UDP protocols.', marks: 6 },
          { question: 'Define subnetting and explain its need.', marks: 6 },
          { question: 'What are ARQ protocols? Explain Stop-and-Wait ARQ.', marks: 6 },
          { question: 'Define congestion control and its importance.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Routing Algorithms: Explain and compare (i) Distance Vector Routing, (ii) Link State Routing (Dijkstra\'s Algorithm).',
            marks: 8,
          },
          {
            question: 'Subnetting Problem: Given IP address 192.168.10.0/24, divide into 4 subnets. Find subnet mask, network address, and broadcast address for each subnet.',
            marks: 8,
          },
          {
            question: 'Transport Layer: Explain (i) TCP connection establishment (3-way handshake), (ii) Flow control and congestion control mechanisms.',
            marks: 8,
          },
          {
            question: 'Application Layer Protocols: Explain the working of (i) DNS, (ii) DHCP, (iii) HTTP.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Sliding Window Protocol: Explain Go-Back-N and Selective Repeat ARQ with examples.',
            marks: 8,
          },
          {
            question: 'Congestion Control Problem: Explain (i) Leaky Bucket Algorithm, (ii) Token Bucket Algorithm. Compare both with suitable diagrams.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Design & Analysis of Algorithms': {
    subject: 'Design & Analysis of Algorithms',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define time and space complexity. Explain Big-O, Big-Ω, and Big-Θ notations with examples.', marks: 6 },
          { question: 'Explain divide and conquer strategy with a suitable example.', marks: 6 },
          { question: 'Define greedy algorithm and state conditions for its applicability.', marks: 6 },
          { question: 'What is dynamic programming? Compare it with divide and conquer.', marks: 6 },
          { question: 'Explain NP-complete and NP-hard problems with examples.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Sorting Algorithms Analysis: Analyze Merge Sort and Quick Sort in terms of (i) Time complexity, (ii) Space complexity, (iii) Stability.',
            marks: 8,
          },
          {
            question: 'Greedy Method Problem: Solve the Fractional Knapsack Problem using the greedy approach with a suitable example.',
            marks: 8,
          },
          {
            question: 'Dynamic Programming Problem: Solve the 0/1 Knapsack Problem using dynamic programming. Show the complete table construction.',
            marks: 8,
          },
          {
            question: "Graph Algorithm: Explain Dijkstra's Algorithm and find the shortest path for a given weighted graph.",
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Travelling Salesman Problem (TSP): Solve TSP using dynamic programming or branch and bound method.',
            marks: 8,
          },
          {
            question: 'NP-Completeness Proof: Prove that a given problem (e.g., Vertex Cover / 3-SAT) is NP-complete.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Web Technologies': {
    subject: 'Web Technologies',
    sections: [
      {
        title: 'Section A',
        instruction: 'Programming Tasks – Compulsory',
        questions: [
          {
            question: 'HTML + CSS Design: Create a responsive webpage for a College Website with Header (Logo + Navigation bar), Sidebar/Menu, Content section, and Footer. Use CSS Flexbox/Grid.',
            marks: 6,
          },
          {
            question: 'Form Design + Validation: Create a Registration Form with fields: Name, Email, Password, Phone. Apply HTML validation and JavaScript validation (empty check, email format, password length).',
            marks: 6,
          },
          {
            question: 'CSS Styling: Design a webpage using External CSS, Hover effects, and Responsive design using media queries.',
            marks: 6,
          },
          {
            question: 'JavaScript DOM Manipulation: Create a page where (i) Button click changes text/color, (ii) Elements are added/removed dynamically, (iii) Current date/time is displayed.',
            marks: 6,
          },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Advanced Tasks – Attempt Any 1 or 2',
        questions: [
          {
            question: 'AJAX / Fetch API: Create a webpage that fetches data from a public API (e.g., JSONPlaceholder) and displays it dynamically without page reload.',
            marks: 8,
          },
          {
            question: 'CRUD Operation: Create a simple system to Add/Delete student records and display them in a table using JavaScript (or Node/PHP if required).',
            marks: 8,
          },
          {
            question: 'Login System: Create a login page with Username and Password fields. Validate using JavaScript and redirect to dashboard on success.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Mini Project – Major Task',
        questions: [
          {
            question: 'Mini Project (Very Important): Design a complete web application such as a Student Management System, E-commerce Website, or Blog Website. Include Frontend (HTML, CSS, JS) and basic backend logic (optional).',
            marks: 16,
          },
        ],
      },
    ],
  },
  'Compiler Design': {
    subject: 'Compiler Design',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain all phases of a compiler with diagram.', marks: 6 },
          { question: 'Define token, lexeme, and pattern with examples.', marks: 6 },
          { question: 'Differentiate between top-down and bottom-up parsing.', marks: 6 },
          { question: 'Explain symbol table and its organization.', marks: 6 },
          { question: 'What is intermediate code generation? Explain its types.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Lexical Analysis: Design a lexical analyzer to recognize (i) Identifiers, (ii) Keywords, (iii) Operators.',
            marks: 8,
          },
          {
            question: 'Parsing Problem: Construct an LL(1) parsing table for a given grammar and check whether it is LL(1).',
            marks: 8,
          },
          {
            question: 'Syntax Analysis: Explain shift-reduce parsing with stack operations and a suitable example.',
            marks: 8,
          },
          {
            question: 'Code Optimization: Explain optimization techniques – (i) Constant folding, (ii) Dead code elimination, (iii) Loop optimization.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Intermediate Code Generation: Generate (i) Three-address code, (ii) Quadruples, (iii) Triples for a given expression.',
            marks: 8,
          },
          {
            question: 'Parser Design Problem: Construct a parse tree and show derivation for a given input string using the provided grammar.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Artificial Intelligence': {
    subject: 'Artificial Intelligence',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Artificial Intelligence and explain characteristics of intelligent agents.', marks: 6 },
          { question: 'Differentiate between uninformed and informed search strategies.', marks: 6 },
          { question: 'What is a heuristic function? Explain with example.', marks: 6 },
          { question: 'Define knowledge representation and list its techniques.', marks: 6 },
          { question: 'Explain expert systems and their components.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Search Problem: Solve using A* algorithm with heuristic values. Show all steps and path cost.',
            marks: 8,
          },
          {
            question: 'Game Playing: Explain Minimax algorithm with example and apply Alpha-Beta pruning.',
            marks: 8,
          },
          {
            question: 'Knowledge Representation: Explain (i) Predicate logic, (ii) Semantic networks, (iii) Frames.',
            marks: 8,
          },
          {
            question: 'Machine Learning Basics in AI: Explain (i) Supervised vs Unsupervised learning, (ii) Classification vs Regression, (iii) Overfitting.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'AI System Design: Design an AI system for a real-world problem (e.g., medical diagnosis or chatbot) including problem formulation, representation, and solution approach.',
            marks: 8,
          },
          {
            question: 'Reasoning Techniques: Explain (i) Forward chaining, (ii) Backward chaining with suitable examples.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Machine Learning': {
    subject: 'Machine Learning',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Machine Learning and explain its types (supervised, unsupervised, reinforcement).', marks: 6 },
          { question: 'Differentiate between classification and regression with examples.', marks: 6 },
          { question: 'Explain overfitting and underfitting with suitable examples.', marks: 6 },
          { question: 'Define feature selection and feature scaling.', marks: 6 },
          { question: 'Explain confusion matrix and evaluation metrics (accuracy, precision, recall, F1-score).', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Linear Regression: Derive the cost function for linear regression and explain the gradient descent algorithm.',
            marks: 8,
          },
          {
            question: 'Decision Trees: Explain decision tree learning using Entropy and Information Gain. Construct a decision tree for a given dataset.',
            marks: 8,
          },
          {
            question: 'Clustering: Explain K-Means clustering algorithm with steps and example. Discuss limitations of K-Means.',
            marks: 8,
          },
          {
            question: 'Model Evaluation: Explain (i) Cross-validation, (ii) Bias-variance tradeoff, (iii) ROC curve.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Classification Problem: Solve a classification problem using Logistic Regression OR K-Nearest Neighbors (KNN).',
            marks: 8,
          },
          {
            question: 'Neural Networks: Explain (i) Structure of Artificial Neural Network, (ii) Forward propagation, (iii) Backpropagation algorithm.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Distributed Systems': {
    subject: 'Distributed Systems',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Distributed System and explain its characteristics.', marks: 6 },
          { question: 'Explain client-server and peer-to-peer models.', marks: 6 },
          { question: 'What is RPC (Remote Procedure Call)? Explain its working.', marks: 6 },
          { question: 'Define synchronization and logical clocks.', marks: 6 },
          { question: 'Explain fault tolerance in distributed systems.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Clock Synchronization: Explain (i) Logical clocks (Lamport clocks), (ii) Vector clocks. Solve an example problem with timestamps.',
            marks: 8,
          },
          {
            question: 'Mutual Exclusion: Explain distributed mutual exclusion algorithms – (i) Centralized, (ii) Ricart-Agrawala, (iii) Token-based.',
            marks: 8,
          },
          {
            question: 'Consistency Models: Explain (i) Sequential consistency, (ii) Causal consistency, (iii) Eventual consistency.',
            marks: 8,
          },
          {
            question: 'Distributed File Systems: Explain architecture, naming, and replication. Give examples such as NFS and HDFS.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Leader Election Problem: Explain and solve using (i) Bully Algorithm, (ii) Ring Algorithm.',
            marks: 8,
          },
          {
            question: 'Fault Tolerance & Recovery: Explain (i) Checkpointing, (ii) Rollback recovery, (iii) Byzantine failures.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Cloud Computing': {
    subject: 'Cloud Computing',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Cloud Computing and explain its key characteristics (on-demand, scalability, etc.).', marks: 6 },
          { question: 'Differentiate between IaaS, PaaS, and SaaS with examples.', marks: 6 },
          { question: 'What is virtualization? Explain types of virtualization.', marks: 6 },
          { question: 'Define cloud deployment models (public, private, hybrid, community).', marks: 6 },
          { question: 'Explain cloud security challenges.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Cloud Architecture: Explain cloud computing architecture including (i) Frontend, (ii) Backend, (iii) Virtualization layer.',
            marks: 8,
          },
          {
            question: 'Virtualization: Explain (i) Hypervisors (Type 1 & Type 2), (ii) Virtual machine vs container.',
            marks: 8,
          },
          {
            question: 'Cloud Storage & Big Data: Explain (i) Distributed storage systems, (ii) Hadoop ecosystem (HDFS, MapReduce).',
            marks: 8,
          },
          {
            question: 'Load Balancing & Resource Management: Explain (i) Load balancing techniques, (ii) Resource allocation strategies.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Cloud System Design Problem: Design a cloud-based system for an E-commerce platform OR Video streaming service. Include architecture and scalability considerations.',
            marks: 8,
          },
          {
            question: 'Security & Performance: Explain (i) Data security in cloud (encryption, authentication), (ii) Performance optimization (caching, CDN, auto-scaling).',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Big Data Analytics': {
    subject: 'Big Data Analytics',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Big Data and explain its characteristics (5 V\'s).', marks: 6 },
          { question: 'Differentiate between traditional data processing and big data processing.', marks: 6 },
          { question: 'What is Hadoop? Explain its components.', marks: 6 },
          { question: 'Define MapReduce and its working principle.', marks: 6 },
          { question: 'Explain NoSQL databases and their types.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Hadoop Ecosystem: Explain (i) HDFS architecture, (ii) NameNode and DataNode roles, (iii) Data replication.',
            marks: 8,
          },
          {
            question: 'MapReduce Problem: Explain MapReduce with the Word Count example. Show Input, Mapper, and Reducer stages.',
            marks: 8,
          },
          {
            question: 'NoSQL Databases: Explain types of NoSQL databases – (i) Key-Value, (ii) Document, (iii) Column-family, (iv) Graph.',
            marks: 8,
          },
          {
            question: 'Data Processing Frameworks: Compare (i) Hadoop vs Spark, (ii) Batch vs Real-time processing.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Big Data System Design: Design a big data analytics system for Social media analysis OR E-commerce recommendation system.',
            marks: 8,
          },
          {
            question: 'Data Analytics Techniques: Explain (i) Data preprocessing, (ii) Data visualization, (iii) Machine learning integration in big data.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Data Science': {
    subject: 'Data Science',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Data Science and explain its lifecycle in detail.', marks: 6 },
          { question: 'Differentiate between Data Science, Machine Learning, and Artificial Intelligence.', marks: 6 },
          { question: 'What is data preprocessing? Explain its importance in data analysis.', marks: 6 },
          { question: 'Define data visualization and list commonly used tools.', marks: 6 },
          { question: 'Explain different types of data: (i) Structured, (ii) Semi-structured, (iii) Unstructured.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Data Preprocessing: Explain (i) Handling missing values, (ii) Data normalization and scaling, (iii) Encoding categorical data.',
            marks: 8,
          },
          {
            question: 'Exploratory Data Analysis (EDA): Explain the steps involved in EDA with examples – (i) Descriptive statistics, (ii) Correlation analysis, (iii) Outlier detection.',
            marks: 8,
          },
          {
            question: 'Data Visualization: Explain different visualization techniques – (i) Bar chart, (ii) Histogram, (iii) Scatter plot. Discuss suitable use cases for each.',
            marks: 8,
          },
          {
            question: 'Predictive Modeling: Explain (i) Regression models, (ii) Classification models, (iii) Model evaluation techniques.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Data Science Pipeline Design: Design a complete data science workflow for Customer churn prediction OR Sales forecasting.',
            marks: 8,
          },
          {
            question: 'Case Study / Real-World Problem: Analyze a dataset by explaining (i) Data cleaning techniques, (ii) Model selection process, (iii) Result interpretation.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Cyber Security': {
    subject: 'Cyber Security',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Cyber Security and explain its importance in modern systems.', marks: 6 },
          { question: 'Differentiate between symmetric and asymmetric encryption with examples.', marks: 6 },
          { question: 'What is a firewall? Explain its types.', marks: 6 },
          { question: 'Define malware and explain different types (virus, worm, Trojan).', marks: 6 },
          { question: 'Explain authentication and authorization mechanisms.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Cryptography: Explain the RSA algorithm with a suitable numerical example.',
            marks: 8,
          },
          {
            question: 'Network Security: Discuss common cyber attacks – (i) Denial of Service (DoS), (ii) Man-in-the-Middle (MITM), (iii) SQL Injection.',
            marks: 8,
          },
          {
            question: 'Digital Security: Explain (i) Digital signatures, (ii) Certificates, (iii) Public Key Infrastructure (PKI).',
            marks: 8,
          },
          {
            question: 'Intrusion Detection Systems: Explain (i) Types of IDS (Host-based, Network-based), (ii) Working mechanism, (iii) Advantages and limitations.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Secure System Design: Design a secure network architecture for an organization including firewall placement, encryption methods, and access control.',
            marks: 8,
          },
          {
            question: 'Case Study / Attack Analysis: Analyze a real-world cyber attack scenario and explain (i) Type of attack, (ii) Vulnerabilities exploited, (iii) Prevention techniques.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Blockchain Technology': {
    subject: 'Blockchain Technology',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Blockchain Technology and explain its key features (decentralization, immutability, transparency).', marks: 6 },
          { question: 'Explain the role of hash functions in blockchain.', marks: 6 },
          { question: 'What is mining? Explain Proof of Work (PoW).', marks: 6 },
          { question: 'Define smart contracts and their applications.', marks: 6 },
          { question: 'Differentiate between public and private blockchains.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Blockchain Architecture: Explain the structure of a blockchain including (i) Blocks, (ii) Transactions, (iii) Merkle tree.',
            marks: 8,
          },
          {
            question: 'Consensus Mechanisms: Compare (i) Proof of Work (PoW), (ii) Proof of Stake (PoS), (iii) Delegated Proof of Stake (DPoS).',
            marks: 8,
          },
          {
            question: 'Ethereum Platform: Explain (i) Ethereum architecture, (ii) Gas concept, (iii) Smart contract execution.',
            marks: 8,
          },
          {
            question: 'Security in Blockchain: Discuss (i) 51% attack, (ii) Double spending, (iii) Sybil attack.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Blockchain Application Design: Design a blockchain-based system for Supply chain management OR Digital voting system.',
            marks: 8,
          },
          {
            question: 'Transaction Process Analysis: Explain the lifecycle of a blockchain transaction including (i) Creation, (ii) Validation, (iii) Block addition, (iv) Confirmation.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Internet of Things (IoT)': {
    subject: 'Internet of Things (IoT)',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Define Internet of Things (IoT) and explain its characteristics.', marks: 6 },
          { question: 'Explain the IoT architecture layers.', marks: 6 },
          { question: 'What are sensors and actuators? Give examples.', marks: 6 },
          { question: 'Define embedded systems in IoT.', marks: 6 },
          { question: 'Explain communication protocols used in IoT (MQTT, HTTP, CoAP).', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'IoT System Design: Explain the design of an IoT system including (i) Devices, (ii) Connectivity, (iii) Data processing.',
            marks: 8,
          },
          {
            question: 'Hardware Platforms: Explain (i) Arduino, (ii) Raspberry Pi, and the differences between them.',
            marks: 8,
          },
          {
            question: 'IoT Communication Models: Explain different IoT communication models – (i) Device-to-Device, (ii) Device-to-Cloud, (iii) Cloud-to-Cloud.',
            marks: 8,
          },
          {
            question: 'IoT Security: Discuss (i) Security challenges in IoT, (ii) Data privacy, (iii) Encryption techniques.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'IoT Application Design: Design an IoT-based system for Smart Home Automation OR Smart Healthcare Monitoring.',
            marks: 8,
          },
          {
            question: 'Case Study / Real-world Application: Analyze an IoT application (e.g., smart city, agriculture, or industrial IoT) and explain (i) Components, (ii) Data flow, (iii) Benefits.',
            marks: 8,
          },
        ],
      },
    ],
  },
  'Mobile Application Development': {
    subject: 'Mobile Application Development',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt All – 5 × 6 marks',
        questions: [
          { question: 'Explain the Android architecture and its components.', marks: 6 },
          { question: 'Describe the Activity lifecycle with diagram.', marks: 6 },
          { question: 'What are Intents? Explain types with examples.', marks: 6 },
          { question: 'Define UI components in Android (TextView, Button, RecyclerView, etc.).', marks: 6 },
          { question: 'Explain SQLite database and its use in mobile applications.', marks: 6 },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt Any 3 – 3 × 8 marks',
        questions: [
          {
            question: 'Android App Development: Design an Android application for a user login system including (i) UI layout, (ii) Input validation, (iii) Navigation.',
            marks: 8,
          },
          {
            question: 'Layouts & Event Handling: Explain different layout types – (i) LinearLayout, (ii) Relative/ConstraintLayout, (iii) FrameLayout. Also explain event handling in Android.',
            marks: 8,
          },
          {
            question: 'Database Integration: Explain (i) SQLite database operations (CRUD), (ii) Content providers.',
            marks: 8,
          },
          {
            question: 'API Integration: Explain (i) REST API, (ii) JSON parsing, (iii) Fetching data using API in Android.',
            marks: 8,
          },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt Any 2 – 2 × 8 marks',
        questions: [
          {
            question: 'Mobile App Design Problem: Design a complete mobile application (e.g., Student Management System or E-commerce App) including (i) Architecture, (ii) UI flow, (iii) Database.',
            marks: 8,
          },
          {
            question: 'Performance & Security: Explain (i) Performance optimization techniques, (ii) Security issues in mobile apps (data leakage, permissions, encryption).',
            marks: 8,
          },
        ],
      },
    ],
  },
};
