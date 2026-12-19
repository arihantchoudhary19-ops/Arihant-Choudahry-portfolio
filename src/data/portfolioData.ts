export interface HeroImpactItem {
  num: string;
  label: string;
  sub: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  id: 'Frontend' | 'Backend' | 'Database' | 'Tools & Languages';
  label: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  durationBadge: string;
  metrics: { value: string; label: string }[];
  companySummary: string;
  deliverable: string;
  tech: string[];
  bullets: string[];
}

export type ProjectCategory = 'All' | 'Internship' | 'Independent';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  context: string;
  demoStatus: string;
  demoReady: boolean;
  metricVal: string;
  metricLbl: string;
  description: string;
  highlights: string[];
  architecture: string;
  tech: string[];
  demoUrl?: string;
  githubUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  meta: string;
  icon: 'certificate' | 'code' | 'award' | 'sparkles';
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
  coursework: string[];
}

export const PROFILE = {
  name: 'Arihant Choudhary',
  initials: 'AC',
  location: 'Jaipur, Rajasthan · Open to Full-Stack Roles',
  shortLocation: 'Jaipur, Rajasthan',
  email: 'arihantchoudhary19@gmail.com',
  phone: '+91 9358196375',
  linkedin: 'https://www.linkedin.com/in/arihant-ch0udhary',
  github: 'https://github.com/arihantchoudhary19-ops',
  photoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrADhxL4NizJnoz1z77a102Bo8BjYl8PcEYn1g_PFvaZiQs7Lvan33au56haROKrmvpE6QVI8qVCiycHg66lgpHDFZVunxhU4kB7bvyrFGUnEFeUf3wNJ2NfKMiaxl9Q9sINKIKsUXvFT_oBeZxWrOQE8J4-CCkLt5WqhqWyZdErCI-gpW51j8NF5Ii7UnKYjANC3L9nZhLezLx73wbRFrsI3ZZyEaQa3Ox9lqM2PR7g9X2vNIcgu3EgajZX',
  roles: [
    'Full Stack Web Developer',
    'Frontend & Backend Developer',
    'REST API & PostgreSQL Builder',
    'B.Tech CSE Student (2027)',
  ],
  pitch:
    'B.Tech Computer Science student shipping full-stack web applications with React.js, Node.js, Express.js, and PostgreSQL — backed by two industry internships.',
  summary:
    'I am a B.Tech Computer Science and Engineering student (expected 2027) at Amity University Rajasthan, Jaipur, focused on Full Stack Web Development. Through hands-on internships at ESDAR Technologies and Avasa Foundation, I have built a full-stack Employee Management System and contributed to structured, user-friendly web applications. I enjoy connecting responsive frontends with reliable REST APIs and relational databases while continuously strengthening my software engineering fundamentals.',
  caption: 'B.Tech CSE (Expected 2027) · Amity University Rajasthan',
};

export const HERO_IMPACT: HeroImpactItem[] = [
  { num: '45 Days', label: 'ESDAR Technologies', sub: 'Full-Stack EMS Delivered' },
  { num: '1 Month', label: 'Avasa Foundation', sub: 'Certified Tech Internship' },
  { num: '3 Apps', label: 'Shipped Projects', sub: 'React, Node & PostgreSQL' },
  { num: '17+', label: 'Core Technologies', sub: 'Full-Stack & CS Languages' },
];

