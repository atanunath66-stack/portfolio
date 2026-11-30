export type ProfileId = 'atanu' | 'recruiter' | 'developer' | 'explorer';

export interface ViewerProfile {
  id: ProfileId;
  name: string;
  subtitle: string;
  accentGradient: string;
  accentColor: string;
  avatarImage?: string;
  monogram?: string;
  matchScore: string;
  heroKicker: string;
  heroNote: string;
  continueLabel: string;
}

export type ProjectCategory = 'All' | 'Featured' | 'AI & Data' | 'Experiments';

export interface OriginalProject {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  featured: boolean;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  tagline: string;
  description: string;
  posterImage?: string;
  visualVariant?: 'zaikya' | 'awaaz' | 'drishti' | 'experiments';
  accentColor: string;
  techOrFocusLabel: 'Tech Stack' | 'Focus Areas';
  techStack: string[];
  skillIds: string[];
  highlights: string[];
  progress: number;
  githubUrl: string;
  liveDemoUrl?: string;
  repoStatusNote: string;
}

export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend & Database'
  | 'Tools'
  | 'Interests';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  summary: string;
  projectIds: string[];
}

export type ContributionStatus = 'Submitted' | 'In Progress' | 'Winner Recognition';

export interface OpenSourceContribution {
  id: string;
  number: string;
  project: string;
  issueRef: string;
  title: string;
  status: ContributionStatus;
  summary: string;
  details: string[];
  prOrIssueUrl: string;
  linkLabel: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  metric: string;
  metricLabel: string;
  title: string;
  context: string;
  summary: string;
  details: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlight: string;
}

export const ASSETS = {
  portrait: '/assets/aistudio/Cinematic_Burgundy_Blazer_Portrait_d604421d.png',
  zaikyaPoster: '/src/assets/images/original_payment_gateway_1796049550249.jpg',
  awaazPoster: '/src/assets/images/original_ai_studio_1796049552891.jpg',
  drishtiPoster: '/src/assets/images/original_multitenant_saas_1796049550323.jpg',
  experimentsPoster: '/src/assets/images/original_realtime_collab_1796049555411.jpg',
} as const;

export const CREATOR_INFO = {
  brandWordmark: 'ATANU',
  fullName: 'Atanu Nath',
  availability: 'AVAILABLE FOR INTERNSHIP OPPORTUNITIES',
  tagline: 'Building the Future, One Project at a Time.',
  identityLine: 'Computer Science Student · Software Developer · AI Product Builder',
  focusTracks: [
    'Software Engineering',
    'Artificial Intelligence',
    'Full-Stack Development',
    'Open Source',
  ],
  professionalTitle: 'Software Engineering Student | AI & Full-Stack Developer',
  heroHeadline: "Hi, I'm Atanu Nath. I don't just learn technology. I build with it.",
  heroDescription:
    "I'm a Computer Science student passionate about software engineering, artificial intelligence and building products that solve real-world problems. From AI-powered voice assistants to full-stack platforms, I enjoy turning ideas into working solutions.",
  location: 'Tumkur, Karnataka, India',
  educationShort: 'B.Tech CSE · 2026–2030',
  institution:
    'upGrad School of Technology, in partnership with Shri Siddhartha Institute of Technology',
  institutionShort:
    'upGrad School of Technology × Shri Siddhartha Institute of Technology',
  graduationYear: '2030',
  email: 'atanunath66@gmail.com',
  phone: '+91 7628928018',
  githubUrl: 'https://github.com/atanunath66-stack',
  githubHandle: 'atanunath66-stack',
  linkedinUrl: 'https://www.linkedin.com/in/atanu-nath-a37b24415/',
  xUrl: 'https://x.com/atanunath77dev',
  xHandle: '@atanunath77dev',
  devtoUrl: 'https://dev.to/atanu_nath_159e911bc82c3e',
  devtoHandle: 'atanu_nath_159e911bc82c3e',
  contactHeadline: "Have an idea? Let's build something remarkable.",
} as const;

