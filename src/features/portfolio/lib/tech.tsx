import type { IconType } from "react-icons";
import {
    LuActivity,
    LuBlocks,
    LuBrainCircuit,
    LuCreditCard,
    LuDatabase,
    LuFileCode,
    LuFileSearch,
    LuFlaskConical,
    LuGauge,
    LuGitBranch,
    LuGitPullRequest,
    LuGlobe,
    LuIterationCw,
    LuLayoutTemplate,
    LuListChecks,
    LuMonitorSmartphone,
    LuNetwork,
    LuPlug,
    LuScanEye,
    LuServer,
    LuTable2,
    LuTestTubeDiagonal,
    LuWaypoints,
    LuZap,
} from "react-icons/lu";
import {
    SiAmazoncognito,
    SiAmazonwebservices,
    SiClaude,
    SiCss3,
    SiDart,
    SiDatadog,
    SiDocker,
    SiFastapi,
    SiFirebase,
    SiFlutter,
    SiGit,
    SiGithub,
    SiGithubactions,
    SiGraphql,
    SiHtml5,
    SiJavascript,
    SiKubernetes,
    SiLinux,
    SiMysql,
    SiNextdotjs,
    SiNodedotjs,
    SiNx,
    SiPostgresql,
    SiPython,
    SiReact,
    SiRuby,
    SiRubyonrails,
    SiRust,
    SiSentry,
    SiSupabase,
    SiTailwindcss,
    SiTerraform,
    SiTypescript,
    SiVitest,
} from "react-icons/si";

type TechMeta = {
    icon: IconType;
    // Brand colour, lightened where the official one disappears on a dark background.
    color: string;
    // Expansion for acronyms, shown as a tooltip.
    hint?: string;
};

const GENERIC = "#a3a9c4";

const TECH: Record<string, TechMeta> = {
    TypeScript: { icon: SiTypescript, color: "#3b8eea" },
    JavaScript: { icon: SiJavascript, color: "#f0db4f" },
    Python: { icon: SiPython, color: "#5a9fd4" },
    Ruby: { icon: SiRuby, color: "#e0413a" },
    SQL: { icon: LuDatabase, color: GENERIC },
    Rust: { icon: SiRust, color: "#e8946b" },
    Dart: { icon: SiDart, color: "#40c4ff" },
    HTML5: { icon: SiHtml5, color: "#f06529" },
    CSS3: { icon: SiCss3, color: "#4b8fe8" },
    React: { icon: SiReact, color: "#61dafb" },
    "Ruby on Rails": { icon: SiRubyonrails, color: "#e5484d" },
    "Node.js": { icon: SiNodedotjs, color: "#6cc24a" },
    FastAPI: { icon: SiFastapi, color: "#14b8a6" },
    Flutter: { icon: SiFlutter, color: "#47c5fb" },
    "Tailwind CSS": { icon: SiTailwindcss, color: "#38bdf8" },
    "REST APIs": { icon: LuWaypoints, color: GENERIC },
    "Background Jobs": { icon: LuListChecks, color: GENERIC },
    GraphQL: { icon: SiGraphql, color: "#e535ab" },
    Axum: { icon: LuServer, color: "#e8946b", hint: "Rust web framework" },
    "Next.js": { icon: SiNextdotjs, color: "#f5f5f5" },
    AWS: { icon: SiAmazonwebservices, color: "#ff9900" },
    Terraform: { icon: SiTerraform, color: "#9b6bf2" },
    Docker: { icon: SiDocker, color: "#2496ed" },
    "GitHub Actions": { icon: SiGithubactions, color: "#4c9bff" },
    "CI/CD": { icon: LuGitBranch, color: GENERIC },
    Kubernetes: { icon: SiKubernetes, color: "#4f8ff7" },
    Linux: { icon: SiLinux, color: "#f2c94c" },
    "Content Management Systems": { icon: LuLayoutTemplate, color: GENERIC },
    "Data Modeling": { icon: LuTable2, color: GENERIC },
    "Query Optimization": { icon: LuGauge, color: GENERIC },
    PostgreSQL: { icon: SiPostgresql, color: "#6b8cff" },
    MySQL: { icon: SiMysql, color: "#5d9bd1" },
    Supabase: { icon: SiSupabase, color: "#3ecf8e" },
    Firebase: { icon: SiFirebase, color: "#ffca28" },
    Git: { icon: SiGit, color: "#f05032" },
    GitHub: { icon: SiGithub, color: "#f5f5f5" },
    Agile: { icon: LuIterationCw, color: GENERIC },
    "System Design": { icon: LuBlocks, color: GENERIC },
    "Responsive Web Design": { icon: LuMonitorSmartphone, color: GENERIC },
    "Application Performance": { icon: LuGauge, color: GENERIC },
    "Automated Testing": { icon: LuFlaskConical, color: GENERIC },
    RSpec: { icon: LuTestTubeDiagonal, color: "#e0413a" },
    Vitest: { icon: SiVitest, color: "#a5d63a" },
    "Code Review": { icon: LuGitPullRequest, color: GENERIC },
    Monitoring: { icon: LuActivity, color: GENERIC },
    Sentry: { icon: SiSentry, color: "#b4a4ff" },
    Datadog: { icon: SiDatadog, color: "#a175e8" },
    MCP: { icon: LuPlug, color: GENERIC, hint: "Model Context Protocol" },
    "Claude Code": { icon: SiClaude, color: "#d97757" },
    RAG: { icon: LuFileSearch, color: GENERIC, hint: "Retrieval-augmented generation" },
    "Spec-Driven Development": { icon: LuFileCode, color: GENERIC },
    "LLM Integration": { icon: LuBrainCircuit, color: GENERIC },
    Nx: { icon: SiNx, color: "#8fa9ff" },
    "Amazon Cognito": { icon: SiAmazoncognito, color: "#ff6b81" },
    Tokio: { icon: LuZap, color: "#e8946b", hint: "Async Rust runtime" },
    TCP: { icon: LuNetwork, color: GENERIC },
    "HTTP/1.1": { icon: LuGlobe, color: GENERIC },
    OCPP: { icon: LuPlug, color: "#34d399", hint: "Open Charge Point Protocol" },
    OCPI: { icon: LuPlug, color: "#34d399", hint: "Open Charge Point Interface" },
    "EV Charging": { icon: LuZap, color: "#34d399" },
    "Image Processing": { icon: LuScanEye, color: GENERIC },
    "Edge Functions": { icon: LuZap, color: "#3ecf8e" },
    RevenueCat: { icon: LuCreditCard, color: "#f25a5a" },
};

export type Tech = TechMeta & { name: string; detail?: string };

/**
 * Looks up icon + colour for a technology. Résumé-style entries with a parenthetical list,
 * like "AWS (EC2, Lambda, S3)", return the list as `detail`. A single parenthetical, like
 * "Kubernetes (K8s)", stays in the name and is looked up by the part before it.
 */
export const getTech = (raw: string): Tech => {
    const match = raw.match(/^(.+?)\s*\((.+)\)$/);
    const base = match ? match[1] : raw;
    const isList = !!match && match[2].includes(",");
    const name = isList ? base : raw;
    const detail = isList ? match[2].split(/,\s*/).join(" · ") : undefined;
    const meta = TECH[raw] ?? TECH[base] ?? { icon: LuServer, color: GENERIC };
    return { ...meta, name, detail };
};
