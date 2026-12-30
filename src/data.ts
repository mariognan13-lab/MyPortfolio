export const profile = {
  name: 'Mario Seelam',
  github: 'https://github.com/mariognan13-lab',
  repository: 'https://github.com/mariognan13-lab/MyPortfolio',
  linkedin: 'https://www.linkedin.com/in/mario-gnan-seelam-959412385/',
  email: 'mariognan13@gmail.com',
  phone: '+91 99637 85475',
};

export const codingProfiles = [
  ['LeetCode', 'https://leetcode.com/u/6P39JTz2xd/'],
  ['CodeChef', 'https://www.codechef.com/users/blaze_t800'],
  ['Codeforces', 'https://codeforces.com/profile/Mario_001'],
  ['HackerRank', 'https://www.hackerrank.com/mariognan13'],
];

export const sections = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['timeline', 'Education'],
  ['research', 'Certifications'],
  ['contact', 'Contact'],
];

export const projects = [
  {
    id: 'traffic',
    title: 'Traffic IQ',
    category: 'Full stack',
    repo: 'fsd_project',
    demo: 'https://trafficiq-web-2d39.onrender.com',
    stack: ['Next.js', 'React', 'FastAPI', 'MongoDB', 'TypeScript', 'TomTom'],
    summary: 'Plan a city trip, check traffic and incidents, and find tolls and nearby restaurants along your route.',
    details: [
      'I combined TomTom, HERE, Nominatim, OSRM and OpenStreetMap in one dashboard for routing and traffic analysis.',
      'MongoDB stores sessions and private routes and places. I used Argon2id for passwords and added CSRF protection and rate limits.',
    ],
  },
  {
    id: 'rice',
    title: 'Rice Yield Predictor',
    category: 'Machine learning',
    repo: 'Rice-yield-predictor',
    demo: 'https://rice-yield-predictor-lets-go.streamlit.app/',
    stack: ['Python', 'XGBoost', 'scikit-learn', 'Streamlit', 'pandas'],
    summary: 'Enter crop and weather data for one field or upload a CSV to forecast rice yields.',
    details: [
      'I compared nine regression models using five-fold cross-validation. I fit each preprocessing step on the training data alone to prevent data leakage.',
      'XGBoost achieved an R² of 0.9904 and a root mean squared error of 905 kg. The Streamlit app offers model comparisons and yield recommendations.',
    ],
  },
  {
    id: 'startup',
    title: 'StartupGen AI',
    category: 'Full stack AI',
    repo: 'StartUp-GENAI',
    demo: 'https://startup-genai.mariognan13.workers.dev',
    stack: ['React', 'Vite', 'FastAPI', 'MongoDB', 'Groq AI', 'Tavily'],
    summary: 'Research competitors, test a startup idea and generate a SWOT analysis and business plan.',
    details: [
      'I built a React workspace where founders can compare ideas, track milestones and get AI mentoring tailored to each project.',
      'The FastAPI backend uses JWT authentication and lets users save reports and export them as PDF, DOCX or PPTX files.',
    ],
  },
];

export const skills = [
  { title: 'Languages', items: ['C++', 'Python', 'Java', 'TypeScript', 'JavaScript', 'PHP', 'SQL'] },
  { title: 'Web development', items: ['React', 'Next.js', 'FastAPI', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Machine learning', items: ['pandas', 'scikit-learn', 'XGBoost', 'Streamlit'] },
  { title: 'Systems & tools', items: ['Linux', 'AWS', 'Git', 'GitHub', 'Neovim'] },
];

export const education = [
  {
    date: '2025 – 2028 (expected)',
    title: 'B.Tech in Computer Science',
    school: 'Prasad V. Potluri Siddhartha Institute of Technology',
    grade: '8.7 CGPA',
    detail: 'Coursework in algorithms, operating systems, databases and computer networks.',
  },
  {
    date: '2022 – 2025',
    title: 'Diploma in Computer Science',
    school: 'A.A.N.M & V.V.R.S.R Polytechnic, Gudlavalleru',
    grade: '93.14%',
    detail: 'Studied programming in C++, data structures and relational databases.',
  },
];

const badge = (id: string) => 'https://www.credly.com/badges/' + id + '/public_url';

export const credentials = [
  {
    id: 'aws-architecture', topic: 'Cloud & Linux', title: 'Cloud Architecting', issuer: 'AWS Academy',
    summary: 'Designing resilient AWS workloads with VPCs, access controls and multiple availability zones.',
    url: badge('766083af-e63e-4ac9-857b-73d8bbff9ae1'),
  },
  {
    id: 'aws-foundations', topic: 'Cloud & Linux', title: 'Cloud Foundations', issuer: 'AWS Academy',
    summary: 'Compute, storage, networking, pricing and the shared responsibility model.',
    url: badge('599fb937-d57d-41b1-b33b-639b95aa714a'),
  },
  {
    id: 'linux', topic: 'Cloud & Linux', title: 'Red Hat System Administration I', issuer: 'Red Hat Academy',
    summary: 'Managing users, permissions, software and services on Red Hat Enterprise Linux 8 (RH124).',
    url: badge('8a244b4c-67a8-43a0-9b23-e9224f71478e'),
  },
  {
    id: 'python-1', topic: 'Python', title: 'Python Essentials 1', issuer: 'Cisco Networking Academy',
    summary: 'Control flow, functions, data collections and error handling in Python.',
    url: badge('57ed4973-b3d8-4146-9f0a-0e64b34975a5'),
  },
  {
    id: 'python-2', topic: 'Python', title: 'Python Essentials 2', issuer: 'Cisco Networking Academy',
    summary: 'Object-oriented programming, modules, packages, exceptions and file handling.',
    url: badge('1d393276-fb8c-4104-a346-28076c8a46d2'),
  },
  {
    id: 'responsive', topic: 'Web development', title: 'Responsive Web Design', issuer: 'freeCodeCamp',
    summary: 'Building accessible layouts with semantic HTML, CSS Grid, Flexbox and media queries.',
    url: 'https://www.freecodecamp.org/certification/mario-01/responsive-web-design',
  },
];
