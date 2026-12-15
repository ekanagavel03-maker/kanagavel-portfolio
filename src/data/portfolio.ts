export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'tools'
  | 'other';

export interface SkillItem {
  name: string;
  note?: string;
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectPlaceholder {
  id: string;
  name: string;
  tagline: string;
  description: string;
  architectureNotes: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string;
  isPlaceholder: true;
  accentFrom: string;
  accentTo: string;
  visualType: 'dashboard' | 'api' | 'commerce';
}

export type TimelineCategory =
  | 'Work Experience'
  | 'Internship'
  | 'Education'
  | 'Certification';

export interface TimelineItem {
  id: string;
  category: TimelineCategory;
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  isPlaceholder: true;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  iconName: 'layout' | 'server' | 'layers';
}

export const PORTFOLIO_CONFIG = {
  brandName: 'KANAGAVEL.',
  name: 'Kanagavel',
  role: 'Software Engineer',
  headline: 'Building Digital Experiences Through Code.',
  heroHeadingPrefix: "Hey, I'm Kanagavel.",
  heroHeadingAccent: 'I Build Things for the Web.',
  heroSubtext:
    'Software Engineer passionate about creating scalable applications, intuitive interfaces, and meaningful digital experiences.',
  shortIntro:
    "I'm Kanagavel, a passionate Software Engineer who enjoys building modern, scalable, user-friendly applications and turning ideas into impactful digital experiences.",
  location: 'Tamil Nadu, India',
  availability: 'Open to exciting opportunities and collaborations.',
  resumePath: `${import.meta.env.BASE_URL}Kanagavel_Resume.pdf`,
  resumeFileName: 'Kanagavel_Resume.pdf',
  contact: {
    emailDisplay: '[Add your email]',
    emailAddress: 'your.email@example.com',
    isEmailPlaceholder: true,
    githubDisplay: '[Add your GitHub URL]',
    githubUrl: 'https://github.com',
    isGithubPlaceholder: true,
    linkedinDisplay: '[Add your LinkedIn URL]',
    linkedinUrl: 'https://www.linkedin.com',
    isLinkedinPlaceholder: true,
  },
  about: {
    heading: 'A Little About Me',
    paragraphs: [
      "I'm a Software Engineer who loves solving problems through technology. I enjoy exploring new tools, developing creative solutions, and building applications that make a difference.",
      "I believe great software is not just about writing code; it's about creating experiences that are useful, intuitive, and reliable.",
    ],
    pillars: [
      {
        title: 'Professional Interests',
        description:
          'Modern web architecture, developer experience, responsive UI engineering, and reliable backend systems.',
      },
      {
        title: 'Problem-Solving Mindset',
        description:
          'Breaking down complex challenges into clean, maintainable components and pragmatic engineering trade-offs.',
      },
      {
        title: 'Continuous Learning',
        description:
          'Actively exploring emerging tools, design patterns, and performance best practices to stay sharp.',
      },
    ],
  },
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Editable Skills Configuration
 * Replace these placeholder items with your actual verified technologies in src/data/portfolio.ts.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    description: 'Core languages you write production or personal code in (configurable).',
    items: [
      { name: '[Language 1 — e.g., TypeScript]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Language 2 — e.g., JavaScript]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Language 3 — e.g., Python]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Language 4 — e.g., Java / C++]', note: 'Editable placeholder', isPlaceholder: true },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    description: 'UI frameworks, styling systems, and state/animation libraries.',
    items: [
      { name: '[UI Framework — e.g., React]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Styling — e.g., Tailwind CSS]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Markup & CSS — HTML5 / CSS3]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Motion — e.g., Framer Motion]', note: 'Editable placeholder', isPlaceholder: true },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    description: 'Server runtimes, web frameworks, and API architectures.',
    items: [
      { name: '[Runtime — e.g., Node.js]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Framework — e.g., Express / FastAPI]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[API Style — e.g., REST / GraphQL]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Auth — e.g., JWT / OAuth2]', note: 'Editable placeholder', isPlaceholder: true },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Relational, document, and caching storage technologies.',
    items: [
      { name: '[SQL DB — e.g., PostgreSQL]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[NoSQL DB — e.g., MongoDB]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Cache — e.g., Redis]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[ORM / Query — e.g., Prisma]', note: 'Editable placeholder', isPlaceholder: true },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Technologies',
    description: 'Version control, containers, build pipelines, and cloud tooling.',
    items: [
      { name: '[VCS — e.g., Git & GitHub]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Build — e.g., Vite]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Containers — e.g., Docker]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Testing — e.g., Vitest / Playwright]', note: 'Editable placeholder', isPlaceholder: true },
    ],
  },
  {
    id: 'other',
    label: 'Other Skills',
    description: 'Engineering practices, collaboration habits, and system fundamentals.',
    items: [
      { name: '[Skill — e.g., System Design Basics]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Skill — e.g., Responsive Accessibility]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Skill — e.g., Agile Collaboration]', note: 'Editable placeholder', isPlaceholder: true },
      { name: '[Skill — e.g., Performance Profiling]', note: 'Editable placeholder', isPlaceholder: true },
    ],
  },
];

/**
 * 3 Sample Project Placeholders
 * Replace these entries with Kanagavel's real projects, repositories, and live links.
 */
export const FEATURED_PROJECTS: ProjectPlaceholder[] = [
  {
    id: 'project-placeholder-1',
    name: '[Sample Project 01] — SaaS Analytics Workspace',
    tagline: 'Replace with your real project title & outcome',
    description:
      'Sample placeholder card demonstrating a modern web dashboard layout. Replace this copy with the problem you solved, architecture choices, and real project details.',
    architectureNotes: [
      'Sample placeholder note: Component-driven frontend with modular state management.',
      'Sample placeholder note: Replace with actual metrics, design decisions, or learnings.',
      'Sample placeholder note: Update GitHub and Live Demo URLs in src/data/portfolio.ts.',
    ],
    stack: ['[Tech 1]', '[Tech 2]', '[Tech 3]', '[Tech 4]'],
    githubUrl: 'https://github.com',
    liveUrl: '#projects',
    isPlaceholder: true,
    accentFrom: '#8B5CF6',
    accentTo: '#22D3EE',
    visualType: 'dashboard',
  },
  {
    id: 'project-placeholder-2',
    name: '[Sample Project 02] — Scalable API & Service Hub',
    tagline: 'Replace with your real backend or full-stack project',
    description:
      'Sample placeholder card designed for backend, API, or developer-tool projects. Swap in your real implementation overview, endpoints, and deployment stack.',
    architectureNotes: [
      'Sample placeholder note: Clean service boundaries and documented API contracts.',
      'Sample placeholder note: Replace with real database schema, auth flow, or caching notes.',
      'Sample placeholder note: Update GitHub and Live Demo URLs in src/data/portfolio.ts.',
    ],
    stack: ['[Tech 1]', '[Tech 2]', '[Tech 3]', '[Tech 4]'],
    githubUrl: 'https://github.com',
    liveUrl: '#projects',
    isPlaceholder: true,
    accentFrom: '#22D3EE',
    accentTo: '#6366F1',
    visualType: 'api',
  },
  {
    id: 'project-placeholder-3',
    name: '[Sample Project 03] — Interactive Web Experience',
    tagline: 'Replace with your real frontend or product build',
    description:
      'Sample placeholder card showcasing an interactive, user-friendly web application. Replace this text with your actual project goals, UI craft, and live link.',
    architectureNotes: [
      'Sample placeholder note: Responsive interface built for speed and accessibility.',
      'Sample placeholder note: Replace with real user flows, testing, or performance highlights.',
      'Sample placeholder note: Update GitHub and Live Demo URLs in src/data/portfolio.ts.',
    ],
    stack: ['[Tech 1]', '[Tech 2]', '[Tech 3]', '[Tech 4]'],
    githubUrl: 'https://github.com',
    liveUrl: '#projects',
    isPlaceholder: true,
    accentFrom: '#A855F7',
    accentTo: '#EC4899',
    visualType: 'commerce',
  },
];

/**
 * Editable Experience, Internship, Education & Certification Placeholders
 * Do not leave unverified placeholders in production—edit src/data/portfolio.ts with real history.
 */
export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'exp-work-placeholder',
    category: 'Work Experience',
    title: '[Software Engineer / Role Title Placeholder]',
    organization: '[Company / Organization Name]',
    period: '[Month Year — Month Year]',
    location: '[City, Country / Remote]',
    description:
      'Editable placeholder for full-time or freelance engineering experience. Replace with your verified role, team context, and key technical contributions.',
    highlights: [
      '[Add measurable responsibility or feature delivered]',
      '[Add engineering collaboration, code quality, or architecture contribution]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'exp-intern-placeholder',
    category: 'Internship',
    title: '[Software Engineering Intern Placeholder]',
    organization: '[Company / Organization Name]',
    period: '[Month Year — Month Year]',
    location: '[City, Country / Remote]',
    description:
      'Editable placeholder for internship experience. Replace with the projects, tools, and engineering practices you worked on during your internship.',
    highlights: [
      '[Add specific module, API, or UI built during internship]',
      '[Add skills or mentorship takeaways gained]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'edu-placeholder',
    category: 'Education',
    title: '[Degree / Academic Program Placeholder]',
    organization: '[University / College Name]',
    period: '[Start Year — Graduation Year]',
    location: '[Tamil Nadu, India / Location]',
    description:
      'Editable placeholder for your academic background. Add your degree, field of study, relevant coursework, or academic initiatives.',
    highlights: [
      '[Relevant Coursework: Data Structures, Algorithms, DBMS, Operating Systems]',
      '[Optional: Honors, Clubs, or Capstone Project]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder',
    category: 'Certification',
    title: '[Certification / Credential Placeholder]',
    organization: '[Issuing Platform or Organization]',
    period: '[Issued Month Year]',
    location: '[Credential ID / Verification Link]',
    description:
      'Editable placeholder for verified technical certifications or completed specializations. Remove or duplicate entries as needed.',
    highlights: [
      '[Replace with verified certification title and issuing body]',
    ],
    isPlaceholder: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, beautiful, user-friendly interfaces.',
    capabilities: [
      'Component-driven UI architecture',
      'Accessible, mobile-first layouts',
      'Smooth micro-interactions & motion',
    ],
    iconName: 'layout',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Developing scalable application logic and APIs.',
    capabilities: [
      'Clean RESTful & modular API design',
      'Authentication & validation flows',
      'Structured data modeling & reliability',
    ],
    iconName: 'server',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    description: 'Creating complete end-to-end web applications.',
    capabilities: [
      'Seamless client-to-server integration',
      'Performance-conscious deployment',
      'Maintainable TypeScript-first codebases',
    ],
    iconName: 'layers',
  },
];
