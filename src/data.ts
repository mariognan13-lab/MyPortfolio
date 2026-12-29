export const profile = {
  name: 'Mario Seelam',
  github: 'https://github.com/mariognan13-lab',
  repository: 'https://github.com/mariognan13-lab/mariognan13-lab.github.io',
  linkedin: 'https://www.linkedin.com/in/mario-gnan-seelam-959412385',
  email: 'mariognan13@gmail.com',
  phone: '+91 99637 85475',
};

export const codingProfiles = [
  ['LeetCode', 'https://leetcode.com/u/6P39JTz2xd/'],
  ['CodeChef', 'https://www.codechef.com/users/blaze_t800'],
  ['Codeforces', 'https://codeforces.com/profile/Mario_001'],
  ['HackerRank', 'https://www.hackerrank.com/profile/mariognan13'],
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
    stack: ['Next.js', 'FastAPI', 'Mapbox'],
    summary: 'Plan a route and see where traffic slows down, which toll plazas are ahead and where to stop for food.',
    details: [
      'The Next.js dashboard lets drivers compare road conditions and toggle traffic, toll and restaurant layers independently.',
      'A Python API combines routing and traffic data with places from OpenStreetMap. A Folium map keeps the dashboard usable without a Mapbox token.',
    ],
  },
  {
    id: 'rice',
    title: 'Rice Yield Predictor',
    category: 'Machine learning',
    repo: 'Rice-yield-predictor',
    demo: 'https://rice-yield-predictor-lets-go.streamlit.app/',
    stack: ['Python', 'XGBoost', 'Streamlit'],
    summary: 'Estimate a rice harvest in kilograms for one field or upload a CSV to compare several fields at once.',
    details: [
      'Our four-person lab team compared nine regression models using 2,338 unique field records from six agricultural blocks in Tamil Nadu.',
      'XGBoost achieved a test R² of 0.9904 and a mean absolute error of about 656 kg per field. The Streamlit app lets users compare models and enter crop, soil and weather data.',
    ],
  },
  {
    id: 'crime',
    title: 'CrimeAlert Pulse',
    category: 'Web development',
    repo: 'Capstone-project',
    stack: ['Next.js', 'TypeScript', 'MediaDevices'],
    summary: 'A crime reporting prototype that lets users capture photos and video in the browser and track incident status.',
    details: [
      'I built the original responsive reporting interface with JavaScript and Bootstrap. It uses the browser camera so users can attach evidence without switching apps.',
      'The current Next.js version groups reports by urgency and status, with a dashboard for reviewing recent activity. It uses local data and simulated updates for demonstrations.',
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
    grade: '8.5 CGPA',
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
    id: 'cloud-internship', topic: 'Cloud & Linux', title: 'Cloud Virtual Internship', issuer: 'EduSkills Foundation',
    summary: 'Guided exercises in virtualization, cloud service models and deployment.',
    url: 'https://certificate.eduskillsfoundation.org/verify/493dbf6d1219f2f15641/493dbf6d1219f2f15641',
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
  {
    id: 'machine-learning', topic: 'Machine learning', title: 'Machine Learning Foundation', issuer: 'Infosys Springboard',
    summary: 'Data preparation, supervised and unsupervised learning, and model evaluation.',
  },
  {
    id: 'python-foundation', topic: 'Python', title: 'Python Foundation', issuer: 'Infosys Springboard',
    summary: 'Breaking problems into functions, debugging programs and processing data.',
  },
];