export const STATS: StatItem[] = [
  { value: 3, suffix: '', label: 'Projects Built' },
  { value: 2, suffix: '', label: 'Internships Completed' },
  { value: 17, suffix: '+', label: 'Technologies & Tools' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'Frontend',
    label: 'Frontend',
    items: [
      { name: 'React.js', level: 82 },
      { name: 'JavaScript', level: 85 },
      { name: 'HTML5', level: 92 },
      { name: 'CSS3', level: 88 },
      { name: 'Responsive Web Design', level: 88 },
    ],
  },
  {
    id: 'Backend',
    label: 'Backend',
    items: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 78 },
      { name: 'REST API Concepts', level: 82 },
    ],
  },
  {
    id: 'Database',
    label: 'Database',
    items: [
      { name: 'PostgreSQL', level: 80 },
      { name: 'SQL', level: 82 },
      { name: 'MongoDB', level: 72 },
    ],
  },
  {
    id: 'Tools & Languages',
    label: 'Tools & Languages',
    items: [
      { name: 'Git & GitHub', level: 84 },
      { name: 'Java', level: 76 },
      { name: 'Python', level: 78 },
      { name: 'C / C++', level: 75 },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'esdar',
    role: 'Full Stack Web Development Intern',
    company: 'ESDAR Technologies',
    period: '1 June 2026 – 15 July 2026',
    durationBadge: '45-day internship',
    metrics: [
      { value: '45-Day', label: 'Full-Stack Sprint' },
      { value: '3-Tier', label: 'React + Node + PostgreSQL' },
      { value: 'End-to-End', label: 'Employee Management Workflows' },
    ],
    companySummary:
      'Technology team focused on building full-stack internal web applications and operational workflows.',
    deliverable: 'Employee Management System (Full-Stack Web App)',
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
    bullets: [
      'Engineered features for an Employee Management System as a full-stack web application project.',
      'Implemented frontend user interfaces alongside backend server functionality and database operations.',
      'Coordinated application components across the stack to support end-to-end web-based workflows.',
      'Strengthened practical full-stack debugging and relational data handling skills in a team setting.',
    ],
  },
  {
    id: 'avasa',
    role: 'Technology Intern',
    company: 'Avasa Foundation',
    period: '8 July 2026 – 8 August 2026',
    durationBadge: '1-month internship',
    metrics: [
      { value: '1-Month', label: 'Certified Internship' },
      { value: 'Reg. 1108', label: 'Foundation Web Portal' },
      { value: 'Responsive', label: 'Multi-Page Frontend UI' },
    ],
    companySummary:
      'Non-profit foundation (Reg No. 1108 of 2024) focused on community initiatives and accessible digital outreach.',
    deliverable: 'Avasa Foundation Official Website',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    bullets: [
      'Developed and structured pages for the Avasa Foundation website with clear content hierarchy.',
      'Built responsive frontend layouts and improved page presentation for a user-friendly experience.',
      'Collaborated on organizing site structure and frontend implementation across key foundation pages.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ems',
    title: 'Employee Management System',
    category: 'Internship',
    context: 'ESDAR Technologies Internship',
    demoStatus: 'Live Demo Soon',
    demoReady: false,
    metricVal: '4-Layer Full-Stack Architecture',
    metricLbl: 'Built during 45-day ESDAR Technologies internship',
    description:
      'Full-stack web application focused on employee information and management workflows, integrating responsive UI views with backend APIs and relational storage.',
    highlights: [
      'End-to-end CRUD workflows for managing employee records and department assignments',
      'RESTful backend service built with Node.js and Express.js connected to PostgreSQL',
      'Responsive React.js interface designed for clarity across desktop and tablet screens',
    ],
    architecture: 'React.js UI → Express.js REST API → Node.js Controllers → PostgreSQL Database',
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/arihantchoudhary19-ops/Employee-Management-System',
  },
  {
    id: 'avasa-web',
    title: 'Avasa Foundation Website',
    category: 'Internship',
    context: 'Avasa Foundation Internship',
    demoStatus: 'Live Demo Soon',
    demoReady: false,
    metricVal: '1-Month Certified Delivery',
    metricLbl: 'Structured content & responsive UI for Avasa Foundation',
    description:
      'Foundation website emphasizing structured content presentation, clear navigation, and a responsive, user-friendly interface.',
    highlights: [
      'Multi-page site architecture organizing initiatives, outreach details, and foundation overview',
      'Mobile-first responsive layouts crafted with semantic HTML5 and modern CSS3',
      'Clear navigation hierarchy improving accessibility for community visitors',
    ],
    architecture: 'Semantic HTML5 · Responsive CSS3 Grid & Flexbox · Vanilla JavaScript Interactions',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    githubUrl: 'https://github.com/ManthaBhuvana/ngo-A',
  },
  {
    id: 'user-analytics',
    title: 'User Analytics Project',
    category: 'Independent',
    context: 'Independent Project',
    demoStatus: 'Live Demo Soon',
    demoReady: false,
    metricVal: 'Independent Analytics App',
    metricLbl: 'Focused on presenting & organizing user analytical data',
    description:
      'Independent project focused on presenting, organizing, and working with user-related analytical information in an accessible interface.',
    highlights: [
      'Structured dashboard layout presenting organized user records and summary metrics',
      'Clean visual hierarchy enabling quick scanning of analytical views',
      'Modular frontend codebase built for straightforward extension and data binding',
    ],
    architecture: 'Modular Web Frontend · Structured Data Layer · Accessible Reporting Views',
    tech: ['Web Development', 'Data Presentation', 'JavaScript'],
    githubUrl:
      'https://github.com/arihantchoudhary19-ops/Build-a-Simple-User-Analytics-Application',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'avasa-cert',
    title: 'Certificate of Internship — Technical Intern',
    issuer: 'Avasa Foundation',
    date: '8 July 2026 – 8 August 2026',
    meta: 'Avasa Foundation (8 July 2026 – 8 August 2026 · Reg No. 1108 of 2024). Recognized for completing the One-Month Technical Internship.',
    icon: 'certificate',
  },
  {
    id: 'esdar-cert',
    title: '45-Day Full Stack Web Development Internship',
    issuer: 'ESDAR Technologies',
    date: '1 June 2026 – 15 July 2026',
    meta: 'Completed at ESDAR Technologies (1 June 2026 – 15 July 2026) building an Employee Management System.',
    icon: 'code',
  },
  {
    id: 'decode-labs',
    title: 'Artificial Intelligence (AI) Internship Offer',
    issuer: 'Decode Labs',
    date: '10 August 2026 – 10 September 2026',
    meta: 'Decode Labs — Govt. Registered Enterprise (10 August 2026 – 10 September 2026 · Remote / Virtual).',
    icon: 'award',
  },
  {
    id: 'be10x',
    title: 'AI Tools & Claude Workshop — Certificate of Completion',
    issuer: 'be10X',
    date: '17 December 2026',
    meta: 'Issued by be10X (17 December 2026) — AI-assisted coding, debugging, data analysis, and presentations.',
    icon: 'sparkles',
  },
];

export const CORE_STRENGTHS: string[] = [
  'Problem-solving',
  'Adaptability',
  'Quick Learning',
  'Team Collaboration',
  'Continuous Learning',
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'Amity University Rajasthan, Jaipur',
    period: 'Expected 2027',
    details:
      'Focusing on Full Stack Web Development, Data Structures, Relational Databases, and Software Engineering.',
    coursework: [
      'Full Stack Web Development',
      'Data Structures & Algorithms',
      'Relational Database Systems',
      'Software Engineering',
    ],
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