export const PROFILES: ViewerProfile[] = [
  {
    id: 'atanu',
    name: 'Atanu',
    subtitle: 'Full Portfolio',
    accentGradient: 'from-[#E50914] via-[#88131a] to-[#140507]',
    accentColor: '#E50914',
    avatarImage: ASSETS.portrait,
    matchScore: '99% Match',
    heroKicker: 'AVAILABLE FOR INTERNSHIP OPPORTUNITIES',
    heroNote: 'Full experience — projects, open-source contributions, skills, and education.',
    continueLabel: 'Featured Originals for You',
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    subtitle: 'Internship & Resume',
    accentGradient: 'from-sky-500 via-blue-700 to-slate-900',
    accentColor: '#38bdf8',
    monogram: 'R',
    matchScore: 'Internship Ready',
    heroKicker: 'HIRING LENS · AVAILABLE FOR INTERNSHIPS',
    heroNote: 'Focused on real shipped products, verified open-source PRs, and instant resume download.',
    continueLabel: 'Top Originals for Recruiters',
  },
  {
    id: 'developer',
    name: 'Developer',
    subtitle: 'Code & Open Source',
    accentGradient: 'from-emerald-500 via-teal-700 to-zinc-900',
    accentColor: '#10b981',
    monogram: '</>',
    matchScore: 'Open Source Active',
    heroKicker: 'DEVELOPER LENS · CODE & ARCHITECTURE',
    heroNote: 'Explore React + Firebase builds, AI voice systems, and upstream Rocket.Chat & CircuitVerse issues.',
    continueLabel: 'Engineering Builds to Inspect',
  },
  {
    id: 'explorer',
    name: 'Explorer',
    subtitle: 'Experiments & Story',
    accentGradient: 'from-amber-500 via-orange-600 to-stone-900',
    accentColor: '#f59e0b',
    monogram: '★',
    matchScore: 'Builder Journey',
    heroKicker: 'EXPLORER LENS · JOURNEY & EXPERIMENTS',
    heroNote: 'Discover voice assistants for local shopkeepers, interactive games, and hand-gesture experiments.',
    continueLabel: 'Continue Watching — Builder Originals',
  },
];

