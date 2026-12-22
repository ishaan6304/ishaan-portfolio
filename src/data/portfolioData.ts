export type ProjectCategory = 'All' | 'Full Stack & .NET' | 'AI & Data' | 'Frontend & Tools';

export interface GitHubProject {
  id: string;
  repoName?: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  spanTwo?: boolean;
  year: string;
  primaryLanguage: string;
  stars?: number;
  forks?: number;
  image?: string;
  imageCaption?: string;
  shortIntro: string;
  readmeSummary: string;
  sourceLabel: string;
  highlights: string[];
  architectureNote?: string;
  limitations?: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  cloneCommand?: string;
  matchTags: string[];
}

export interface EnterpriseCaseStudy {
  id: string;
  index: string;
  title: string;
  status: string;
  domain: string;
  summary: string;
  bullets: string[];
  techStack: string[];
  privacyNote: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  skills: string[];
}

export interface TimelineEntry {
  year: string;
  title: string;
  org: string;
  description: string;
}

export const PROFILE = {
  name: 'Mohammed Ishaan',
  monogram: 'MI',
  role: '.NET & Full Stack Developer',
  location: 'Udupi, Karnataka',
  availability: 'Open to .NET / Full Stack Roles',
  email: 'ishaanmohammed2004@gmail.com',
  phone: '+91 7483736827',
  phoneHref: 'tel:+917483736827',
  githubUrl: 'https://github.com/mhdishaan04',
  githubHandle: 'mhdishaan04',
  linkedinUrl: 'https://linkedin.com/in/mohammed-ishaan',
  linkedinHandle: 'in/mohammed-ishaan',
  resumeUrl: '/Mohammed_Ishaan_Resume.pdf',
  summary:
    'Computer Science graduate and .NET Developer with hands-on experience building Web APIs and MVC features for enterprise applications using C#, ASP.NET Core, EF Core, and SQL Server. Skilled in SQL query optimization and authorization.',
  heroSubline:
    'Building reliable enterprise .NET APIs, eliminating database bottlenecks, and shipping full-stack software across the web.',
  quickFacts: [
    { key: 'Current Role', value: '.NET Developer Intern' },
    { key: 'Organization', value: 'PaceWisdom Solutions' },
    { key: 'Education', value: 'B.E. CSE · 2022–2026 (7.53 CGPA)' },
    { key: 'Base', value: 'Udupi / Mangaluru, India' },
    { key: 'Public Repos', value: '20 on GitHub (@mhdishaan04)' },
  ],
};

export const TIMELINE: TimelineEntry[] = [
  {
    year: '2026',
    title: '.NET Developer Intern',
    org: 'PaceWisdom Solutions · Mangaluru (Onsite) · Jan 2026 – Present',
    description:
      'Building and enhancing REST APIs and modules across 3 enterprise .NET applications using C#, ASP.NET Core, EF Core, SQL Server, and Kendo UI. Driving SQL performance tuning, Dependency Injection patterns, IIS deployments, and senior code reviews via Git/GitHub.',
  },
  {
    year: '2025',
    title: 'Full-Stack, Data & AI Prototyping',
    org: 'Independent Builds & Open Source · GitHub',
    description:
      'Built an NLP-driven retail intelligence dashboard analyzing 30,000+ guest reviews, a Supabase-backed secure code marketplace concept with Gemini modification flows, a TypeScript sports community platform, and a Next.js + Go e-commerce prototype.',
  },
  {
    year: '2022–26',
    title: 'B.E. in Computer Science & Engineering',
    org: 'St. Joseph Engineering College · Mangaluru · CGPA 7.53',
    description:
      'Focused on object-oriented design, database systems, web engineering, and applied machine learning. Completed Higher Secondary (Pre-University) at Vidyoda Pre-University College with 80%.',
  },
];

export const CREDENTIALS = [
  {
    kind: 'Certification',
    title: 'AWS Academy Graduate',
    detail: 'AWS Academy Cloud Foundations — core cloud architecture, security, and deployment fundamentals.',
  },
  {
    kind: 'Certification',
    title: 'Certified Data Analyst (Bootcamp)',
    detail: 'Hands-on training in data cleaning, visualization, and SQL logic for structured analytics workflows.',
  },
];

