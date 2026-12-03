export const objective =
    "Software engineer experienced in designing and delivering full-stack applications, backend systems, and cloud infrastructure. Strong focus on system architecture, technical problem-solving, and building software with long-term maintainability in mind. Experienced in independently taking projects from initial requirements and architectural decisions through implementation and production deployment.";

export type Experience = {
    id: string;
    role: string;
    company: string;
    // Short mark shown in the company tile until real logos are added.
    monogram: string;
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
        monogram: "RR",
        location: "Remote",
        timeframe: "Nov 2025 – Nov 2026",
        technologies: "TypeScript, React, Ruby on Rails, PostgreSQL, AWS, Terraform, Nx, GitHub Actions",
        achievements: [
            "Led migration of Rails-rendered workflows to React and TypeScript within an Nx monorepo, building reusable UI components and improving frontend maintainability.",
            "Built and maintained REST APIs, background jobs, and PostgreSQL-backed features supporting sales, customer management, operations, billing, and internal workflows.",
            "Used written specifications, agentic coding tools, and MCP integrations as part of feature development and architecture reviews.",
            "Investigated and resolved production issues using logs and monitoring, reviewed code, wrote RSpec and Vitest tests, and improved CI/CD workflows in GitHub Actions.",
            "Maintained AWS, Terraform, and Coder-based development infrastructure used by engineering teams.",
        ],
    },
    {
        id: "uptech",
        role: "Full-Stack Software Engineer",
        company: "Uptech Studio",
        monogram: "U",
        location: "Bend, OR",
        timeframe: "Jun 2024 – Present",
        employmentNote: "Full-time through Oct 2025; contract since Nov 2025",
        technologies: "TypeScript, React, Python, PostgreSQL, AWS, Terraform, Docker, Flutter, Firebase, Supabase",
        achievements: [
            "Independently architected and built a HIPAA-compliant healthcare monitoring system, integrating a Python computer-vision desktop agent, authenticated real-time dashboard, and AWS infrastructure. Monitored 100+ patient monitors across dozens of healthcare locations, detecting alerts in under one second.",
            "Built and launched a subscription mobile app for iOS and Android as its sole developer, including barcode scanning, AI-powered product recommendations, a catalog with thousands of items, authentication, a Supabase backend, and RevenueCat payments.",
            "Worked directly with clients to define requirements and build and launch web and mobile features and backend services.",
            "Implemented and troubleshot EV charging integrations involving OCPP, charging hardware, and cloud management platforms.",
            "Refactored legacy applications and optimized PostgreSQL schemas, queries, and migrations to improve application performance, data integrity, and maintainability.",
            "Deployed backend services and AWS infrastructure using Terraform and Docker, supporting automated deployments, application monitoring, and production reliability.",
        ],
    },
    {
        id: "osu-cascades",
        role: "Research Assistant & Computer Science Tutor",
        company: "Oregon State University – Cascades",
        monogram: "OSU",
        location: "Bend, OR",
        timeframe: "Sep 2023 – Jun 2024",
        technologies: "Python, FastAPI, AWS (EC2, S3, RDS), Docker",
        achievements: [
            "Led cloud infrastructure work for a grant-funded research project, building AWS resources and containerized Python APIs.",
            "Worked with researchers to define requirements and design technical solutions; tutored students in introductory and advanced computer science.",
        ],
    },
];

export type Credential = {
    kind: "degree" | "certification" | "training";
    title: string;
    issuer?: string;
    date: string;
    detail?: string;
};

export const credentials: Credential[] = [
    {
        kind: "degree",
        title: "B.S., Computer Science, Minor in Mathematics",
        issuer: "Oregon State University – Cascades, Bend, OR",
        date: "Jun 2024",
        detail: "GPA 4.0",
    },
    {
        kind: "certification",
        title: "AWS Certified Cloud Practitioner (CLF-C02)",
        issuer: "Amazon Web Services",
        date: "Jun 2025",
    },
    {
        kind: "training",
        title: "HIPAA for Business Associates Training",
        date: "Feb 2025",
    },
];

export type SkillCategory = {
    title: string;
    // Names as written on the résumé. A parenthetical list like "AWS (EC2, Lambda, …)" renders
    // as a detail block; a single parenthetical like "Kubernetes (K8s)" stays part of the name.
    skills: string[];
};

export const skillCategories: SkillCategory[] = [
    {
        title: "Languages",
        skills: ["TypeScript", "JavaScript", "Python", "Ruby", "SQL", "Rust", "Dart", "HTML5", "CSS3"],
    },
    {
        title: "Frameworks & APIs",
        skills: [
            "React",
            "Next.js",
            "Node.js",
            "Ruby on Rails",
            "FastAPI",
            "Flutter",
            "Tailwind CSS",
            "REST APIs",
            "GraphQL",
            "Axum",
            "Background Jobs",
        ],
    },
    {
        title: "Cloud & Infrastructure",
        skills: [
            "AWS (EC2, Lambda, S3, RDS, Cognito, IAM, VPC, CloudWatch, ECS)",
            "Docker",
            "Kubernetes (K8s)",
            "Terraform",
            "GitHub Actions",
            "CI/CD",
            "Linux",
        ],
    },
    {
        title: "Databases & Platforms",
        skills: [
            "PostgreSQL",
            "MySQL",
            "Supabase",
            "Firebase",
            "Content Management Systems (CMS)",
            "Data Modeling",
            "Query Optimization",
        ],
    },
    {
        title: "Engineering Practices & Tools",
        skills: [
            "Git",
            "GitHub",
            "Nx",
            "Agile",
            "System Design",
            "Automated Testing",
            "RSpec",
            "Vitest",
            "Sentry",
            "Datadog",
            "LLM Integration",
            "MCP",
            "RAG",
            "Claude Code",
            "Spec-Driven Development",
        ],
    },
];
