/**
 * Portfolio content model — single source of truth for all copy, structured data, and editable links.
 * Empty profile/repository URLs are intentionally omitted from the rendered UI.
 * Real images are loaded automatically from `assets/manifest.json` via `npm run sync-assets`.
 */
export const portfolio = {
  profile: {
    displayName: 'Om Mahajan',
    formalName: 'Om Milind Mahajan',
    initials: 'OM',
    role: 'Full-Stack, Mobile & AI Software Engineer',
    shortRole: 'Software Engineer',
    tagline: 'FULL-STACK · MOBILE · AI',
    rotatingRoles: [
      'Backend APIs with Java & Spring Boot',
      'Mobile Apps with Flutter & Dart',
      'AI/ML Features with Python & FastAPI',
      'Secure Databases & Clean Architecture'
    ],
    assetKey: 'profile',
    expectedAsset: 'assets/profile/Om.jpeg',
    location: 'Pune, Maharashtra, India',
    shortLocation: 'Pune, India',
    coordinates: { lat: "18°27' N", lng: "73°50' E" },
    email: 'ommahajan1701@gmail.com',
    phone: '+91-9022018409',
    phoneDisplay: '+91 90220 18409',
    degree: 'B.E. Computer Engineering',
    graduation: '2027',
    availability: 'Open to Software Engineering Jobs',
    summary: 'I am a final-year Computer Engineering student and software engineer from Pune. I build backend services with Java and Spring Boot, mobile apps with Flutter, and practical AI/ML features — backed by strong fundamentals in OOP, DSA, and DBMS.',
    focus: ['Java & Spring Boot', 'Backend Architecture', 'Full-Stack Web', 'Flutter Mobile', 'AI / RAG Engineering', 'IoT & Connected Systems'],
    website: 'https://ommahajan17.github.io/',
    // Optional: add a free Formspree endpoint (https://formspree.io/f/your-id) or Web3Forms key
    // to switch the contact form from instant Gmail compose to silent background delivery.
    formspreeEndpoint: '',
    web3formsAccessKey: '',
    // Add your real public profile URLs below. Leave empty to hide the link from the UI.
    links: {
      linkedin: 'https://www.linkedin.com/in/ommahajan1701',
      github: 'https://github.com/ommahajan17',
      gitlab: ''
    }
  },
  stats: [
    { value: '02', label: 'Engineering internships', sublabel: 'ARDE–DRDO & Incubators' },
    { value: '30+', label: 'Total projects', sublabel: '10 major · 20+ mini projects' },
    { value: '01', label: 'Research publication', sublabel: 'IRE Journals · Dec 2026' },
    { value: '8.78', label: 'B.E. CGPA / 10', sublabel: 'Computer Engineering' }
  ],
  process: [
    { step: '01', title: 'Plan', description: 'Understand what users need, list edge cases, and design the database before writing code.' },
    { step: '02', title: 'Design', description: 'Split the app into clean layers using OOP and MVC so every part is easy to read and update.' },
    { step: '03', title: 'Build', description: 'Connect screens, REST APIs, databases, AI models, and sensors so everything works together smoothly.' },
    { step: '04', title: 'Test & Improve', description: 'Fix bugs, speed up performance, and polish the interface for everyday users.' }
  ],
  skills: [
    {
      id: 'languages',
      number: '01',
      title: 'Programming Languages',
      description: 'Core languages I write for backend, mobile, scripts, and coursework.',
      accent: 'blue',
      items: ['Java', 'Python', 'Dart', 'TypeScript', 'SQL', 'C', 'C++']
    },
    {
      id: 'frameworks',
      number: '02',
      title: 'Frameworks & Technologies',
      description: 'Frameworks and patterns I use to build complete web, mobile, and IoT apps.',
      accent: 'teal',
      items: ['Spring Boot', 'Angular', 'Flutter', 'React', 'FastAPI', 'Spring Security', 'Hibernate', 'Firebase', 'Streamlit', 'REST APIs', 'MVC Architecture', 'IoT & Embedded Systems']
    },
    {
      id: 'data-ai',
      number: '03',
      title: 'Databases & Data Systems',
      description: 'Relational, realtime, and geospatial data storage plus versioned migrations.',
      accent: 'teal',
      items: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase Realtime Database', 'PostGIS', 'Flyway']
    },
    {
      id: 'tools',
      number: '04',
      title: 'Tools & Platforms',
      description: 'Daily tools for version control, API testing, builds, and coding.',
      accent: 'amber',
      items: ['Git', 'GitHub', 'GitLab', 'Maven', 'Postman', 'Android Studio', 'Arduino IDE', 'VS Code']
    },
    {
      id: 'foundations',
      number: '05',
      title: 'Core Concepts',
      description: 'Computer science basics behind clean, fast, and reliable software.',
      accent: 'emerald',
      items: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'Database Management Systems', 'API Integration', 'Clean Architecture']
    },
    {
      id: 'ai-rag',
      number: '06',
      title: 'AI Engineering, LLMs & RAG',
      description: 'Applied generative AI, retrieval pipelines, prompt design, and intelligent integration.',
      accent: 'violet',
      items: ['Large Language Models (LLMs)', 'RAG Pipelines', 'Embeddings & Vector Search', 'Prompt Engineering', 'AI Agents & Tool Calling', 'Multimodal AI', 'Gemini API', 'Token Optimization', 'Machine Learning (Basics)']
    }
  ],
  experience: [
    {
      id: 'arde-drdo',
      assetKey: 'arde-drdo',
      expectedAsset: 'assets/experience/arde-drdo.png',
      organization: 'Armament Research & Development Establishment (ARDE) – DRDO',
      shortOrganization: 'ARDE – DRDO',
      organizationUrl: 'https://www.indiascienceandtechnology.gov.in/organisations/ministry-and-departments/defence-research-and-development-organisation-drdo-govt-india/armament-research-development-establishment-arde',
      stamp: 'DRDO',
      accent: 'blue',
      role: 'Java Full Stack Developer Intern',
      period: 'Aug 2026 — Jan 2027',
      timelineStart: '2026-08',
      timelineEnd: '2027-01',
      location: 'Pune, Maharashtra',
      current: false,
      skillsUsed: ['Java', 'OOP', 'MVC Architecture', 'REST APIs', 'Database Integration', 'Debugging'],
      // Keep bullet points aligned with project details you are ready to discuss in interviews.
      bullets: [
        'Worked on Java-based full-stack development, applying Object-Oriented Programming (OOP) and MVC principles to build maintainable software components.',
        'Contributed to backend development, REST API integration, database operations, and application debugging to support reliable software functionality.'
      ]
    },
    {
      id: 'incubators-systems',
      assetKey: 'incubators-systems',
      expectedAsset: 'assets/experience/incubators-systems.png',
      organization: 'Incubators Systems Pvt. Ltd.',
      shortOrganization: 'Incubators Systems',
      // Canonical URL extracted from LinkedIn redirect wrapper for clean visitor navigation.
      organizationUrl: 'https://www.incubators.town/',
      stamp: 'IS',
      accent: 'teal',
      role: 'Software Developer Intern',
      period: 'Dec 2025 — May 2026',
      timelineStart: '2025-12',
      timelineEnd: '2026-05',
      location: 'Pune, Maharashtra',
      current: false,
      skillsUsed: ['Flutter', 'REST APIs', 'Firebase', 'AI Integration', 'State Management', 'UI Optimization'],
      bullets: [
        'Developed Flutter application modules by integrating REST APIs and Firebase, enabling seamless frontend-backend communication.',
        'Implemented AI-powered application features and optimized performance through efficient state management, debugging, and UI improvements.'
      ]
    }
  ],
  projects: [
    {
      id: 'pashuarogya',
      assetKey: 'pashuarogya',
      expectedAsset: 'assets/projects/pashuarogya.jpg',
      number: '01',
      name: 'PashuArogya',
      subtitle: 'AI/ML-Based Livestock Healthcare Platform',
      period: 'Sep 2026 — Present',
      timelineStart: '2026-09',
      timelineEnd: '2027-01',
      categories: ['AI/ML', 'Full Stack', 'Backend', 'Mobile'],
      accent: 'emerald',
      symbol: 'PA',
      description: 'An AI-powered health platform helping farmers and vets check animal health, keep digital medical records, and coordinate care faster using Spring Boot, PostgreSQL, Flutter, React, and Python FastAPI.',
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'PostGIS', 'Flutter', 'React', 'Python', 'FastAPI'],
      architecture: [
        { layer: 'Client Apps', tools: 'Flutter, React' },
        { layer: 'Backend & APIs', tools: 'Java, Spring Boot' },
        { layer: 'AI/ML Service', tools: 'Python, FastAPI' },
        { layer: 'Data & Geospatial', tools: 'PostgreSQL, PostGIS' }
      ],
      highlight: 'Final-year project',
      repositoryUrl: ''
    },
    {
      id: 'curopilot',
      assetKey: 'curopilot',
      expectedAsset: 'assets/projects/curopilot.jpg',
      number: '02',
      name: 'CuroPilot',
      subtitle: 'AI-Assisted Emergency Coordination System',
      period: 'Mar 2026 — Apr 2026',
      timelineStart: '2026-03',
      timelineEnd: '2026-04',
      categories: ['Mobile', 'AI/ML'],
      accent: 'violet',
      symbol: 'CP',
      description: 'An emergency medical app connecting ambulances and hospitals with AI symptom guidance, live GPS tracking, instant video calls (Agora), voice input, and downloadable PDF case reports.',
      stack: ['Flutter', 'GetX', 'Firebase Auth', 'Cloud Firestore', 'Agora RTC', 'Flutter Map', 'Geolocator', 'Gemini AI', 'ML Kit', 'SQLite'],
      architecture: [
        { layer: 'Mobile App', tools: 'Flutter, GetX MVC, Multi-language' },
        { layer: 'Realtime Comms', tools: 'Agora RTC, Flutter Map, Geolocator' },
        { layer: 'AI & Voice', tools: 'Gemini AI, ML Kit, Speech-to-Text, TTS' },
        { layer: 'Sync & Reports', tools: 'Firebase, SQLite, PDF / Printing' }
      ],
      highlight: 'Emergency healthcare app',
      repositoryUrl: 'https://github.com/ommahajan17/CuroPilot'
    },
    {
      id: 'vortex',
      assetKey: 'vortex',
      expectedAsset: 'assets/projects/vortex.jpg',
      number: '03',
      name: 'V.O.R.T.E.X',
      subtitle: 'IoT & Robotics Smart Rescue System',
      period: 'Dec 2025 — Feb 2026',
      timelineStart: '2025-12',
      timelineEnd: '2026-02',
      categories: ['IoT', 'Mobile'],
      accent: 'amber',
      symbol: 'VX',
      description: 'Built a smart rescue robot with environment sensors, human and obstacle detection, live video feed, remote control, and live charts.',
      stack: ['Python', 'ESP32', 'Flutter', 'Firebase', 'IoT Sensors', 'Streamlit', 'MVC'],
      architecture: [
        { layer: 'Edge Hardware', tools: 'ESP32, IoT Sensors' },
        { layer: 'Control & Mobile', tools: 'Flutter, MVC' },
        { layer: 'Telemetry & Sync', tools: 'Firebase' },
        { layer: 'Analytics', tools: 'Python, Streamlit' }
      ],
      highlight: 'Team Acrylix project',
      repositoryUrl: 'https://github.com/ommahajan17/Vortex_IoT'
    },
    {
      id: 'walletx',
      assetKey: 'walletx',
      expectedAsset: 'assets/projects/walletx.jpg',
      number: '04',
      name: 'WalletX',
      subtitle: 'Distributed Digital Wallet System',
      period: 'Aug 2026',
      timelineStart: '2026-08',
      timelineEnd: '2026-08',
      categories: ['Backend', 'Full Stack', 'Mobile'],
      accent: 'blue',
      symbol: 'WX',
      description: 'A secure digital wallet app built with Java 21 Spring Boot and Flutter. It stops duplicate payments, handles simultaneous transfers safely, tracks every rupee in and out, and gives admins tools to manage wallets.',
      stack: ['Java 21', 'Spring Boot 4.1', 'PostgreSQL', 'Supabase', 'Flyway', 'Spring Security', 'JWT', 'Flutter', 'Riverpod', 'GoRouter', 'Dio', 'Docker'],
      architecture: [
        { layer: 'Mobile Client', tools: 'Flutter, Riverpod, GoRouter, Dio, Secure Storage' },
        { layer: 'API & Security', tools: 'Spring Boot 4.1, OAuth2 JWT, BCrypt(12), RBAC' },
        { layer: 'Financial Engine', tools: 'Pessimistic Locks, Idempotency, Double-Entry Ledger' },
        { layer: 'Data & Ops', tools: 'Supabase PostgreSQL, Flyway V1/V2, Docker' }
      ],
      highlight: 'Flagship Java Backend',
      repositoryUrl: 'https://github.com/ommahajan17/WalletX'
    },
    {
      id: 'token-optimizer',
      assetKey: 'token-optimizer',
      expectedAsset: 'assets/projects/token-optimizer.svg',
      number: '05',
      name: 'Token Optimizer',
      subtitle: 'AI / LLM Token Optimization Project',
      period: 'Python · AI / LLM',
      categories: ['AI/ML'],
      accent: 'violet',
      symbol: 'TO',
      description: 'A Python AI / LLM project focused on token optimization workflows. Detailed architecture, algorithms, and verified benchmark documentation are ready to expand once the repository source is shared.',
      stack: ['Python', 'AI / LLM'],
      architecture: [
        { layer: 'Language', tools: 'Python' },
        { layer: 'Domain', tools: 'AI / LLM Optimization' },
        { layer: 'Scope', tools: 'Token Optimization Workflows' },
        { layer: 'Status', tools: 'Private / Source-Verification Pending' }
      ],
      highlight: 'AI / LLM',
      repositoryUrl: ''
    },
    {
      id: 'codexepert',
      assetKey: 'codexepert',
      expectedAsset: 'assets/projects/codexepert.svg',
      number: '06',
      name: 'CodeXepert',
      subtitle: 'AI-Powered Coding Education & LMS Platform',
      period: 'EdTech SaaS · In Design',
      categories: ['Full Stack', 'Backend', 'AI/ML', 'Mobile'],
      accent: 'blue',
      symbol: 'CX',
      description: 'An AI-powered coding LMS and career platform connecting students, instructors, and colleges — uniting structured courses, sandboxed coding practice, guided AI tutoring, automated assessments, project-based learning, analytics, and multi-tenant admin tools.',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Flutter', 'Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'Flyway', 'Python', 'FastAPI', 'Docker'],
      architecture: [
        { layer: 'Web & Mobile', tools: 'React, TypeScript, Tailwind CSS, Flutter' },
        { layer: 'Backend & RBAC', tools: 'Java 21, Spring Boot, Spring Security, JWT' },
        { layer: 'AI & Sandbox', tools: 'Python FastAPI, LLMs, Isolated Code Runner' },
        { layer: 'Data & Infra', tools: 'PostgreSQL, Redis, Flyway, Docker' }
      ],
      highlight: 'EdTech SaaS Platform',
      repositoryUrl: ''
    },
    {
      id: 'civic-connect',
      assetKey: 'civic-connect',
      expectedAsset: 'assets/projects/civic-connect.jpg',
      number: '07',
      name: 'Civic Connect',
      subtitle: 'Civic Issue Reporting & Community App',
      period: 'Apr 2026',
      timelineStart: '2026-04',
      timelineEnd: '2026-04',
      categories: ['Mobile', 'AI/ML', 'Full Stack'],
      accent: 'teal',
      symbol: 'CC',
      description: 'A dual-role app where citizens report local problems on a map and talk to an AI assistant, while admins track analytics charts, manage status updates, and share civic news.',
      stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'FCM', 'Google Maps', 'Gemini AI', 'fl_chart', 'Google Sign-In', 'SQLite'],
      architecture: [
        { layer: 'Dual Role UI', tools: 'Citizen & Admin Flutter Views, Lottie' },
        { layer: 'Maps & Insights', tools: 'Google Maps, Geolocator, fl_chart Analytics' },
        { layer: 'AI & Engagement', tools: 'Gemini Chatbot, Community Feed, Civic News' },
        { layer: 'Cloud & Alerts', tools: 'Firebase Auth/Firestore/Storage, FCM, SQLite' }
      ],
      highlight: 'Citizen & admin platform',
      repositoryUrl: 'https://github.com/ommahajan17/Civic_Connect'
    },
    {
      id: 'sahyog-setu',
      assetKey: 'sahyog-setu',
      expectedAsset: 'assets/projects/sahyog-setu.jpg',
      number: '08',
      name: 'Sahyog Setu',
      subtitle: 'Disaster Management Platform',
      period: 'Jun 2025 — Jul 2025',
      timelineStart: '2025-06',
      timelineEnd: '2025-07',
      categories: ['Full Stack', 'Backend'],
      accent: 'blue',
      symbol: 'SS',
      description: 'Built a centralized disaster management desktop app connecting citizens, volunteers, NGOs, and admins with secure login, role-based access, location-based resource tracking, SQL storage, and real-time chat.',
      stack: ['Java', 'JavaFX', 'JDBC', 'SQL', 'Firebase', 'Maven', 'MVC'],
      architecture: [
        { layer: 'Desktop Client', tools: 'Java, JavaFX, MVC' },
        { layer: 'Build & Access', tools: 'Maven, Role-based Auth' },
        { layer: 'Relational Data', tools: 'JDBC, SQL' },
        { layer: 'Realtime Comms', tools: 'Firebase' }
      ],
      highlight: 'Desktop application',
      repositoryUrl: ''
    },
    {
      id: 'societysync',
      assetKey: 'societysync',
      expectedAsset: 'assets/projects/societysync.jpg',
      number: '09',
      name: 'SocietySync',
      subtitle: 'Smart Housing Society Management System',
      period: 'Full-Stack Web',
      categories: ['Full Stack', 'Backend'],
      accent: 'teal',
      symbol: 'SY',
      description: 'A centralized web platform that brings housing society admins, residents, and maintenance staff together — covering billing and dues, complaints, facility bookings, visitor records, notices, polls, and expense tracking.',
      stack: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Spring Security', 'JWT', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Flyway'],
      architecture: [
        { layer: 'Web Frontend', tools: 'Angular, TypeScript, HTML, CSS' },
        { layer: 'REST Backend', tools: 'Java, Spring Boot, Spring Web' },
        { layer: 'Security & Roles', tools: 'Spring Security, JWT (4 User Roles)' },
        { layer: 'Data Layer', tools: 'Spring Data JPA, Hibernate, MySQL, Flyway' }
      ],
      highlight: 'Angular + Spring Boot',
      repositoryUrl: ''
    },
    {
      id: 'todo-app',
      assetKey: 'todo-app',
      expectedAsset: 'assets/projects/todo-app.jpg',
      number: '10',
      name: 'Todo App',
      subtitle: 'Offline Task Manager with Local SQLite',
      period: 'Apr 2026',
      timelineStart: '2026-04',
      timelineEnd: '2026-04',
      categories: ['Mobile'],
      accent: 'emerald',
      symbol: 'TD',
      description: 'Created a clean offline-first Flutter task manager with local SQLite CRUD storage (create, view, update, and delete tasks with title, description, and due date).',
      stack: ['Flutter', 'Dart', 'SQLite (sqflite)', 'path_provider', 'intl', 'Google Fonts'],
      architecture: [
        { layer: 'UI Layer', tools: 'Flutter View, Google Fonts, Calendar Assets' },
        { layer: 'Model Layer', tools: 'Typed Task Model (todo_model.dart)' },
        { layer: 'Persistence', tools: 'SQLite Database Helper (TODo.db)' },
        { layer: 'CRUD Ops', tools: 'Insert, Query, Update & Delete Queries' }
      ],
      highlight: 'Offline CRUD app',
      repositoryUrl: 'https://github.com/ommahajan17/Todo_App'
    }
  ],
  education: [
    {
      qualification: 'Bachelor of Engineering',
      shortLabel: 'B.E. Comp. Eng.',
      field: 'Computer Engineering',
      institution: 'Zeal College of Engineering & Research',
      location: 'Pune, Maharashtra',
      period: '2023 — 2027',
      result: '8.78 / 10 CGPA',
      scorePercent: 87.8,
      featured: true
    },
    {
      qualification: 'Higher Secondary Education',
      shortLabel: 'HSC (Science)',
      field: 'Science',
      institution: 'Chhatrapati Shahu Academy & Science Junior College',
      location: 'Satara, Maharashtra',
      period: '2022 — 2023',
      result: '76.17%',
      scorePercent: 76.17,
      featured: false
    },
    {
      qualification: 'Secondary Education',
      shortLabel: 'SSC (10th)',
      field: '',
      institution: "Bharati Vidyapeeth's Dr. J.W. Airan Academy",
      location: 'Satara, Maharashtra',
      period: '2020 — 2021',
      result: '92.60%',
      scorePercent: 92.6,
      featured: false
    }
  ],
  publication: {
    assetKey: 'publication',
    expectedAsset: 'assets/publication/pashuarogya-paper.jpg',
    journal: 'IRE Journals',
    period: 'December 2026',
    title: 'PashuArogya: Multimodal AI-Based Livestock Health Triage and Surveillance',
    description: 'Co-authored research paper studying how multimodal AI can help screen livestock health and track outbreaks early.',
    authors: ['Arunadevi Khaple', 'Dr. Sunita Deshmukh', 'Om Mahajan', 'Jayesh Nanaware', 'Dhanashree Kadawale', 'Rutuja Kharade']
  },
  achievements: [
    {
      id: 'zeal-avishkar',
      assetKey: 'zeal-avishkar',
      expectedAsset: 'assets/achievements/zeal-avishkar.jpg',
      number: '01',
      title: 'Event Coordinator & Technical Judge',
      organization: 'Zeal Avishkar 2026',
      year: '2026',
      description: 'Ran ForgeX & AlgoBid technical events and led 100+ participants with 30+ volunteers.'
    },
    {
      id: 'sih-2025',
      assetKey: 'sih-2025',
      expectedAsset: 'assets/achievements/sih-2025.jpg',
      number: '02',
      title: 'Selected Participant',
      organization: 'Smart India Hackathon 2025',
      year: '2025',
      description: 'Selected to represent our team at India\'s national-level innovation hackathon.'
    },
    {
      id: 'prompt-engineering',
      assetKey: 'prompt-engineering',
      expectedAsset: 'assets/achievements/prompt-engineering.jpg',
      number: '03',
      title: '2nd Place',
      organization: 'Prompt Engineering Competition 2025',
      year: '2025',
      description: 'Won 2nd place for writing clear, accurate prompts in the 2025 competition.'
    }
  ],
  certifications: ['AI Masterclass', 'C', 'C++', 'Java', 'Python', 'Dart', 'Flutter'],
  // Canonical shareable Google Drive URL (removed account-specific /u/1/ segment for public visitors).
  certificatesUrl: 'https://drive.google.com/drive/folders/1sWAjf0f-mlJnJefLx7BLt0M3FqeQOEt8',
  miniProjectsSummary: {
    count: '20+',
    headline: 'Academic & Domain Mini Projects',
    description: 'Completed 20+ additional hands-on mini projects spanning Computer Engineering syllabus subjects through Final (4th) Year — turning classroom theory into working code.',
    stages: [
      { year: 'Year 1', label: 'Programming Basics', accent: 'blue' },
      { year: 'Year 2', label: 'OOP, DSA & DBMS', accent: 'teal' },
      { year: 'Year 3', label: 'OS, Networks & Apps', accent: 'violet' },
      { year: 'Year 4', label: 'AI/ML, IoT & Full-Stack', accent: 'emerald' }
    ],
    domains: [
      { title: 'Programming & OOP', note: 'C, C++, Java & Dart logic builds', icon: 'code', accent: 'blue' },
      { title: 'Data Structures & Algorithms', note: 'Core problem-solving & structures', icon: 'cpu', accent: 'teal' },
      { title: 'Database Systems (DBMS)', note: 'SQL modeling & CRUD mini apps', icon: 'database', accent: 'violet' },
      { title: 'Web & REST APIs', note: 'Frontend UI & client-server flows', icon: 'globe', accent: 'blue' },
      { title: 'Mobile Development', note: 'Flutter screens & local storage', icon: 'layers', accent: 'emerald' },
      { title: 'OS & Computer Networks', note: 'System & networking lab builds', icon: 'terminal', accent: 'amber' },
      { title: 'Software Engineering', note: 'MVC structure & team workflows', icon: 'briefcase', accent: 'teal' },
      { title: 'AI/ML & IoT Prototypes', note: 'ML basics & sensor experiments', icon: 'spark', accent: 'violet' }
    ]
  }
};

export const navigation = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Skills', route: 'skills' },
  { label: 'Experience', route: 'experience' },
  { label: 'Projects', route: 'projects' },
  { label: 'Recognition', route: 'recognition' }
];

export const projectFilters = ['All', 'Full Stack', 'Backend', 'AI/ML', 'Mobile', 'IoT'];
