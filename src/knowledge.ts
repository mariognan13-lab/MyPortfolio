import { credentials, projects } from './data';

export const categories = {
  core: 'Foundations',
  algorithms: 'Algorithms',
  systems: 'Systems',
  tools: 'Languages & tools',
  ml: 'Machine learning',
};

type Topic = {
  label: string;
  category: keyof typeof categories;
  position: [number, number];
  compact: [number, number];
  description: string;
  evidence: string[];
};

// Percent coordinates keep the original layout on wide screens. Narrow maps
// have a separate arrangement so the labels stay readable without zooming.
export const topics = {
  cs: {
    label: 'Computer Science', category: 'core', position: [50, 40], compact: [49, 38],
    description: 'At PVPSIT I study how algorithms, operating systems and databases fit together. My projects put those ideas to work in web apps and prediction tools.',
    evidence: ['timeline', 'projects'],
  },
  dsa: {
    label: 'Data Structures & Algorithms', category: 'algorithms', position: [30, 14], compact: [44, 8],
    description: 'I practice choosing between arrays, stacks, queues, trees and graphs in C++. I compare time and memory costs when I solve contest problems.',
    evidence: ['coding-profiles'],
  },
  os: {
    label: 'Operating Systems', category: 'systems', position: [71, 14], compact: [83, 9],
    description: 'My coursework covers process scheduling, memory management and deadlocks. In Red Hat labs I worked with Linux services, users and permissions.',
    evidence: ['linux', 'timeline'],
  },
  java: {
    label: 'Java', category: 'tools', position: [10, 18], compact: [12, 12],
    description: 'I use Java for coursework and algorithm exercises, organizing code with classes, interfaces and packages and handling errors with exceptions.',
    evidence: ['timeline'],
  },
  webdev: {
    label: 'Web Development', category: 'core', position: [19, 40], compact: [17, 34],
    description: 'I built Traffic IQ with Next.js and used React and Vite for StartupGen AI. Both apps use FastAPI to connect the interface to data and external services.',
    evidence: ['traffic', 'startup', 'responsive'],
  },
  networks: {
    label: 'Computer Networks', category: 'systems', position: [85, 33], compact: [83, 32],
    description: 'I study TCP/IP, DNS and routing. Traffic IQ brings that coursework into a web app that requests routes, traffic conditions and nearby places from several services.',
    evidence: ['traffic', 'aws-architecture'],
  },
  cpp: {
    label: 'C++', category: 'tools', position: [30, 60], compact: [14, 56],
    description: 'C++ is my main language for competitive programming. I use standard library containers and algorithms to solve sorting, search and graph problems.',
    evidence: ['coding-profiles'],
  },
  python: {
    label: 'Python', category: 'tools', position: [68, 54], compact: [76, 53],
    description: 'I use Python to prepare field records, train regression models and build Streamlit interfaces. Traffic IQ also uses Python for its FastAPI backend.',
    evidence: ['rice', 'traffic', 'python-2'],
  },
  dbms: {
    label: 'Database Systems', category: 'systems', position: [50, 70], compact: [44, 64],
    description: 'I use SQL for relational data. In Traffic IQ, I used MongoDB to store sessions and keep each user’s saved routes and places private.',
    evidence: ['traffic', 'startup'],
  },
  ml: {
    label: 'Machine Learning', category: 'ml', position: [85, 70], compact: [82, 72],
    description: 'I compared nine regression models for rice yield using five-fold cross-validation. XGBoost achieved an R² of 0.9904 and a root mean squared error of 905 kg.',
    evidence: ['rice'],
  },
  git: {
    label: 'Git & GitHub', category: 'tools', position: [61, 85], compact: [27, 85],
    description: 'I use Git to track changes and GitHub to share projects. The source for this portfolio includes the React components, TypeScript data and styles behind this map.',
    evidence: ['source', 'projects'],
  },
  cloud: {
    label: 'Cloud & Linux', category: 'systems', position: [89, 88], compact: [67, 89],
    description: 'AWS Academy introduced me to resilient cloud architectures and identity management. I paired that with hands-on training in Linux administration.',
    evidence: ['aws-architecture', 'aws-foundations', 'linux'],
  },
} satisfies Record<string, Topic>;

export type TopicId = keyof typeof topics;
export const topicIds = Object.keys(topics) as TopicId[];

export const connections: [TopicId, TopicId][] = [
  ['cs', 'dsa'], ['cs', 'webdev'], ['cs', 'os'], ['cs', 'dbms'],
  ['dsa', 'cpp'], ['dsa', 'java'], ['webdev', 'git'], ['os', 'networks'],
  ['python', 'git'], ['java', 'git'], ['dbms', 'webdev'], ['networks', 'webdev'],
  ['python', 'ml'], ['dbms', 'ml'], ['networks', 'cloud'], ['git', 'cloud'],
];

export const skillTopics: Record<string, TopicId> = {
  'C++': 'cpp', Python: 'python', Java: 'java', TypeScript: 'webdev', JavaScript: 'webdev',
  PHP: 'webdev', SQL: 'dbms', React: 'webdev', 'Next.js': 'webdev', FastAPI: 'python',
  HTML: 'webdev', CSS: 'webdev', 'Tailwind CSS': 'webdev', Bootstrap: 'webdev',
  pandas: 'ml', 'scikit-learn': 'ml', XGBoost: 'ml', Streamlit: 'ml',
  Linux: 'cloud', AWS: 'cloud', Git: 'git', GitHub: 'git', Neovim: 'git',
  TomTom: 'networks', MongoDB: 'dbms', Vite: 'webdev', 'Groq AI': 'webdev', Tavily: 'webdev',
};

export const evidenceTitles: Record<string, string> = {
  ...Object.fromEntries([...projects, ...credentials].map(item => [item.id, item.title])),
  timeline: 'Education',
  projects: 'Selected projects',
  'coding-profiles': 'Coding profiles',
  source: 'Portfolio source',
};

export function relatedTopics(id: TopicId) {
  return connections.flatMap(([a, b]) => a === id ? [b] : b === id ? [a] : []);
}
