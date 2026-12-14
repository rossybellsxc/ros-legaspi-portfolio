export const NAV_STATIONS = [
  {
    id: "launchpad",
    code: "SEC-00",
    label: "Launchpad",
    planet: "Earth Orbit",
    accent: "#38bdf8",
  },
  {
    id: "origin",
    code: "SEC-01",
    label: "Origin",
    planet: "Lunar Base",
    accent: "#818cf8",
  },
  {
    id: "flight-log",
    code: "SEC-02",
    label: "Flight Log",
    planet: "Career Nebula",
    accent: "#38bdf8",
  },
  {
    id: "systems",
    code: "SEC-03",
    label: "Systems",
    planet: "Tech Array",
    accent: "#34d399",
  },
  {
    id: "missions",
    code: "SEC-04",
    label: "Missions",
    planet: "R&D Outpost",
    accent: "#f59e0b",
  },
  {
    id: "comms",
    code: "SEC-05",
    label: "Comms",
    planet: "Deep Space Relay",
    accent: "#a78bfa",
  },
];

export const PROFILE = {
  fullName: "Rosuello Vincent Legaspi",
  nickname: "Ross",
  callsign: "CMD // ROSS-DEV",
  headline: "Full Stack & AI Integrations Developer",
  currentOrg: "CGI",
  focusTagline: "R&D in AI, RAG Pipelines & Browser Extensions",
  location: "Cavite, Calabarzon, Philippines",
  workMode: "Remote & Hybrid Ready",
  yearsExperience: "4+ Years",
  summary:
    "Software Engineer with 4+ years in the IT & BPO industry building full-stack web applications and AI integrations. I craft responsive interfaces with React and AngularJS, engineer scalable backends with Java/Spring Boot, Python, and Node.js, and research practical LLM & RAG workflows.",
  email: "rosue143@gmail.com",
  linkedin: "https://www.linkedin.com/in/rosuello-vincent-legaspi-0ba638149/",
  github: "https://github.com/rossybellsxc",
  avatarUrl: "https://github.com/rossybellsxc.png",
};

export const ORIGIN = {
  education: {
    school: "Cavite State University",
    degree: "Bachelor of Science in Computer Engineering",
    period: "Jun 2015 – Sep 2020",
    location: "Cavite, Philippines",
    highlights: [
      "Built core foundations in software engineering, algorithms, and systems thinking using Python, C++, and PHP.",
      "Completed college internship managing legacy website backups and version control workflows with Git.",
    ],
  },
  story: [
    "My journey into code started back in high school tinkering with HTML and CSS, then expanded into Computer Engineering at Cavite State University where I explored Python, C++, and PHP.",
    "Since entering the industry in 2020, I've navigated across XML data engineering, enterprise Java/Spring Boot full-stack training, SAP Security administration, and modern Full Stack + AI Integrations R&D.",
    "Beyond enterprise engineering, I love exploring AI tooling, browser extensions, and interactive web experiences—with a long-term goal of crafting my own games.",
  ],
};

export const EXPERIENCE = [
  {
    id: "cgi",
    stationCode: "WP-04",
    planetName: "Kepler-AI",
    planetColor: "from-cyan-400 to-indigo-500",
    role: "Junior Software Developer",
    company: "CGI",
    employmentType: "Full-time",
    period: "Jan 2023 – Present",
    duration: "4 yrs",
    location: "Taguig, NCR, Philippines · Hybrid",
    current: true,
    summary:
      "Building full-stack web applications and driving R&D initiatives in AI integrations, Retrieval-Augmented Generation (RAG), LLM workflows, and custom browser extensions.",
    skills: [
      "RAG & AI Integrations",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Python",
      "AngularJS",
      "JavaScript",
    ],
  },
  {
    id: "accenture-security",
    stationCode: "WP-03",
    planetName: "Aegis-VII",
    planetColor: "from-violet-400 to-fuchsia-500",
    role: "Security Delivery Associate",
    company: "Accenture in the Philippines",
    employmentType: "Full-time",
    period: "May 2022 – Jan 2023",
    duration: "9 mos",
    location: "Philippines",
    current: false,
    summary:
      "Specialized in SAP Security Administration, diagnosing and resolving user role and authorization issues across enterprise test environments.",
    skills: ["SAP Security Administration", "Access & Authorization", "Enterprise Support"],
  },
  {
    id: "accenture-ase",
    stationCode: "WP-02",
    planetName: "Spring-Prime",
    planetColor: "from-emerald-400 to-cyan-500",
    role: "Associate Software Engineer",
    company: "Accenture in the Philippines",
    employmentType: "Full-time",
    period: "Nov 2021 – Mar 2022",
    duration: "5 mos",
    location: "Philippines",
    current: false,
    summary:
      "Completed intensive full-stack engineering training and delivered intermediate full-stack applications using Java & Spring Boot backends paired with AngularJS frontends and Jenkins CI/CD.",
    skills: ["Java", "Spring Boot", "Spring Framework", "AngularJS", "TypeScript", "Jenkins"],
  },
  {
    id: "spi-global",
    stationCode: "WP-01",
    planetName: "Genesis-XML",
    planetColor: "from-amber-400 to-orange-500",
    role: "Full Text Designer",
    company: "SPi Global",
    employmentType: "Contract",
    period: "Jun 2020 – Jul 2021",
    duration: "1 yr 2 mos",
    location: "Parañaque, NCR, Philippines",
    current: false,
    summary:
      "First industry role focused on validating and fixing structured XML documents against strict company DTD schemas—building strong attention to detail and data accuracy.",
    skills: ["XML", "DTD Validation", "Structured Data QA"],
  },
];

