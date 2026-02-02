
// import types removed for JS compatibility

export const INITIAL_RESOURCES = [
  {
    id: 'dsa-1',
    title: 'Striver SDE Sheet',
    description: 'A comprehensive list of 180+ problems curated for top product-based companies.',
    url: 'https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/',
    category: 'DSA',
    difficulty: 'Hard',
    type: 'Problem Set',
    tags: ['SDE', 'Interview Preparation', 'Sheet']
  },
  {
    id: 'dsa-2',
    title: 'Love Babbar 450 DSA Sheet',
    description: 'Excellent curated set of 450 problems for beginners to reach advanced DSA levels.',
    url: 'https://www.geeksforgeeks.org/explore?page=1&curated%5B%5D=Love%20Babbar%20DSA%20Sheet',
    category: 'DSA',
    difficulty: 'Medium',
    type: 'Problem Set',
    tags: ['450 Sheet', 'DSA', 'Structured']
  },
  {
    id: 'apt-1',
    title: 'IndiaBix Quantitative Aptitude',
    description: 'Topic-wise aptitude questions with detailed explanations for campus placements.',
    url: 'https://www.indiabix.com/aptitude/questions-and-answers/',
    category: 'Aptitude',
    difficulty: 'Easy',
    type: 'Problem Set',
    tags: ['Quants', 'Aptitude', 'Placement']
  },
  {
    id: 'apt-2',
    title: 'Logical Reasoning Tutorials',
    description: 'Free resources and practice questions for logical and analytical reasoning.',
    url: 'https://www.indiabix.com/logical-reasoning/questions-and-answers/',
    category: 'Aptitude',
    difficulty: 'Medium',
    type: 'Guide',
    tags: ['Logical', 'Reasoning']
  },
  {
    id: 'hr-1',
    title: 'Top 50 HR Interview Questions',
    description: 'Common HR questions with sample answers and tips for answering effectively.',
    url: 'https://www.geeksforgeeks.org/top-50-hr-interview-questions-and-answers-2023/',
    category: 'HR',
    difficulty: 'Easy',
    type: 'Guide',
    tags: ['HR', 'Soft Skills', 'Interview']
  },
  {
    id: 'hr-2',
    title: 'STAR Method Guide',
    description: 'Learn how to answer behavioral interview questions using the STAR technique.',
    url: 'https://www.themuse.com/advice/star-method-interview-questions',
    category: 'HR',
    difficulty: 'Medium',
    type: 'Article',
    tags: ['Behavioral', 'Framework']
  },
  {
    id: 'tech-1',
    title: 'DBMS Interview Questions',
    description: 'Crucial Database Management System concepts and queries for interviews.',
    url: 'https://www.interviewbit.com/dbms-interview-questions/',
    category: 'Technical',
    difficulty: 'Medium',
    type: 'Guide',
    tags: ['DBMS', 'SQL', 'Technical']
  },
  {
    id: 'tech-2',
    title: 'Operating Systems Preparation',
    description: 'In-depth guide to OS concepts like multithreading, paging, and deadlocks.',
    url: 'https://www.geeksforgeeks.org/operating-systems/',
    category: 'Technical',
    difficulty: 'Hard',
    type: 'Article',
    tags: ['OS', 'CS Fundamentals']
  },
  {
    id: 'mock-1',
    title: 'TCS NQT Full Mock Test 2025',
    description: 'Simulated environment for TCS National Qualifier Test including Quants, Verbal, and Programming.',
    url: 'https://www.google.com/search?q=tcs+nqt+mock+test',
    category: 'Mock Test',
    difficulty: 'Medium',
    type: 'Mock Test',
    tags: ['TCS', 'NQT', 'Full Mock'],
    duration: '180 mins',
    questions: 80
  },
  {
    id: 'mock-2',
    title: 'FAANG DSA Challenge #1',
    description: 'Intense 3-problem coding challenge covering Graphs and Dynamic Programming.',
    url: 'https://leetcode.com/discuss/interview-question',
    category: 'Mock Test',
    difficulty: 'Hard',
    type: 'Mock Test',
    tags: ['FAANG', 'Coding', 'DSA'],
    duration: '90 mins',
    questions: 3
  },
  {
    id: 'mock-3',
    title: 'General Aptitude Quick Mock',
    description: '20 high-frequency aptitude questions from recent Infosys and Wipro drives.',
    url: 'https://www.indiabix.com/online-test/aptitude-test/',
    category: 'Mock Test',
    difficulty: 'Easy',
    type: 'Mock Test',
    tags: ['Aptitude', 'Quick', 'Mass Recruiter'],
    duration: '30 mins',
    questions: 20
  }
];

export const MOCK_STUDENTS = [
  {
    id: 's1',
    name: 'Aarav Sharma',
    progress: { completedIds: ['dsa-1', 'apt-1', 'hr-1', 'mock-1', 'tech-1'] }
  },
  {
    id: 's2',
    name: 'Ishani Gupta',
    progress: { completedIds: ['tech-1', 'tech-2', 'dsa-2', 'mock-3', 'dsa-1', 'hr-2'] }
  },
  {
    id: 's3',
    name: 'Rohan Mehta',
    progress: { completedIds: ['apt-1', 'apt-2'] }
  },
  {
    id: 's4',
    name: 'Kriti Verma',
    progress: { completedIds: ['mock-1', 'mock-2', 'mock-3', 'dsa-1', 'dsa-2', 'tech-1', 'tech-2', 'hr-1', 'hr-2'] }
  },
  {
    id: 's5',
    name: 'Siddharth Nair',
    progress: { completedIds: ['apt-1'] }
  },
  {
    id: 's6',
    name: 'Ananya Roy',
    progress: { completedIds: ['dsa-1', 'dsa-2', 'tech-1'] }
  }
];