export const ORIGINALS: OriginalProject[] = [
  {
    id: 'zaikya',
    index: '01',
    title: 'ZAikya',
    shortTitle: 'ZAikya',
    subtitle: 'Local Restaurant Discovery & Booking Platform',
    featured: true,
    category: 'Featured',
    status: 'Featured Original',
    tagline:
      'Connecting local restaurants, food stalls, and customers through digital discovery, menus, and booking workflows.',
    description:
      'A platform connecting local restaurants, food stalls and customers through digital discovery, menus and booking workflows. Built to give neighborhood eateries and street-food vendors a clean online storefront and straightforward customer reservation flow.',
    posterImage: ASSETS.zaikyaPoster,
    visualVariant: 'zaikya',
    accentColor: '#E50914',
    techOrFocusLabel: 'Tech Stack',
    techStack: ['React', 'Firebase', 'JavaScript'],
    skillIds: ['react', 'firebase', 'firestore', 'javascript', 'html', 'css', 'fullstack'],
    highlights: [
      'Digital discovery experience tailored for neighborhood restaurants and local food stalls.',
      'Interactive menu browsing paired with structured customer table and order booking workflows.',
      'Backed by Firebase for real-time menu updates, booking persistence, and fast web delivery.',
    ],
    progress: 88,
    githubUrl: 'https://github.com/atanunath66-stack',
    repoStatusNote: 'Explore source repositories on GitHub (@atanunath66-stack)',
  },
  {
    id: 'awaazsaathi',
    index: '02',
    title: 'AwaazSaathi',
    shortTitle: 'AwaazSaathi',
    subtitle: 'AI Voice Assistant for Small Businesses',
    featured: true,
    category: 'Featured',
    status: 'Featured Original',
    tagline:
      'A voice-first business assistant for Indian shopkeepers and street vendors with multilingual interaction including Kannada.',
    description:
      'A voice-first business assistant designed for Indian shopkeepers and street vendors, with multilingual interaction including Kannada. Built around accessibility so small business owners can log queries and manage daily workflows hands-free in their natural language.',
    posterImage: ASSETS.awaazPoster,
    visualVariant: 'awaaz',
    accentColor: '#F59E0B',
    techOrFocusLabel: 'Focus Areas',
    techStack: ['AI', 'Voice Interfaces', 'Accessibility', 'Firebase'],
    skillIds: ['ai', 'firebase', 'firestore', 'python', 'javascript', 'software-engineering'],
    highlights: [
      'Voice-first interaction model built specifically for Indian shopkeepers and street vendors.',
      'Multilingual conversation support including Kannada to lower digital literacy barriers.',
      'Firebase-backed data layer keeping business interactions lightweight and accessible.',
    ],
    progress: 82,
    githubUrl: 'https://github.com/atanunath66-stack',
    repoStatusNote: 'Explore AI voice assistant code & updates on GitHub',
  },
  {
    id: 'drishti-ai',
    index: '03',
    title: 'Drishti AI',
    shortTitle: 'Drishti AI',
    subtitle: 'Social Media Analytics Platform',
    featured: false,
    category: 'AI & Data',
    status: 'Analytics Original',
    tagline:
      'Exploring social media information aggregation, structured data processing, and AI-assisted insights.',
    description:
      'An analytics project exploring social media information aggregation, data processing and AI-assisted insights. Designed to transform noisy social streams into structured trends and readable summaries.',
    posterImage: ASSETS.drishtiPoster,
    visualVariant: 'drishti',
    accentColor: '#3B82F6',
    techOrFocusLabel: 'Focus Areas',
    techStack: ['Analytics', 'Web Development', 'AI'],
    skillIds: ['ai', 'python', 'javascript', 'react', 'mysql', 'fullstack'],
    highlights: [
      'Structured social media information aggregation and normalization pipeline.',
      'AI-assisted insight extraction highlighting emerging engagement patterns.',
      'Clean web interface turning raw data streams into clear analytical views.',
    ],
    progress: 70,
    githubUrl: 'https://github.com/atanunath66-stack',
    repoStatusNote: 'View Drishti AI progress and repositories on GitHub',
  },
  {
    id: 'interactive-experiments',
    index: '04',
    title: 'Interactive Development Projects',
    shortTitle: 'Games & Experiments',
    subtitle: 'Games & Hand-Gesture Interaction Lab',
    featured: false,
    category: 'Experiments',
    status: 'Lab Series · Repos Preparing',
    tagline:
      'Smaller coding experiments spanning browser game development and real-time hand-gesture interaction.',
    description:
      'A growing showcase of smaller interactive coding experiments—including browser game mechanics and webcam hand-gesture interaction prototypes—prepared for public repository release as each build matures.',
    posterImage: ASSETS.experimentsPoster,
    visualVariant: 'experiments',
    accentColor: '#10B981',
    techOrFocusLabel: 'Focus Areas',
    techStack: ['Game Development', 'Hand-Gesture Interaction', 'JavaScript', 'HTML & CSS'],
    skillIds: ['javascript', 'html', 'css', 'cpp', 'python', 'software-engineering'],
    highlights: [
      'Interactive game loops exploring responsive keyboard and canvas controls.',
      'Hand-gesture interaction prototypes bridging computer vision with web interfaces.',
      'Public repositories are being polished and documented for upcoming release.',
    ],
    progress: 56,
    githubUrl: 'https://github.com/atanunath66-stack',
    repoStatusNote: 'Public repositories coming soon on GitHub (@atanunath66-stack)',
  },
];

