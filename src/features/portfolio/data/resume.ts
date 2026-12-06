export const objective =
    "Software engineer who works directly with clients to scope, build, and deploy full-stack applications, backend systems, and cloud infrastructure. Experienced as the day-to-day technical contact on client projects: running standups, turning feedback into working software, and documenting systems so client teams can operate them. Strong focus on system architecture and building software with long-term maintainability in mind.";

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
            "Maintained AWS and Terraform-managed Coder developer environments, configuring compute resources, environment settings, shared infrastructure components, and access controls.",
            "Diagnosed production issues across application, database, and infrastructure layers; used logs, automated testing, and code review to identify root causes and improve reliability.",
            "Led migration of Rails-rendered workflows to React and TypeScript within an Nx monorepo, improving modularity and separation between frontend and backend code.",
            "Built Rails APIs, background jobs, and PostgreSQL-backed features used for sales, customer management, operations, billing, and internal workflows.",
            "Documented technical requirements and implementation decisions, participated in architecture reviews, and collaborated with engineering teams on system improvements.",
            "Used written specifications, agentic coding tools, and MCP integrations as part of feature development and architecture reviews.",
        ],
    },
    {
        id: "uptech",
        role: "Full-Stack Software Engineer",
        company: "Uptech Studio",
        monogram: "U",
        location: "Bend, OR",
        timeframe: "Jun 2024 – Present",
        employmentNote: "Full-time through Oct 2025; part-time contract since Nov 2025",
        technologies: "TypeScript, React, Python, PostgreSQL, AWS, Terraform, Docker, Flutter, Firebase, Supabase",
        achievements: [
            "Independently architected and built a HIPAA-compliant healthcare monitoring system, integrating a Python computer-vision desktop agent, authenticated real-time dashboard, and AWS infrastructure. Monitored 100+ patient monitors across dozens of healthcare locations, detecting alerts in under one second.",
            "Served as day-to-day technical contact for client projects, and sole contact for EVMatch: ran weekly standups, turned issues and feedback from Slack, email, text, and calls into tickets, and demoed solutions to refine them with clients.",
            "Configured secure AWS networking for healthcare applications, including VPCs, subnets, VPN connectivity, security groups, private database access, and IAM policies.",
            "Designed and deployed AWS infrastructure using EC2, RDS, Lambda, S3, Terraform, and Docker; configured monitoring, secure access, and automated deployment workflows.",
            "Implemented and troubleshot OCPP integrations across charging hardware, network-connected devices, and cloud management platforms, diagnosing communication and interoperability issues. EVMatch then contracted me directly (Dec 2025 – Apr 2026) to migrate charger functionality from OCPI to OCPP.",
            "Built and launched a subscription mobile app for iOS and Android as its sole developer, including barcode scanning, AI-powered product recommendations, a catalog with thousands of items, authentication, a Supabase backend, and RevenueCat payments.",
            "Wrote client documentation and walkthroughs for the systems I delivered, covering dashboard use, automated alert calls to on-site staff, and admin user setup, so client teams could run them on their own.",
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
            "Led cloud infrastructure work for a grant-funded research project, deploying AWS EC2, S3, and RDS resources and containerized Python services.",
            "Collaborated with researchers to define infrastructure requirements and technical solutions; explained computer science concepts to students with varying technical backgrounds.",
        ],
    },
];

export type Credential = {
    kind: "degree" | "certification" | "training";
    title: string;
    issuer?: string;
    // Earned date, e.g. "Jun 2025". For in-progress entries, the target date if known.
    date?: string;
    detail?: string;
    inProgress?: boolean;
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
        kind: "certification",
        title: "Cisco Certified Network Associate (CCNA 200-301)",
        issuer: "Cisco",
        inProgress: true,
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