export const IMPACT_METRICS = [
  {
    value: 50,
    suffix: '%+',
    label: 'Faster Load Times',
    context: 'Cut page load latency on the heaviest enterprise master-data screens.',
  },
  {
    value: 10,
    suffix: '+',
    label: 'Modules Optimized',
    context: 'Resolved N+1 Entity Framework queries using raw SQL and AsNoTracking.',
  },
  {
    value: 3,
    suffix: '',
    label: 'Enterprise .NET Apps',
    context: 'Active backend & MVC engineering across clinical and corporate platforms.',
  },
  {
    value: 30,
    suffix: 'K+',
    label: 'Reviews Analyzed',
    context: 'Unstructured guest reviews processed in Target Merchant Intelligence Portal.',
  },
];

export const OPTIMIZATION_STORY = {
  before: {
    modeLabel: 'Before Tuning',
    heading: 'Repeated Round-Trips & Per-Action Checks',
    loadBarPct: 100,
    loadLabel: 'Baseline Heavy Page Load',
    loadNote: 'High Latency (2×+)',
    queryBarPct: 92,
    queryLabel: 'Database Query Fan-Out',
    queryNote: 'N+1 Across 10+ Modules',
    authBarPct: 86,
    authLabel: 'Authorization DB Verification',
    authNote: 'Repeated Per Admin Call',
    bullets: [
      'Entity tracking enabled on read-heavy master data views, increasing memory overhead.',
      'N+1 LINQ query chains across 10+ modules multiplying SQL round-trips per screen.',
      'Separate Excel export methods duplicated across individual application modules.',
      'Every admin operation re-verified user state directly against the database.',
      'Duplicate open user-registration endpoints creating unintended database exposure.',
    ],
  },
  after: {
    modeLabel: 'After Tuning',
    heading: 'Lean SQL, Cached Auth & Unified Exports',
    loadBarPct: 44,
    loadLabel: 'Optimized Heavy Page Load',
    loadNote: '50%+ Faster',
    queryBarPct: 30,
    queryLabel: 'Database Query Fan-Out',
    queryNote: 'Raw SQL + AsNoTracking',
    authBarPct: 24,
    authLabel: 'Authorization DB Verification',
    authNote: 'Verify & Cache Once',
    bullets: [
      'Switched read paths to AsNoTracking and targeted raw SQL to cut heavy load times by 50%+.',
      'Consolidated module-specific export logic into a single global Excel export API endpoint.',
      'Reworked authorization to verify and cache user data once per context, eliminating redundant checks.',
      'Identified and surfaced duplicate open user-registration endpoints affecting the database.',
      'Shipped fixes through structured Git/GitHub code reviews and IIS deployment workflows.',
    ],
  },
};

export const ENTERPRISE_CASE_STUDIES: EnterpriseCaseStudy[] = [
  {
    id: 'enterprise-mdm',
    index: '01',
    title: 'Enterprise Master Data Management Platform',
    status: 'Production · PaceWisdom',
    domain: 'Corporate Master Data',
    summary:
      'Enterprise web application for managing master data across multiple interconnected modules for a corporate client, built with ASP.NET Core MVC, Web API, EF Core, SQL Server, and Kendo UI.',
    bullets: [
      'Cut load times by 50%+ on the heaviest pages by fixing N+1 queries across 10+ modules using raw SQL and AsNoTracking.',
      'Built a global Excel export API endpoint replacing fragmented, module-specific export methods.',
      'Reworked authorization to verify and cache user data once, removing repeated checks before every admin operation.',
      'Identified duplicate open user-registration endpoints affecting the database and resolved critical UI bugs.',
    ],
    techStack: ['ASP.NET Core MVC', 'Web API', 'C#', 'EF Core', 'SQL Server', 'Kendo UI'],
    privacyNote: 'Proprietary client codebase — architecture and engineering outcomes shared without exposing source code.',
  },
  {
    id: 'clinical-data',
    index: '02',
    title: 'Clinical Data Standardization & Analytics Platform',
    status: 'Current · PaceWisdom',
    domain: 'Clinical Trials & Pharmacovigilance',
    summary:
      'Enterprise .NET Web API backend supporting clinical trial data processing, pharmacovigilance, and healthcare analytics—including CDISC (SDTM/ADaM) mapping, safety case management, and Power BI reporting.',
    bullets: [
      'Built an API to bulk-import mapping specifications from Excel workbooks, replacing slow manual term-by-term mapping.',
      'Designed modular API changes and workflows that preserve existing behavior across adjacent platform modules.',
      'Applied Dependency Injection, structured exception handling, and logging across service layers.',
    ],
    techStack: ['ASP.NET Core', 'Web API', 'C#', 'EF Core', 'SQL Server', 'CDISC SDTM/ADaM', 'Power BI'],
    privacyNote: 'Active enterprise healthcare platform — details reflect public resume summary only.',
  },
  {
    id: 'ai-clinical-docs',
    index: '03',
    title: 'AI-Assisted Clinical Document Platform',
    status: 'Current · PaceWisdom',
    domain: 'Medical & Scientific Authoring',
    summary:
      'Enterprise platform enabling AI-assisted creation of medical and scientific documents as part of a broader clinical trial software suite.',
    bullets: [
      'Built and redesigned API logic requiring users to provide an auditable reason for change whenever data is updated or deleted.',
      'Aligned audit-trail validation with clean REST API contracts and senior code-review standards.',
    ],
    techStack: ['ASP.NET Core', 'Web API', 'C#', 'EF Core', 'SQL Server', 'Audit Workflows'],
    privacyNote: 'Active enterprise platform — proprietary implementation remains private.',
  },
];

