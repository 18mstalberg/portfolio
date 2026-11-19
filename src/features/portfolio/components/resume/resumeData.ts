export const objective =
    "Software engineer experienced in designing and delivering full-stack applications, backend systems, and cloud infrastructure. Strong focus on system architecture, technical problem-solving, and building software with long-term maintainability in mind. Experienced in independently taking projects from initial requirements and architectural decisions through implementation and production deployment.";

export type Experience = {
    id: string;
    role: string;
    company: string;
    location: string;
    timeframe: string;
    employmentNote?: string;
    technologies?: string;
    achievements: string[];
};

export const experiences: Experience[] = [
    {
        id: "roadrunner",
        role: "Full-Stack Software Engineer",
        company: "RoadRunner",
        location: "Remote",
        timeframe: "Nov 2025 – Nov 2026",
        technologies: "TypeScript, React, Ruby on Rails, PostgreSQL, AWS, Terraform, Nx, GitHub Actions",
        achievements: [
            "Led migration of Rails-rendered workflows to React and TypeScript within an Nx monorepo, improving modularity and separation between frontend and backend code.",
            "Built Rails APIs, background jobs, and PostgreSQL-backed features used for sales, customer management, operations, billing, and internal workflows.",
            "Used written specifications, agentic coding tools, and MCP integrations as part of feature development and architecture reviews.",
            "Debugged production issues, reviewed code, wrote automated tests, and improved CI/CD workflows in GitHub Actions.",
            "Maintained AWS, Terraform, and Coder-based development infrastructure used by engineering teams.",
        ],
    },
    {
        id: "uptech",
        role: "Full-Stack Software Engineer",
        company: "Uptech Studio",
        location: "Bend, OR",
        timeframe: "Jun 2024 – Present",
        employmentNote: "Full-time through Oct 2025; contract since Nov 2025",
        technologies: "TypeScript, React, Python, PostgreSQL, AWS, Terraform, Docker, Flutter, Firebase, Supabase",
        achievements: [
            "Independently architected and built a HIPAA-compliant healthcare monitoring system, integrating a Python computer-vision desktop agent, authenticated real-time dashboard, and AWS infrastructure. Monitored 100+ patient monitors across dozens of healthcare locations, detecting alerts in under one second.",
            "Built and launched a subscription mobile app for iOS and Android as its sole developer, including barcode scanning, a product catalog with thousands of items, authentication, a Supabase backend, and RevenueCat payments.",
            "Developed production web and mobile applications, backend services, and third-party integrations for client projects.",
            "Implemented and troubleshot EV charging integrations involving OCPP, charging hardware, and cloud management platforms.",
            "Refactored legacy applications and improved PostgreSQL schemas, queries, and migrations to support complex relationships, testing, and maintainability.",
            "Deployed backend and cloud infrastructure with AWS, Terraform, and Docker; supported CI/CD, security, and production reliability.",
        ],
    },
    {
        id: "research",
        role: "Research Assistant",
        company: "Oregon State University – Cascades",
        location: "Bend, OR",
        timeframe: "Mar 2023 – Dec 2023",
        technologies: "Python, FastAPI, AWS (EC2, S3, RDS), Docker",
        achievements: [
            "Led cloud infrastructure work for a grant-funded research project, building AWS resources and containerized Python APIs.",
            "Worked with researchers to define requirements and design technical solutions.",
        ],
    },
    {
        id: "tutor",
        role: "Computer Science Tutor",
        company: "Oregon State University – Cascades",
        location: "Bend, OR",
        timeframe: "Sep 2023 – Jun 2024",
        achievements: [
            "Tutored students in introductory and advanced computer science, adapting technical explanations to different learning needs.",
        ],
    },
];

export type Education = {
    title: string;
    details?: string;
};

export const education: Education[] = [
    {
        title: "B.S., Computer Science — Oregon State University – Cascades (Bend, OR)",
        details: "Jun 2024 · GPA: 4.0",
    },
    {
        title: "AWS Certified Cloud Practitioner (CLF-C02) — Amazon Web Services",
        details: "Jun 2025",
    },
    {
        title: "HIPAA for Business Associates Training",
        details: "Feb 2025",
    },
];

export type SkillCategory = {
    title: string;
    skills: string[];
};

export const skillCategories: SkillCategory[] = [
    {
        title: "Languages",
        skills: ["TypeScript", "Python", "Ruby", "SQL", "Rust", "Dart", "HTML5", "CSS3"],
    },
    {
        title: "Frontend & Mobile",
        skills: ["React", "Next.js", "Vue", "Flutter", "Tailwind CSS"],
    },
    {
        title: "Backend & APIs",
        skills: [
            "Ruby on Rails",
            "Node.js",
            "FastAPI",
            "Axum",
            "REST APIs",
            "GraphQL",
            "Background Jobs",
            "Event-Driven Architecture",
            "OCPP",
        ],
    },
    {
        title: "Cloud & Infrastructure",
        skills: [
            "AWS (EC2, ECS, Lambda, S3, RDS, Cognito, IAM)",
            "Kubernetes",
            "Terraform",
            "Docker",
            "GitHub Actions",
            "CI/CD",
        ],
    },
    {
        title: "Databases & Platforms",
        skills: ["PostgreSQL", "MySQL", "Supabase", "Firebase"],
    },
    {
        title: "AI Engineering",
        skills: [
            "LLM Integration",
            "Retrieval-Augmented Generation (RAG)",
            "MCP",
            "Agentic Workflows",
            "Claude Code",
            "Spec-Driven Development",
        ],
    },
    {
        title: "Systems & Networking",
        skills: ["TCP/IP", "DNS", "DHCP", "HTTP/HTTPS", "Networking Fundamentals"],
    },
    {
        title: "Engineering & Tools",
        skills: [
            "Git",
            "Sentry",
            "Datadog",
            "Automated Testing (Unit & Integration)",
            "Authentication & Authorization",
            "RBAC",
            "System Design",
            "Performance Optimization",
        ],
    },
];
