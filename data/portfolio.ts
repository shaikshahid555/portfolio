export interface PersonalInfo {
  name: string;
  brandName: string;
  role: string;
  roles: string[];
  greeting: string;
  bio: string;
  about: {
    paragraphs: string[];
    focusAreas: string[];
  };
  contact: {
    email: string;
    location: string;
    availability: string;
  };
  socials: {
    github: string;
    linkedin: string;
    leetcode?: string;
    email: string;
    twitter?: string;
  };
  portfolioUrl: string;
  resumeUrl: string;
  resumePageUrl: string;
}

export interface StatItem {
  label: string;
  value: string;
  description: string;
}

export interface SkillItem {
  name: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
  iconName?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  year: string;
  description: string;
  technologies: string[];
  featured: boolean;
  githubUrl: string;
  liveUrl?: string;
  image: string;
  category: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  type: "hackathon" | "project" | "work";
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa?: string;
  coursework: string[];
  activities: string[];
  description: string;
}

export interface AchievementItem {
  title: string;
  category: "Hackathon" | "Coding" | "Certification" | "Workshop";
  issuer: string;
  year: string;
  description: string;
  badgeText?: string;
}

export const portfolioData = {
  personal: {
    name: "Shaik Mohammed Shahid",
    brandName: "SHAHID",
    greeting: "Hi, I'm",
    role: "B.Tech CSE Student & Software Developer",
    roles: [
      "B.Tech CSE Student",
      "Software Developer",
      "DSA & OOP Enthusiast",
      "Hackathon Builder",
    ],
    bio: "Third-year B.Tech Computer Science student building a strong foundation in DSA, OOP, and Python while crafting practical Web Development, AI, and Machine Learning projects.",
    about: {
      paragraphs: [
        "Hi! I am Shaik Mohammed Shahid, a third-year B.Tech Computer Science student at CMR College Of Engineering And Technology, actively building a strong foundation in Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), and Python.",
        "Eager to translate theoretical knowledge into practical solutions, I explore Web Development, Machine Learning, DevOps CI/CD workflows, and embedded IoT hardware through hands-on personal projects and hackathons. My goal is to continually learn, collaborate with mentors and peers, and contribute to innovative tech projects.",
      ],
      focusAreas: [
        "Data Structures & Algorithms (200+ LeetCode)",
        "Full-Stack Web Development (React, Next.js)",
        "AI / Machine Learning Applications",
        "DevOps, CI/CD & Systems Engineering",
      ],
    },
    contact: {
      email: "shadeedshaik1@gmail.com",
      location: "Hyderabad, India",
      availability: "Open to Internships & Projects",
    },
    socials: {
      github: "https://github.com/shaikshahid555",
      linkedin: "https://www.linkedin.com/in/shaik-shahid-3824a338b",
      leetcode: "https://leetcode.com/u/shaikshahid555",
      email: "mailto:shadeedshaik1@gmail.com",
    },
    portfolioUrl: "https://shahid-portfolio-topaz.vercel.app",
    resumeUrl: "/resume.pdf",
    resumePageUrl: "/resume",
  } satisfies PersonalInfo,

  stats: [
    {
      label: "Projects Built",
      value: "6+",
      description: "Full-stack web, AI, OS simulation & IoT systems",
    },
    {
      label: "Technologies",
      value: "15+",
      description: "Languages, frameworks, databases & DevOps tools",
    },
    {
      label: "Hackathons",
      value: "3",
      description: "KLH, MRDU X (Round 2) & Smart India Hackathon",
    },
    {
      label: "LeetCode Solved",
      value: "200+",
      description: "DSA, algorithms & problem-solving challenges",
    },
  ] as StatItem[],

  skillCategories: [
    {
      category: "Programming",
      description: "Core languages for DSA, OOP, and problem solving",
      skills: [
        { name: "Java", level: "Advanced" },
        { name: "Python", level: "Intermediate" },
        { name: "C", level: "Intermediate" },
        { name: "JavaScript", level: "Advanced" },
      ],
    },
    {
      category: "Frontend",
      description: "Building responsive, modern user interfaces",
      skills: [
        { name: "HTML", level: "Advanced" },
        { name: "CSS", level: "Advanced" },
        { name: "JavaScript", level: "Advanced" },
        { name: "React", level: "Advanced" },
        { name: "Next.js", level: "Intermediate" },
      ],
    },
    {
      category: "Backend",
      description: "Scalable server architectures & RESTful services",
      skills: [
        { name: "Node.js", level: "Intermediate" },
        { name: "Express.js", level: "Intermediate" },
        { name: "REST APIs", level: "Advanced" },
      ],
    },
    {
      category: "Database",
      description: "Relational & document data persistence",
      skills: [
        { name: "MySQL", level: "Intermediate" },
        { name: "MongoDB", level: "Intermediate" },
      ],
    },
    {
      category: "DevOps",
      description: "Version control, containerization & CI/CD pipelines",
      skills: [
        { name: "Git", level: "Advanced" },
        { name: "GitHub", level: "Advanced" },
        { name: "Docker", level: "Intermediate" },
        { name: "Jenkins", level: "Intermediate" },
        { name: "CI/CD", level: "Intermediate" },
      ],
    },
    {
      category: "Tools",
      description: "Daily development, API testing & deployment ecosystem",
      skills: [
        { name: "VS Code", level: "Advanced" },
        { name: "Postman", level: "Intermediate" },
        { name: "Vercel", level: "Intermediate" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "evalq",
      title: "Evalq (Evalia AI)",
      tagline: "AI-Powered Teaching & Assignment Evaluation SaaS",
      year: "2026",
      description:
        "Institutional-grade platform implementing a closed-loop evaluation pipeline (Evaluate → Explain → Diagnose → Practice → Reassess). Features split-screen OCR grading, radial progress rings, Recharts class analytics, and a 22-table PostgreSQL schema.",
      technologies: [
        "React 18+",
        "TypeScript",
        "Vite 6",
        "PostgreSQL",
        "Recharts",
        "Canvas-Confetti",
      ],
      featured: true,
      githubUrl: "https://github.com/shaikshahid555/evalq",
      liveUrl: "https://evalia-ai-cyan.vercel.app/",
      image: "/images/projects/project-evalq.svg",
      category: "Full Stack & AI",
    },
    {
      id: "ner-link-ai",
      title: "NER-LINK AI",
      tagline: "North East India Smart Logistics & Accessibility Platform",
      year: "2026",
      description:
        "SIH prototype engineered for the North Eastern Region of India featuring interactive Leaflet.js route mapping, accessibility scoring, Chart.js telemetry visualizations, disruption simulation, and an AI logistics copilot.",
      technologies: [
        "HTML5",
        "ES6 Modules",
        "Tailwind CSS",
        "Leaflet.js",
        "Chart.js",
      ],
      featured: true,
      githubUrl: "https://github.com/shaikshahid555/prototype",
      liveUrl: "https://ner-link-ai.vercel.app/",
      image: "/images/projects/project-nerlink.svg",
      category: "Hackathon & AI",
    },
    {
      id: "deadlockos",
      title: "DeadlockOS",
      tagline: "Interactive Coffman Conditions & OS Deadlock Visualizer",
      year: "2026",
      description:
        "Operating Systems teaching simulator modeling Resource Allocation Graphs (processes & resources), allocation/request edges, live toggles for the four Coffman conditions, and DFS-based deadlock cycle detection.",
      technologies: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "DFS"],
      featured: true,
      githubUrl: "https://github.com/shaikshahid555/DeadLockOS_project",
      liveUrl: "https://deadlockos.lovable.app",
      image: "/images/projects/project-deadlockos.svg",
      category: "Systems",
    },
    {
      id: "dailycode",
      title: "DailyCode",
      tagline: "Daily LeetCode Challenge & Streak Tracking Platform",
      year: "2026",
      description:
        "Full-stack developer habit tracker powered by Firebase Auth (Google OAuth) and Cloud Firestore. Features admin-published daily LeetCode problems, timezone-safe streak calculation with grace periods, and 7-day activity rings.",
      technologies: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "Firebase Auth",
        "Cloud Firestore",
        "Lucide Icons",
      ],
      featured: true,
      githubUrl: "https://github.com/shaikshahid555/DailyCode",
      liveUrl: "https://daily-code-eosin.vercel.app/",
      image: "/images/projects/project-dailycode.svg",
      category: "Full Stack",
    },
    {
      id: "stock-management-system",
      title: "Stock Management System",
      tagline: "IoT Weight-Based Smart Retail Shelf Monitor",
      year: "2026",
      description:
        "Low-cost embedded hardware system measuring shelf product weight via a Load Cell and HX711 24-bit ADC wired to an ESP32. Evaluates stock thresholds in real time and triggers a 16×2 LCD low-stock alert and audible buzzer.",
      technologies: [
        "ESP32",
        "Load Cell",
        "HX711",
        "16×2 LCD / LED",
        "Buzzer",
        "5V Supply",
      ],
      featured: true,
      githubUrl:
        "https://github.com/shaikshahid555/stock-management-system-project",
      image: "/images/projects/project-stock-iot.svg",
      category: "Hardware & IoT",
    },
  ] as ProjectItem[],

  experiences: [
    {
      title: "Hackathon Participant — NER-LINK AI",
      organization: "Smart India Hackathon (SIH)",
      period: "2026",
      location: "India",
      type: "hackathon",
      description:
        "Collaborated on NER-LINK AI, a smart logistics and accessibility intelligence prototype tailored for the North Eastern Region of India.",
      highlights: [
        "Designed an interactive geospatial operations center using Leaflet.js and Chart.js for regional corridor insights.",
        "Built real-time disruption simulation and route optimization helpers using modular ES6 JavaScript and Tailwind CSS.",
        "Deployed live prototype on Vercel and structured technical architecture for jury evaluation.",
      ],
    },
    {
      title: "Round 2 Qualifier",
      organization: "MRDU X Hackathon",
      period: "2026",
      location: "Hyderabad, India",
      type: "hackathon",
      description:
        "Competed in a rapid team engineering sprint and qualified for the second round by delivering a functional problem-solving prototype.",
      highlights: [
        "Qualified for Round 2 among competing student engineering teams.",
        "Architected clean UI components and core problem-solving logic under strict time constraints.",
      ],
    },
    {
      title: "Hackathon Participant",
      organization: "KLH Hackathon",
      period: "2026",
      location: "India",
      type: "hackathon",
      description:
        "Participated in an intensive inter-collegiate hackathon focused on rapid ideation, full-stack prototyping, and collaborative teamwork.",
      highlights: [
        "Worked alongside teammates to turn an early concept into a working web demonstration.",
        "Gained hands-on experience pitching technical trade-offs and live demos.",
      ],
    },
    {
      title: "Full-Stack, Systems & IoT Project Builder",
      organization: "GitHub Open Repositories (shaikshahid555)",
      period: "2026",
      location: "Hyderabad, India",
      type: "project",
      description:
        "Designed, built, and shipped multiple real-world web applications, OS visualizers, CI/CD pipelines, and embedded IoT prototypes.",
      highlights: [
        "Evalq (Evalia AI): Engineered an AI-assisted grading & performance intelligence SaaS with React 18, TypeScript, Recharts, and a 22-table PostgreSQL schema.",
        "DeadlockOS: Built an interactive Operating Systems Resource Allocation Graph simulator with Coffman condition toggles and DFS cycle detection.",
        "DailyCode: Developed a full-stack LeetCode streak & daily challenge tracker using React, Firebase Google OAuth, and Cloud Firestore.",
        "Stock Management System: Prototyped an ESP32 + HX711 + Load Cell smart shelf weight monitor with 16×2 LCD and buzzer alerts.",
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering (CSE)",
      institution: "CMR College Of Engineering And Technology",
      period: "2024 – Present (3rd Year)",
      cgpa: "8.66 / 10.0",
      description:
        "Pursuing undergraduate studies in Computer Science and Engineering with strong academic standing and focus on DSA, Object-Oriented Programming, core systems, and applied software engineering.",
      coursework: [
        "Data Structures & Algorithms (DSA)",
        "Object-Oriented Programming (OOP)",
        "Python Programming",
        "Operating Systems",
        "Database Management Systems",
        "Computer Networks",
      ],
      activities: [
        "Hackathon Builder (SIH, MRDU X, KLH)",
        "LeetCode Problem Solving (200+ Solved)",
        "CI/CD & DevOps Self-Directed Projects",
      ],
    },
  ] as EducationItem[],

  achievements: [
    {
      title: "MRDU X Hackathon — Qualified for Second Round",
      category: "Hackathon",
      issuer: "MRDU X Hackathon",
      year: "2026",
      description:
        "Selected and advanced to the second round after building and presenting a working technology prototype under hackathon constraints.",
      badgeText: "Round 2 Qualifier",
    },
    {
      title: "Smart India Hackathon (SIH) Participant",
      category: "Hackathon",
      issuer: "Smart India Hackathon",
      year: "2026",
      description:
        "Built and deployed NER-LINK AI, an interactive logistics and accessibility intelligence prototype for India's North Eastern Region.",
      badgeText: "SIH Participant",
    },
    {
      title: "200+ Problems Solved on LeetCode",
      category: "Coding",
      issuer: "LeetCode (shaikshahid555)",
      year: "2025 – 2026",
      description:
        "Consistent problem-solving practice covering arrays, hashing, two pointers, binary search, trees, graphs, and dynamic programming.",
      badgeText: "200+ Solved",
    },
    {
      title: "Programming with Generative AI",
      category: "Certification",
      issuer: "NPTEL",
      year: "2025 – 2026",
      description:
        "Certified by NPTEL on applying generative AI tools, prompt engineering, and modern LLM-assisted software development workflows.",
      badgeText: "NPTEL Certified",
    },
    {
      title: "Claude Code in Action",
      category: "Certification",
      issuer: "Anthropic",
      year: "2026",
      description:
        "Completed Anthropic's Claude Code in Action certification covering agentic software engineering and terminal-assisted development.",
      badgeText: "Anthropic",
    },
    {
      title: "Introduction to Modern AI",
      category: "Certification",
      issuer: "Modern AI Certificate Program",
      year: "2025 – 2026",
      description:
        "Completed foundational training in modern artificial intelligence concepts, machine learning workflows, and practical AI use cases.",
      badgeText: "AI Certificate",
    },
    {
      title: "Introduction to Data Science",
      category: "Certification",
      issuer: "Cisco",
      year: "2025",
      description:
        "Cisco-certified introductory coursework covering data analysis pipelines, data storytelling, and foundational machine learning principles.",
      badgeText: "Cisco",
    },
    {
      title: "Networking Basics",
      category: "Certification",
      issuer: "Cisco",
      year: "2025",
      description:
        "Completed Cisco Networking Basics covering IP addressing, network protocols, routing fundamentals, and connectivity diagnostics.",
      badgeText: "Cisco",
    },
    {
      title: "Cisco Certified Network Associate (CCNA) — Networking",
      category: "Certification",
      issuer: "Cisco",
      year: "2025 – 2026",
      description:
        "Comprehensive networking credentials covering switching, routing, IP services, security fundamentals, and enterprise network architecture.",
      badgeText: "Cisco CCNA",
    },
    {
      title: "Cisco Certified Network Professional (CCNP)",
      category: "Certification",
      issuer: "Cisco",
      year: "2026",
      description:
        "Advanced enterprise networking training covering scalable routing architectures, network troubleshooting, and infrastructure automation.",
      badgeText: "Cisco CCNP",
    },
  ] as AchievementItem[],

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],
};