export const SKILLS: SkillItem[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary: 'Used for AI experimentation, data processing pipelines, and algorithmic problem solving.',
    projectIds: ['awaazsaathi', 'drishti-ai', 'interactive-experiments'],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Programming',
    summary: 'Core foundation for data structures, algorithms, and systems-level problem solving.',
    projectIds: ['interactive-experiments'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    summary: 'Primary language across full-stack web apps, interactive UI workflows, and open-source fixes.',
    projectIds: ['zaikya', 'awaazsaathi', 'drishti-ai', 'interactive-experiments'],
  },
  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    summary: 'Semantic markup, accessible forms, keyboard navigation, and clean document structure.',
    projectIds: ['zaikya', 'interactive-experiments'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    summary: 'Responsive layouts, grid & flexbox architecture, and smooth visual transitions.',
    projectIds: ['zaikya', 'interactive-experiments'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    summary: 'Component-driven UI engineering for ZAikya, analytics dashboards, and open-source UI fixes.',
    projectIds: ['zaikya', 'drishti-ai'],
  },
  // Backend & Database
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Backend & Database',
    summary: 'Authentication, hosting, and real-time backend workflows powering ZAikya and AwaazSaathi.',
    projectIds: ['zaikya', 'awaazsaathi'],
  },
  {
    id: 'firestore',
    name: 'Firestore',
    category: 'Backend & Database',
    summary: 'Document modeling for menus, restaurant bookings, and multilingual assistant records.',
    projectIds: ['zaikya', 'awaazsaathi'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Backend & Database',
    summary: 'Relational schema design, structured queries, and analytical data storage.',
    projectIds: ['drishti-ai'],
  },
  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    summary: 'Branching, rebasing, clean commit hygiene, and upstream open-source pull request workflows.',
    projectIds: ['zaikya', 'awaazsaathi', 'drishti-ai'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    summary: 'Issue triage, collaborative pull requests, code reviews, and Hacktoberfest contributions.',
    projectIds: ['zaikya', 'awaazsaathi', 'drishti-ai', 'interactive-experiments'],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    summary: 'Daily engineering environment with debugging, extensions, and integrated terminal workflows.',
    projectIds: ['zaikya', 'awaazsaathi', 'drishti-ai', 'interactive-experiments'],
  },
  // Interests
  {
    id: 'ai',
    name: 'AI',
    category: 'Interests',
    summary: 'Building practical AI products including multilingual voice assistants and insight platforms.',
    projectIds: ['awaazsaathi', 'drishti-ai'],
  },
  {
    id: 'fullstack',
    name: 'Full-Stack',
    category: 'Interests',
    summary: 'Connecting crisp user interfaces with reliable cloud databases and end-to-end user flows.',
    projectIds: ['zaikya', 'drishti-ai'],
  },
  {
    id: 'software-engineering',
    name: 'Software Engineering',
    category: 'Interests',
    summary: 'Maintainable code, accessibility discipline, debugging real issues, and shipping iteratively.',
    projectIds: ['awaazsaathi', 'interactive-experiments'],
  },
];

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    id: 'oss-rocketchat',
    number: '01',
    project: 'Rocket.Chat',
    issueRef: 'Issue #43588',
    title: 'Video Recorder Cleanup',
    status: 'Submitted',
    summary:
      'Worked on cleaning up video recorder lifecycle and media resources referenced in Rocket.Chat issue #43588.',
    details: [
      'Investigated media recorder cleanup behavior when stopping or discarding recorded video streams.',
      'Submitted contribution targeting clean resource teardown to prevent lingering recorder state.',
      'Status tracked transparently as Submitted (awaiting maintainer merge decision).',
    ],
    prOrIssueUrl: 'https://github.com/RocketChat/Rocket.Chat/issues/43588',
    linkLabel: 'View Issue #43588',
  },
  {
    id: 'oss-embeddedchat',
    number: '02',
    project: 'EmbeddedChat',
    issueRef: 'Issue #1453',
    title: 'Checkbox Accessibility Fix',
    status: 'Submitted',
    summary:
      'Worked on improving checkbox accessibility semantics and keyboard usability for EmbeddedChat issue #1453.',
    details: [
      'Audited checkbox markup and accessible label associations within the EmbeddedChat component tree.',
      'Proposed semantic improvements to make checkbox controls clearer for assistive technologies and keyboard users.',
      'Status tracked transparently as Submitted for maintainer review.',
    ],
    prOrIssueUrl: 'https://github.com/RocketChat/EmbeddedChat/issues/1453',
    linkLabel: 'View Issue #1453',
  },
  {
    id: 'oss-circuitverse',
    number: '03',
    project: 'CircuitVerse',
    issueRef: 'Issue #8323',
    title: 'Tauri Browser Compatibility',
    status: 'In Progress',
    summary:
      'Investigating and working on Tauri desktop vs. browser compatibility behavior in CircuitVerse issue #8323.',
    details: [
      'Reproduced compatibility differences between standard browser APIs and the Tauri runtime environment.',
      'Actively iterating on safe environment guards and compatibility fixes with upstream context.',
      'Status marked transparently as In Progress while testing edge cases.',
    ],
    prOrIssueUrl: 'https://github.com/CircuitVerse/CircuitVerse/issues/8323',
    linkLabel: 'View Issue #8323',
  },
  {
    id: 'oss-hacktoberfest',
    number: '04',
    project: 'Hacktoberfest 2026',
    issueRef: 'Recognition',
    title: 'Hacktoberfest 2026 Winner',
    status: 'Winner Recognition',
    summary:
      'Earned Hacktoberfest 2026 Winner recognition through active open-source engineering and collaborative issue solving.',
    details: [
      'Collaborated closely on open-source engineering workflows with Ashlesha Sinha, Soujit Mondal, and Vivek.',
      'Practiced real-world Git branching, upstream issue triage, and constructive code review communication.',
    ],
    prOrIssueUrl: 'https://github.com/atanunath66-stack',
    linkLabel: 'View GitHub Profile',
  },
];

