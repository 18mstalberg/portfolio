export const objective =
    "Software engineer experienced in full-stack development, backend systems, data integration and cloud infrastructure, who also manages Microsoft 365, Entra ID, email and day-to-day IT support for businesses. Independently designed, deployed and supported production systems and worked directly with clients to define requirements, evaluate technical tradeoffs and deliver AI-enabled applications.";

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
        id: "rugged-thread",
        role: "Software & IT Consultant",
        company: "Rugged Thread",
        monogram: "RT",
        location: "Bend, OR",
        timeframe: "Oct 2026 – Present",
        employmentNote: "Part-time contract",
        technologies: "Microsoft 365, Entra ID, SharePoint, OneDrive, Microsoft Teams, Exchange Online, DNS & MX, Website Performance",
        achievements: [
            "Manage Microsoft 365 through the Admin Center and Entra ID, including user accounts and support, SharePoint, OneDrive and Microsoft Teams.",
            "Troubleshoot email delivery, configure DNS and MX records, and plan the migration from DreamHost to Exchange Online.",
            "Diagnose slow website load times and improve caching, plugins and hosting configuration.",
            "Develop software to support the company's repair workflows.",
        ],
    },
    {
        id: "roadrunner",
        role: "Full-Stack Software Engineer",
        company: "RoadRunner",
        monogram: "RR",
        location: "Remote",
        timeframe: "Nov 2025 – Nov 2026",
        technologies: "TypeScript, React, Rails, PostgreSQL, AWS, Terraform, Nx, pnpm, Webpack, GitHub Actions",
        achievements: [
            "Implemented an Nx upgrade across company projects, restructuring dependency management with pnpm and Node.js to support independent project evolution.",
            "Migrated legacy Rails/HAML workflows to React and TypeScript using Webpack and reusable frontend components.",
            "Developed REST APIs, background jobs, PostgreSQL features, and integrations for sales, customer management, billing, and operations.",
            "Diagnosed production issues, wrote RSpec and Vitest tests, and improved GitHub Actions CI/CD workflows using AI-assisted development and code review.",
            "Maintained AWS and Terraform infrastructure for Coder development environments, including reusable modules and automated provisioning.",
        ],
    },
    {
        id: "uptech",
        role: "Full-Stack Software Engineer",
        company: "Uptech Studio",
        monogram: "U",
        location: "Bend, OR",
        timeframe: "Oct 2024 – Present",
        employmentNote: "Full-time through Oct 2025; part-time contract since Nov 2025",
        technologies: "TypeScript, Next.js, React, Python, PostgreSQL, Neon, AWS, Terraform, Flutter, Clerk, Vercel, Heroku",
        achievements: [
            "Sole developer for LOMA, a contractor operations platform; own full-stack development, cloud infrastructure and production support, and advise on partner requirements.",
            "Implemented employee roles and permissions, multi-factor authentication, administrative auditing, automated email notifications, and supporting PostgreSQL migrations.",
            "Participated in client discovery, defined requirements, recommended architecture, evaluated feasibility and estimated effort; conducted demos and supported production rollouts.",
            "Day-to-day technical contact for clients: ran standups, triaged issues over Slack, Microsoft Teams and email, provided status and root-cause updates, and wrote documentation and training materials for client teams.",
            "Built spreadsheet import and normalization scripts processing hundreds of records per batch for franchise organizations; validated records and coordinated corrections with clients.",
            "Independently built, deployed and supported a HIPAA-compliant healthcare alarm monitoring system using screenshot-based computer vision, custom APIs and a real-time dashboard; sub-second detection across 100+ monitors.",
            "Sole developer of a launched subscription mobile app serving paying customers, with AI-generated product guidance personalized to pet profiles, barcode scanning, a catalog of thousands of products and payments.",
            "Designed secure AWS infrastructure with Terraform, VPC networking, security groups, VPN access, private database access and IAM; automated deployments and configured monitoring.",
            "Integrated EV charging hardware with cloud management platforms using OCPP and diagnosed communication failures; later contracted directly by EVMatch to migrate charger functionality from OCPI to OCPP.",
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
            "Led cloud infrastructure work for an FFAR- and Kroger-funded food waste research project, provisioning AWS resources and deploying containerized Python APIs.",
            "Worked with researchers to define requirements and design technical solutions; tutored students in computer science.",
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
        skills: ["React", "Next.js", "Node.js", "Ruby on Rails", "FastAPI", "Flutter", "Tailwind CSS", "REST APIs", "GraphQL", "Axum", "Background Jobs"],
    },
    {
        title: "Cloud & Infrastructure",
        skills: ["AWS (EC2, Lambda, S3, RDS, Cognito, IAM, VPC, CloudWatch, ECS)", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "CI/CD", "Vercel", "Heroku", "Linux"],
    },
    {
        title: "IT & Systems",
        skills: ["Microsoft 365 (Admin Center, Entra ID, SharePoint, OneDrive, Teams, Exchange Online)", "Google Workspace", "Windows", "macOS", "DNS & MX", "VPNs", "Wireshark", "CCNA Lab (TCP/IP, DHCP, VLANs, Routing)", "User Support", "Troubleshooting"],
    },
    {
        title: "Databases & Platforms",
        skills: ["PostgreSQL", "Neon", "MySQL", "Supabase", "Firebase", "Clerk", "Data Modeling", "Query Optimization", "Data Transformation", "Validation"],
    },
    {
        title: "Engineering Practices & Tools",
        skills: ["Git", "Nx", "pnpm", "System Design", "RBAC", "MFA", "Automated Testing", "RSpec", "Vitest", "Sentry", "Datadog", "LLM Integration", "MCP", "RAG", "Claude Code"],
    },
];