export const SKILL_MODULES = [
  {
    id: "ai-rd",
    title: "AI & R&D Core",
    code: "SYS-01",
    accent: "cyan",
    description: "Integrating intelligent retrieval and LLM capabilities into modern web tools.",
    items: [
      "Retrieval-Augmented Generation (RAG)",
      "AI Integrations",
      "LLM Training & Prompting",
      "Browser Extensions R&D",
      "Python",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Cockpit",
    code: "SYS-02",
    accent: "violet",
    description: "Responsive, accessible interfaces with modern component architectures.",
    items: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "AngularJS",
      "Tailwind CSS",
      "HTML5 & CSS3",
    ],
  },
  {
    id: "backend",
    title: "Backend Thrusters",
    code: "SYS-03",
    accent: "emerald",
    description: "Reliable APIs, business logic, and full-stack service integrations.",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "Java",
      "Spring Boot",
      "Spring Framework",
      "RESTful APIs",
    ],
  },
  {
    id: "ops-security",
    title: "Security, Ops & Craft",
    code: "SYS-04",
    accent: "amber",
    description: "Enterprise security administration, delivery pipelines, and visual design.",
    items: [
      "SAP Security Administration",
      "Jenkins CI/CD",
      "Git & GitHub",
      "XML & DTD",
      "AutoCAD & 3D Modeling",
      "UI / Logo Design",
    ],
  },
];

export const VERIFIED_ASSESSMENTS = [
  "React.js",
  "HTML",
  "Cascading Style Sheets (CSS)",
  "XML",
];

export const MISSIONS = [
  {
    id: "tarafit-ai-fitness",
    code: "MSN-01",
    status: "Live Mission",
    title: "TaraFit — AI Fitness & Calorie Tracker",
    description:
      "AI-powered fitness tracking app leveraging AI vision to scan and estimate meal calories directly from photo uploads or live camera capture.",
    tech: ["AI Vision", "Full-Stack", "React", "TypeScript", "Python", "LLM", "RAG", "Vercel"],
    repoUrl: null,
    liveUrl: "https://tarafit-fitness-app.vercel.app/",
  },
  {
    id: "ai-browser-ext",
    code: "MSN-02",
    status: "R&D Focus",
    title: "AI-Assisted Browser Extension Prototypes",
    description:
      "Researching and prototyping lightweight browser extensions that bring real-time AI workflows, page context extraction, and productivity automation directly into the browser.",
    tech: ["TypeScript", "React.js", "Browser APIs", "AI APIs"],
    repoUrl: "https://github.com/rossybellsxc",
    liveUrl: null,
  },
  {
    id: "space-portfolio",
    code: "MSN-03",
    status: "Active Mission",
    title: "Space Journey Interactive Portfolio",
    description:
      "This scroll-driven cosmic portfolio where visitors pilot a spacecraft through my engineering origin, career trajectory, ship systems, and R&D missions.",
    tech: ["React 18", "Vite", "Tailwind CSS", "SVG Telemetry"],
    repoUrl: "https://github.com/rossybellsxc/ros-legaspi-portfolio",
    liveUrl: "#launchpad",
  },
];