export const OPEN_SOURCE_COLLABORATORS = [
  'Ashlesha Sinha',
  'Soujit Mondal',
  'Vivek',
] as const;

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-hacktoberfest',
    index: '01',
    metric: '2026',
    metricLabel: 'WINNER',
    title: 'Hacktoberfest 2026 Winner',
    context: 'Open-Source Engineering Recognition',
    summary:
      'Recognized as a Hacktoberfest 2026 Winner for consistent, real-world open-source contributions and collaboration.',
    details:
      'Contributed alongside teammates Ashlesha Sinha, Soujit Mondal, and Vivek across active community repositories, learning upstream review standards and collaborative Git workflows.',
  },
  {
    id: 'ach-class10',
    index: '02',
    metric: '94%',
    metricLabel: 'TBSE CLASS 10',
    title: '94% — TBSE Class 10 Academic Excellence',
    context: 'Tripura Board of Secondary Education',
    summary:
      'Achieved 94% in TBSE Class 10 board examinations, building a strong analytical foundation for Computer Science.',
    details:
      'Strong academic performance across mathematics and sciences followed by CBSE Class 12 completion before entering B.Tech Computer Science and Engineering.',
  },
  {
    id: 'ach-oss',
    index: '03',
    metric: '3+',
    metricLabel: 'UPSTREAM REPOS',
    title: 'Open-Source Contributor',
    context: 'Rocket.Chat · EmbeddedChat · CircuitVerse',
    summary:
      'Hands-on issue investigation and PR submissions across production open-source communities beyond classroom coursework.',
    details:
      'Worked on video recorder cleanup (#43588 in Rocket.Chat), checkbox accessibility (#1453 in EmbeddedChat), and Tauri browser compatibility (#8323 in CircuitVerse).',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'edu-btech',
    degree: 'B.Tech – Computer Science and Engineering',
    institution:
      'upGrad School of Technology × Shri Siddhartha Institute of Technology',
    period: '2026–2030',
    location: 'Tumkur, Karnataka',
    highlight: 'Pursuing B.Tech CSE · Focus on Software Engineering, AI & Full-Stack Systems',
  },
  {
    id: 'edu-12',
    degree: 'Class 12 (Senior Secondary)',
    institution: 'Central Board of Secondary Education (CBSE)',
    period: 'Completed',
    location: 'CBSE',
    highlight: 'Completed Senior Secondary foundation in Science & Mathematics',
  },
  {
    id: 'edu-10',
    degree: 'Class 10 (Secondary)',
    institution: 'Tripura Board of Secondary Education (TBSE)',
    period: '94% Score',
    location: 'TBSE',
    highlight: 'Graduated with 94% distinction',
  },
];

export const IDENTITY_HIGHLIGHTS = [
  { label: 'B.Tech CSE Cohort', value: '2026–2030' },
  { label: 'TBSE Class 10 Score', value: '94%' },
  { label: 'Hacktoberfest 2026', value: 'Winner' },
  { label: 'Internship Status', value: 'Available' },
] as const;