export const FEATURED_PROJECTS: GitHubProject[] = [
  {
    id: 'lms',
    repoName: 'LMS',
    title: 'Learning Management System',
    category: 'Full Stack & .NET',
    featured: true,
    spanTwo: true,
    year: '2026',
    primaryLanguage: 'C# · ASP.NET Core',
    stars: 1,
    forks: 1,
    image: '/images/lms.jpg',
    imageCaption: 'ASP.NET Core · EF Core · SQL Server',
    shortIntro:
      'Multi-tier learning management platform for courses, enrollments, categories, Q&A, and instructor dashboards with Identity-based role access and CSRF protection.',
    readmeSummary:
      'No README.md is published in the repository yet, so this overview is synthesized directly from inspecting the repository structure and Program.cs / LMS.csproj.',
    sourceLabel: 'Analyzed from repo source (Program.cs & LMS.csproj)',
    highlights: [
      'Built on .NET 10 (ASP.NET Core MVC + Razor Pages) with Entity Framework Core and SQL Server.',
      'Clean service-layer separation via scoped DI: Auth, User, Course, Enrollment, Dashboard, Category, Q&A, and Email services.',
      'Uses ASP.NET Core Identity with custom ApplicationUser / IdentityRole models and cookie auth handlers.',
      'Enforces global CSRF protection via AutoValidateAntiforgeryTokenAttribute and X-CSRF-TOKEN header validation.',
      'Includes dedicated Controllers, Data/Seed, Middleware, Migrations, Models, and wwwroot JS/CSS modules.',
    ],
    architectureNote:
      'Controllers/ + Pages/ -> Scoped Services/ (Interfaces & Implementations) -> ApplicationDbContext (EF Core + SQL Server).',
    techStack: ['C#', 'ASP.NET Core 10', 'MVC', 'EF Core', 'SQL Server', 'Identity', 'JavaScript'],
    githubUrl: 'https://github.com/mhdishaan04/LMS',
    cloneCommand: 'git clone https://github.com/mhdishaan04/LMS.git',
    matchTags: ['C#', 'ASP.NET Core MVC', 'Web API', 'EF Core', 'SQL Server', 'LINQ', 'OOP', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'target-merchant-portal',
    repoName: 'target-merchant-portal',
    title: 'Target Merchant Intelligence Portal',
    category: 'AI & Data',
    featured: true,
    year: '2025',
    primaryLanguage: 'Python · Streamlit',
    stars: 0,
    forks: 0,
    image: '/images/merchant.jpg',
    imageCaption: 'NLP Sentiment · Dual-Stream Audit',
    shortIntro:
      'Retail analytics dashboard that transforms 30,000+ unstructured guest reviews into inventory decisions using TextBlob NLP and a dual-stream risk auditing engine.',
    readmeSummary:
      'Merchants often drown in spreadsheets without knowing whether poor sales stem from quality or visibility. This README-documented app separates performance monitoring from mandatory risk auditing.',
    sourceLabel: 'Synthesized from GitHub README.md',
    highlights: [
      'Dual-stream architecture: Stream A (Dashboard) respects all filters, while Stream B (Audit) ignores positive sentiment filters so critical defects are never hidden.',
      'Action Engine recommends moves from Sentiment vs. Sales Velocity: Stop Sale & Recall (< 0.1 sentiment, high volume), Review Supplier (< 0.35), Liquidate, or Run Promotion for hidden gems.',
      'Dynamic "Target Recommended" badge computes the 75th percentile of sales volume in real time (Top 25% sales + 4.0+ stars).',
      'Visualizes monthly sales momentum for Top 5 bestsellers and supports one-click CSV Executive Reporting sorted by department and volume.',
    ],
    architectureNote:
      'Reviews CSV/XLSX -> Pandas preprocessing -> TextBlob polarity (>0.2 pos, 0–0.2 neu, <0 neg) -> Streamlit + Plotly dual-stream UI.',
    techStack: ['Python', 'Streamlit', 'Pandas', 'TextBlob NLP', 'Plotly Express'],
    githubUrl: 'https://github.com/mhdishaan04/target-merchant-portal',
    cloneCommand: 'git clone https://github.com/mhdishaan04/target-merchant-portal.git',
    matchTags: ['Python', 'Pandas', 'AI Agents', 'Query Optimization', 'Excel', 'NumPy'],
  },
  {
    id: 'codevault-website',
    repoName: 'codevault-website',
    title: 'CodeVault Marketplace',
    category: 'AI & Data',
    featured: true,
    year: '2025',
    primaryLanguage: 'JavaScript · React',
    stars: 1,
    forks: 1,
    image: '/images/codevault.jpg',
    imageCaption: 'Supabase · Gemini Modification Concept',
    shortIntro:
      'Anti-piracy code marketplace concept where buyers purchase compiled/API-gated utilities and request natural-language edits via a planned Gemini + Supabase Edge backend.',
    readmeSummary:
      'Documented thoroughly in README.md with a live deployment at codevw.netlify.app. Designed to protect seller source code while still giving buyers flexible customization.',
    sourceLabel: 'Synthesized from GitHub README.md',
    highlights: [
      'Role-aware authentication and marketplace catalog built with React and Supabase (PostgreSQL, Auth, Storage).',
      'Anti-piracy access model stores raw source privately in Supabase Storage, issuing expiring signed URLs or API-gated functionality instead of plain source.',
      'Planned Gemini AI modification pipeline lets buyers describe changes in natural language via Supabase Edge Functions without viewing underlying code.',
    ],
    limitations: [
      'Anti-piracy restrictions trade away direct buyer debugging and introduce platform dependency.',
      'Gemini edge-function modification pipeline is documented as planned architecture in the README.',
    ],
    techStack: ['React', 'JavaScript', 'Supabase', 'PostgreSQL', 'Gemini API', 'CSS'],
    githubUrl: 'https://github.com/mhdishaan04/codevault-website',
    liveUrl: 'https://codevw.netlify.app',
    cloneCommand: 'git clone https://github.com/mhdishaan04/codevault-website.git',
    matchTags: ['React', 'JavaScript', 'PostgreSQL', 'AI Agents', 'Prompt Engineering', 'Netlify', 'CSS'],
  },
  {
    id: 'apnaturf-app',
    repoName: 'ApnaTurf-app',
    title: 'ApnaTurf Sports Community',
    category: 'Frontend & Tools',
    featured: true,
    year: '2025',
    primaryLanguage: 'TypeScript · React',
    stars: 0,
    forks: 0,
    image: '/images/apnaturf.jpg',
    imageCaption: 'React · TypeScript · Framer Motion',
    shortIntro:
      'Interactive sports turf and community web application built with React, TypeScript, Vite, Framer Motion, and Supabase, deployed live on Netlify.',
    readmeSummary:
      'The README links to the live Netlify deployment (apnaturf.netlify.app); technical stack details were extracted from package.json and repository structure.',
    sourceLabel: 'README link + package.json analysis',
    highlights: [
      'Built with React 18, TypeScript, Vite, and React Router v6 for multi-view navigation.',
      'Integrates @supabase/supabase-js for backend data and authentication hooks.',
      'Uses Framer Motion for page transitions and Lucide icons for clean interface controls.',
      'Configured for automated SPA hosting with netlify.toml.',
    ],
    techStack: ['TypeScript', 'React', 'Vite', 'Supabase', 'Framer Motion', 'Netlify'],
    githubUrl: 'https://github.com/mhdishaan04/ApnaTurf-app',
    liveUrl: 'https://apnaturf.netlify.app',
    cloneCommand: 'git clone https://github.com/mhdishaan04/ApnaTurf-app.git',
    matchTags: ['React', 'JavaScript', 'Netlify', 'UI/UX', 'CSS', 'HTML'],
  },
  {
    id: 'ecom-app',
    repoName: 'ecom-app',
    title: 'Next.js & Go eCommerce Store',
    category: 'Full Stack & .NET',
    featured: true,
    year: '2025',
    primaryLanguage: 'TypeScript · Go',
    stars: 0,
    forks: 0,
    image: '/images/ecom.jpg',
    imageCaption: 'Next.js 15 · Go · SQLite',
    shortIntro:
      'Full-stack e-commerce prototype pairing a Next.js 15 React 19 storefront with a lightweight Go HTTP backend and SQLite product storage.',
    readmeSummary:
      'No README.md is present; details were verified from the repo description, frontend/package.json, and backend/go.mod + main.go.',
    sourceLabel: 'Analyzed from repo description & source files',
    highlights: [
      'Split monorepo with dedicated frontend/ (Next.js 15.3, React 19, TypeScript) and backend/ (Go 1.24).',
      'Go backend uses standard net/http with SQLite (go-sqlite3) for simple, self-contained catalog persistence.',
      'Implements structured product listings and shopping cart state across frontend and API.',
    ],
    techStack: ['Next.js', 'React 19', 'TypeScript', 'Go', 'SQLite'],
    githubUrl: 'https://github.com/mhdishaan04/ecom-app',
    cloneCommand: 'git clone https://github.com/mhdishaan04/ecom-app.git',
    matchTags: ['React', 'REST APIs', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'weather-app',
    repoName: 'weather-app',
    title: 'Live Weather & AQI Dashboard',
    category: 'Frontend & Tools',
    featured: true,
    year: '2026',
    primaryLanguage: 'JavaScript',
    stars: 0,
    forks: 0,
    shortIntro:
      'Lightweight browser app displaying current city weather, a 5-day forecast, and air quality index readings with a live GitHub Pages deployment.',
    readmeSummary:
      'README links directly to the live GitHub Pages site. Interface features verified from index.html and script.js structure.',
    sourceLabel: 'README link + index.html analysis',
    highlights: [
      'City search input querying live weather conditions, 5-day forecasts, and Air Quality Index (AQI).',
      'Zero-dependency vanilla HTML, CSS, and JavaScript hosted directly on GitHub Pages.',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'REST APIs', 'GitHub Pages'],
    githubUrl: 'https://github.com/mhdishaan04/weather-app',
    liveUrl: 'https://mhdishaan04.github.io/weather-app/',
    cloneCommand: 'git clone https://github.com/mhdishaan04/weather-app.git',
    matchTags: ['JavaScript', 'HTML', 'CSS', 'REST APIs', 'API Testing'],
  },
];

export const RESUME_PERSONAL_PROJECTS: GitHubProject[] = [
  {
    id: 'tool-lending',
    title: 'Community Tool Lending Platform',
    category: 'Full Stack & .NET',
    featured: false,
    year: 'Resume',
    primaryLanguage: 'C# · ASP.NET Core MVC',
    shortIntro:
      'Community lending platform with REST APIs and business logic managing tool requests, approvals, borrowing lifecycles, and returns.',
    readmeSummary: 'Listed under Personal Projects on Mohammed Ishaan’s resume (repository not currently public on GitHub).',
    sourceLabel: 'From attached resume',
    highlights: [
      'Full request-approval-borrow-return workflow backed by SQL Server and Entity Framework Core.',
      'Uses jQuery and AJAX for responsive state updates across MVC views.',
    ],
    techStack: ['ASP.NET Core MVC', 'Web API', 'C#', 'EF Core', 'SQL Server', 'jQuery', 'AJAX'],
    matchTags: ['C#', 'ASP.NET Core MVC', 'Web API', 'EF Core', 'SQL Server', 'jQuery', 'AJAX'],
  },
  {
    id: 'driver-assistance',
    title: 'AI-Powered Driver Assistance System',
    category: 'AI & Data',
    featured: false,
    year: 'Resume',
    primaryLanguage: 'Python · OpenCV',
    shortIntro:
      'Computer vision prototype that detects vehicles from rear-view video streams to identify driver blind spots in real time.',
    readmeSummary: 'Listed under Personal Projects on Mohammed Ishaan’s resume (repository not currently public on GitHub).',
    sourceLabel: 'From attached resume',
    highlights: [
      'Processes rear-view video frames in Python with OpenCV and machine learning models.',
      'Real-time bounding detection focused on driver blind-spot awareness.',
    ],
    techStack: ['Python', 'OpenCV', 'Machine Learning'],
    matchTags: ['Python', 'AI Agents'],
  },
];

export const ARCHIVE_REPOS: GitHubProject[] = [
  {
    id: 'calchub-pro',
    repoName: 'CalcHub-Pro',
    title: 'CalcHub Pro',
    category: 'Frontend & Tools',
    featured: false,
    year: '2025',
    primaryLanguage: 'HTML · CSS · JS',
    shortIntro: 'Responsive hub linking multiple everyday utility calculators in a clean multi-card directory.',
    readmeSummary: 'Verified from index.html and calculators/ directory.',
    sourceLabel: 'Repo structure',
    highlights: ['Multi-calculator launcher with responsive CSS grid cards and dedicated calculators/ pages.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/mhdishaan04/CalcHub-Pro',
    matchTags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'myrecipes',
    repoName: 'myrecipes',
    title: 'ChefDishes Recipe Store',
    category: 'Frontend & Tools',
    featured: false,
    year: '2026',
    primaryLanguage: 'HTML · CSS',
    stars: 1,
    shortIntro: 'Multi-page recipe display website featuring dish browsing, search interface, and about/contact views.',
    readmeSummary: 'Description: "A Simple Recipe Display website." Structure verified from index.html and pages/.',
    sourceLabel: 'Repo description & index.html',
    highlights: ['Clean multi-page navigation with recipe cards and search input.'],
    techStack: ['HTML', 'CSS'],
    githubUrl: 'https://github.com/mhdishaan04/myrecipes',
    matchTags: ['HTML', 'CSS', 'UI/UX'],
  },
  {
    id: 'kanban-tdl',
    repoName: 'kanban-tdl',
    title: 'Kanban To-Do Board',
    category: 'Frontend & Tools',
    featured: false,
    year: '2026',
    primaryLanguage: 'HTML · CSS',
    shortIntro: 'Three-column task tracker organizing work across To Do, In Progress, and Done lanes.',
    readmeSummary: 'Verified from index.html structure.',
    sourceLabel: 'Repo structure',
    highlights: ['Instant task creation across status columns in pure HTML and CSS.'],
    techStack: ['HTML', 'CSS'],
    githubUrl: 'https://github.com/mhdishaan04/kanban-tdl',
    matchTags: ['HTML', 'CSS'],
  },
  {
    id: 'js-25-challenges',
    repoName: 'js-25-challenges',
    title: '25 JavaScript Challenges',
    category: 'Frontend & Tools',
    featured: false,
    year: '2026',
    primaryLanguage: 'JavaScript',
    shortIntro: 'Collection of 25 standalone JavaScript problem-solving scripts (1.js through 25.js).',
    readmeSummary: '25 progressive JS exercises committed directly to the repository root.',
    sourceLabel: 'Repo structure',
    highlights: ['Focused practice covering core JavaScript logic, loops, and functions.'],
    techStack: ['JavaScript'],
    githubUrl: 'https://github.com/mhdishaan04/js-25-challenges',
    matchTags: ['JavaScript'],
  },
  {
    id: 'image-generator',
    repoName: 'image_generator',
    title: 'AI Image Generator Notebook',
    category: 'AI & Data',
    featured: false,
    year: '2025',
    primaryLanguage: 'Jupyter Notebook',
    shortIntro: 'Google Colab notebook generating realistic images via the Hugging Face inference API.',
    readmeSummary: 'README recommends running in Google Colab with a free Hugging Face API token.',
    sourceLabel: 'GitHub README.md',
    highlights: ['Lightweight Colab workflow calling Hugging Face image generation endpoints.'],
    techStack: ['Python', 'Jupyter', 'Hugging Face API'],
    githubUrl: 'https://github.com/mhdishaan04/image_generator',
    matchTags: ['Python', 'AI Agents'],
  },
  {
    id: 'todo-list',
    repoName: 'todo-list',
    title: 'Minimal To-Do List',
    category: 'Frontend & Tools',
    featured: false,
    year: '2026',
    primaryLanguage: 'CSS · HTML',
    shortIntro: 'Clean single-page task list UI exercise focused on crisp CSS layout and typography.',
    readmeSummary: 'Simple HTML/CSS task manager project.',
    sourceLabel: 'Repo structure',
    highlights: ['Lightweight semantic markup with focused stylesheet styling.'],
    techStack: ['HTML', 'CSS'],
    githubUrl: 'https://github.com/mhdishaan04/todo-list',
    matchTags: ['HTML', 'CSS'],
  },
  {
    id: 'js-calculator',
    repoName: 'js-calculator',
    title: 'JS Calculator',
    category: 'Frontend & Tools',
    featured: false,
    year: '2026',
    primaryLanguage: 'HTML · JS',
    shortIntro: 'Browser-based arithmetic calculator built while practicing DOM events and JS logic.',
    readmeSummary: 'No README published; front-end practice repo.',
    sourceLabel: 'Repo metadata',
    highlights: ['Compact DOM manipulation practice project.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/mhdishaan04/js-calculator',
    matchTags: ['JavaScript', 'HTML'],
  },
  {
    id: 'js-digiclock',
    repoName: 'js-digiclock',
    title: 'JS Digital Clock',
    category: 'Frontend & Tools',
    featured: false,
    year: '2026',
    primaryLanguage: 'HTML · JS',
    shortIntro: 'Real-time digital clock web widget built with vanilla JavaScript timers.',
    readmeSummary: 'No README published; front-end practice repo.',
    sourceLabel: 'Repo metadata',
    highlights: ['Timer-driven live clock interface.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/mhdishaan04/js-digiclock',
    matchTags: ['JavaScript', 'HTML'],
  },
  {
    id: 'portfolio-v1',
    repoName: 'portfolio',
    title: 'Portfolio v1 (Legacy)',
    category: 'Frontend & Tools',
    featured: false,
    year: '2026',
    primaryLanguage: 'HTML · CSS',
    forks: 1,
    shortIntro: 'Earlier multi-page HTML/CSS portfolio featuring a background video overlay and mobile drawer.',
    readmeSummary: 'Superseded by this interactive React + Framer Motion monochrome edition.',
    sourceLabel: 'index.html analysis',
    highlights: ['Original personal site built with plain HTML, CSS, and vanilla JavaScript nav toggling.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/mhdishaan04/portfolio',
    matchTags: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const ALL_DRAWER_PROJECTS: GitHubProject[] = [
  ...FEATURED_PROJECTS,
  ...RESUME_PERSONAL_PROJECTS,
  ...ARCHIVE_REPOS,
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: '.NET Stack',
    skills: ['C#', 'OOP', 'ASP.NET Core MVC', 'Web API', 'REST APIs', 'EF Core', 'ADO.NET', 'LINQ', 'Kendo UI'],
  },
  {
    index: '02',
    title: 'Database & Performance',
    skills: ['SQL Server', 'SSMS', 'PostgreSQL', 'Stored Procedures', 'Query Optimization'],
  },
  {
    index: '03',
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'AJAX', 'React', 'UI/UX'],
  },
  {
    index: '04',
    title: 'Cloud & Testing',
    skills: ['Azure', 'IIS Deployment', 'API Testing', 'Postman'],
  },
  {
    index: '05',
    title: 'AI & Languages',
    skills: ['GitHub Copilot', 'Claude Code', 'AI Agents', 'Prompt Engineering', 'Python', 'Java', 'C', 'Pandas', 'NumPy'],
  },
  {
    index: '06',
    title: 'Tools & Workflow',
    skills: ['Git/GitHub', 'VS Code', 'Netlify', 'Figma', 'Excel', 'PowerPoint', 'Word'],
  },
];

export const NAV_ITEMS = [
  { id: 'story', index: '01', label: 'Story' },
  { id: 'impact', index: '02', label: 'Impact' },
  { id: 'experience', index: '03', label: 'Experience' },
  { id: 'projects', index: '04', label: 'Projects' },
  { id: 'skills', index: '05', label: 'Skills' },
  { id: 'contact', index: '06', label: 'Contact' },
];
