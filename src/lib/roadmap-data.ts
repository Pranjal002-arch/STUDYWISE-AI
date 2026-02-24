export interface RoadmapSection {
  title: string;
  content: string | string[];
  variant?: 'default' | 'important' | 'extra' | 'practice' | 'questions';
}

export interface SubjectRoadmap {
  title: string;
  sections: RoadmapSection[];
}

export const roadmaps: Record<string, SubjectRoadmap> = {
  'Engineering Mathematics I': {
    title: 'Engineering Mathematics I',
    sections: [
      {
        title: 'Interview Relevance',
        content: 'Used in ML, Graphics, Algorithms',
      },
      {
        title: 'What to Master',
        content: [
          'Limits & Derivatives',
          'Integration',
          'Differential Equations',
          'Matrices basics',
        ],
        variant: 'important',
      },
      {
        title: 'Extra (Placement Boost)',
        content: ['Matrix multiplication', 'Eigenvalues (for ML future)'],
        variant: 'extra',
      },
    ],
  },
  'Engineering Physics': {
    title: 'Engineering Physics',
    sections: [
      {
        title: 'Interview Relevance',
        content: 'Low for IT interviews.',
      },
      {
        title: 'Focus Only On',
        content: [
          'Semiconductor basics (helps in electronics)',
          'Wave theory (optional)',
        ],
        variant: 'important',
      },
      {
        title: '',
        content: 'No need for deep prep for placements.',
      },
    ],
  },
  'Programming for Problem Solving (C)': {
    title: 'Programming for Problem Solving (C)',
    sections: [
      {
        title: 'VERY IMPORTANT',
        content: 'This is a foundational subject for placements.',
        variant: 'important',
      },
      {
        title: 'Must Master',
        content: [
          'Loops',
          'Recursion',
          'Pointers',
          'Arrays',
          'Structures',
          'File Handling',
        ],
        variant: 'important',
      },
      {
        title: 'Interview Questions',
        content: [
          'Reverse array',
          'Check palindrome',
          'Swap without temp',
          'Memory allocation',
        ],
        variant: 'questions',
      },
      {
        title: 'Practice',
        content: 'Practice 100–150 problems.',
        variant: 'practice',
      },
    ],
  },
  'Basic Electrical Engineering': {
    title: 'Basic Electrical Engineering',
    sections: [
      {
        title: 'Interview Relevance',
        content: 'Low IT relevance.',
      },
      {
        title: 'Just Know',
        content: ["Ohm's law", 'Basic circuits', 'Power'],
      },
      {
        title: '',
        content: 'Enough for viva.',
      },
    ],
  },
  'Computer Organization & Architecture': {
    title: 'Computer Organization & Architecture (COA)',
    sections: [
      {
        title: 'Importance',
        content: 'Important for Product Companies',
      },
      {
        title: 'Must Master',
        content: [
          'CPU architecture',
          'Cache memory',
          'Instruction cycle',
          'Pipelining',
          'Addressing modes',
        ],
        variant: 'important',
      },
      {
        title: 'Common Questions',
        content: [
          'What is cache?',
          'Difference between RAM & ROM?',
          'What is pipelining hazard?',
        ],
        variant: 'questions',
      },
    ],
  },
  'Engineering Mathematics II': {
    title: 'Engineering Mathematics II',
    sections: [
      {
        title: 'Importance',
        content: 'Important for ML & Algorithms.',
      },
      {
        title: 'Focus',
        content: ['Probability', 'Random Variables', 'Vector Calculus', 'Laplace'],
        variant: 'important',
      },
      {
        title: '',
        content: 'Probability is VERY important for interviews.',
        variant: 'important'
      },
    ],
  },
  'Object Oriented Programming (C++/Java)': {
    title: 'Object Oriented Programming (C++/Java)',
    sections: [
      {
        title: 'EXTREMELY IMPORTANT',
        content: 'Core concept for almost all software development roles.',
        variant: 'important',
      },
      {
        title: 'Must Master',
        content: [
          'Encapsulation',
          'Abstraction',
          'Inheritance',
          'Polymorphism',
          'Constructor/Destructor',
          'Exception Handling',
          'Interfaces (Java)',
        ],
        variant: 'important',
      },
      {
        title: 'Interview Questions',
        content: [
          'What is virtual function?',
          'Diamond problem?',
          'Difference between abstract class and interface?',
        ],
        variant: 'questions',
      },
    ],
  },
  'Digital Electronics': {
    title: 'Digital Electronics',
    sections: [
      {
        title: 'Importance',
        content: 'Moderate Importance',
      },
      {
        title: 'Focus',
        content: ['Logic gates', 'Flip-flops', 'Counters', 'Boolean Algebra'],
        variant: 'important',
      },
    ],
  },
  'Engineering Mathematics III': {
    title: 'Engineering Mathematics III',
    sections: [
      {
        title: 'Focus',
        content: ['Numerical methods', 'Fourier', 'Partial derivatives'],
      },
      {
        title: '',
        content: 'Only useful if going into ML/Graphics.',
      },
    ],
  },
  'Data Structures & Algorithms': {
    title: 'Data Structures & Algorithms (DSA)',
    sections: [
      {
        title: 'MOST IMPORTANT SUBJECT - CORE OF PLACEMENTS',
        content: 'This is the most critical subject for technical interviews.',
        variant: 'important',
      },
      {
        title: 'Must Master',
        content: [
          '**Basic:** Arrays, Strings, Recursion, Linked List, Stack, Queue',
          '**Intermediate:** Trees, BST, Heap, Hashing',
          '**Advanced:** Graphs, DP, Greedy, Backtracking, Sliding Window',
        ],
        variant: 'important',
      },
      {
        title: 'Target',
        content: 'Solve 500+ problems before placements.',
        variant: 'practice',
      },
    ],
  },
  'Discrete Mathematics': {
    title: 'Discrete Mathematics',
    sections: [
      {
        title: 'Importance',
        content: 'Important for Logic & DSA',
      },
      {
        title: 'Must Know',
        content: [
          'Set theory',
          'Relations',
          'Recurrence relations',
          'Graph theory basics',
          'Propositional logic',
        ],
        variant: 'important',
      },
    ],
  },
  'Operating Systems': {
    title: 'Operating Systems',
    sections: [
      {
        title: 'HIGHLY ASKED',
        content: 'A very common topic in interviews.',
        variant: 'important',
      },
      {
        title: 'Must Master',
        content: [
          'Process vs Thread',
          'Scheduling',
          'Deadlock',
          'Paging',
          'Segmentation',
          'Synchronization (Semaphore, Mutex)',
        ],
        variant: 'important',
      },
      {
        title: 'Frequently Asked',
        content: [
          'What is deadlock?',
          'What is virtual memory?',
          'Explain producer-consumer.',
        ],
        variant: 'questions',
      },
    ],
  },
  'Theory of Computation': {
    title: 'Theory of Computation',
    sections: [
      {
        title: 'Product Companies Ask',
        content: 'Often appears in interviews for top product-based companies.',
      },
      {
        title: 'Focus',
        content: ['DFA/NFA', 'Regular Expressions', 'PDA', 'Turing Machine basics'],
        variant: 'important',
      },
    ],
  },
  'Database Management Systems (DBMS)': {
    title: 'Database Management Systems (DBMS)',
    sections: [
      {
        title: 'EXTREMELY IMPORTANT',
        content: 'Essential for backend and full-stack roles.',
        variant: 'important',
      },
      {
        title: 'Must Master',
        content: [
          'Normalization',
          'Joins',
          'Indexing',
          'Transactions',
          'ACID',
          'Locks',
          'Query optimization',
        ],
        variant: 'important',
      },
      {
        title: 'Practice',
        content: 'Practice 100 SQL problems.',
        variant: 'practice',
      },
    ],
  },
  'Software Engineering': {
    title: 'Software Engineering',
    sections: [
      {
        title: 'HR + Managerial Round',
        content: 'Concepts are often discussed in later interview rounds.',
      },
      {
        title: 'Focus',
        content: ['SDLC', 'Agile', 'Scrum', 'Testing types', 'Requirement analysis'],
        variant: 'important',
      },
    ],
  },
  'Computer Networks': {
    title: 'Computer Networks',
    sections: [
      {
        title: 'HIGHLY ASKED',
        content: 'Crucial for understanding how the internet and services work.',
        variant: 'important',
      },
      {
        title: 'Must Master',
        content: [
          'OSI vs TCP/IP',
          'TCP 3-way handshake',
          'UDP',
          'Congestion control',
          'Routing algorithms',
          'DNS',
          'HTTP/HTTPS',
        ],
        variant: 'important',
      },
    ],
  },
  'Design & Analysis of Algorithms': {
    title: 'Design & Analysis of Algorithms',
    sections: [
      {
        title: 'Advanced DSA',
        content: 'Builds upon the core DSA subject.',
      },
      {
        title: 'Focus',
        content: [
          'Time complexity analysis',
          'Master theorem',
          'Divide & Conquer',
          'Greedy',
          'DP',
          'NP-Complete',
        ],
        variant: 'important',
      },
    ],
  },
  'Web Technologies': {
    title: 'Web Technologies',
    sections: [
      {
        title: 'For Projects',
        content: 'Essential for building a strong portfolio.',
      },
      {
        title: 'Learn',
        content: ['HTML', 'CSS', 'JS', 'React', 'Node', 'REST APIs'],
        variant: 'important',
      },
      {
        title: 'Project',
        content: 'Build 1 strong project.',
        variant: 'practice',
      },
    ],
  },
  'Compiler Design': {
    title: 'Compiler Design',
    sections: [
      {
        title: 'Product companies',
        content: 'Good to know for certain roles in product companies.',
      },
      {
        title: 'Focus',
        content: [
          'Phases of compiler',
          'Lexical analysis',
          'Parsing',
          'Intermediate code generation',
        ],
        variant: 'important',
      },
    ],
  },
  'Artificial Intelligence': {
    title: 'Artificial Intelligence',
    sections: [
      {
        title: 'Focus',
        content: ['Search algorithms (A*)', 'Heuristics', 'Game trees', 'Minimax'],
        variant: 'important',
      },
    ],
  },
  'Machine Learning': {
    title: 'Machine Learning',
    sections: [
      {
        title: 'Trending',
        content: 'A high-demand field.',
      },
      {
        title: 'Must Know',
        content: [
          'Linear Regression',
          'Logistic Regression',
          'Decision Tree',
          'Random Forest',
          'Bias-Variance',
          'Cross Validation',
        ],
        variant: 'important',
      },
      {
        title: 'Projects',
        content: 'Build 2 projects.',
        variant: 'practice',
      },
    ],
  },
  'Distributed Systems': {
    title: 'Distributed Systems',
    sections: [
      {
        title: 'Product companies',
        content: 'Important for large-scale systems.',
      },
      {
        title: 'Focus',
        content: ['CAP theorem', 'Consistency', 'Replication', 'Consensus'],
        variant: 'important',
      },
    ],
  },
  'Cloud Computing': {
    title: 'Cloud Computing',
    sections: [
      {
        title: 'Focus',
        content: ['AWS basics', 'EC2', 'S3', 'Docker'],
        variant: 'important',
      },
      {
        title: 'Project',
        content: 'Deploy project.',
        variant: 'practice',
      },
    ],
  },
  'Big Data Analytics': {
    title: 'Big Data',
    sections: [
      {
        title: 'Learn',
        content: ['Hadoop', 'Spark', 'MapReduce'],
        variant: 'important',
      },
    ],
  },
  'Data Science': {
    title: 'Data Science',
    sections: [
      {
        title: 'Focus',
        content: ['EDA', 'Data cleaning', 'Visualization'],
        variant: 'important',
      },
    ],
  },
  'Cyber Security': {
    title: 'Cyber Security',
    sections: [
      {
        title: 'Go Deep',
        content: 'Since you have prior experience, focus on advanced topics.',
      },
      {
        title: 'Must Know',
        content: ['Cryptography', 'Hashing', 'SSL/TLS', 'Ethical hacking basics'],
        variant: 'important',
      },
    ],
  },
  'Blockchain Technology': {
    title: 'Blockchain',
    sections: [
      {
        title: 'Understand',
        content: ['Hashing', 'Consensus', 'Smart contracts basics'],
        variant: 'important',
      },
    ],
  },
  'Internet of Things (IoT)': {
    title: 'Internet of Things (IoT)',
    sections: [
      {
        title: 'Focus',
        content: 'Basics only unless specialization.',
      },
    ],
  },
};
