import holisticPetHubShots from "../../../assets/holistic-pet-hub.jpg";

export type ProjectStatus = "Complete" | "In progress";

// Built-in illustrated covers. Set `image` on a project to use a real screenshot instead.
export type CoverArt = "terminal" | "pipeline" | "ocpp" | "mobile" | "intake";

export type Project = {
    id: string;
    name: string;
    // Where the project came from, e.g. "Personal project" or "Client project · Uptech Studio".
    // For client work this also explains why there is no source link.
    context: string;
    tagline: string;
    description: string;
    highlights: string[];
    technologies: string[];
    status?: ProjectStatus;
    featured?: boolean;
    cover: {
        art: CoverArt;
        // Accent hex used to tint the cover and detail page.
        accent: string;
        // Optional screenshot, imported from src/assets so the base path is handled.
        image?: string;
    };
    links?: {
        github?: string;
        demo?: string;
        appStore?: string;
        googlePlay?: string;
        // The client's own site. Shown as context, not as a demo of my work.
        clientSite?: string;
    };
};

// Featured projects render first and larger. Only list a project once its repo is public —
// reviewers will click through.
export const projects: Project[] = [
    {
        id: "second-wind",
        name: "Second Wind",
        context: "Product in development · built with a local repair shop",
        tagline: "An AI intake assistant that turns a customer's repair description into a priced request for shop staff",
        description:
            "A product I'm building for repair shops. Customers describe what needs fixing in a chat, the assistant asks follow-up questions, and staff receive a priced repair request ready to review. I'm designing it with a local repair shop around how they actually take in and price work.",
        highlights: [
            "Built the intake assistant: it asks follow-up questions, works out which of the shop's catalog services a repair needs, and hands staff a priced repair request.",
            "The model never sets prices. It picks services from the shop's catalog, and my pricing code calculates the estimate.",
            "Model output is structured and validated with Zod, with a correction call when an answer doesn't fit the catalog and app-side rules so a wrong model decision can't leave an outdated repair ready to send.",
            "Found and fixed model failure modes by changing the structure of its output, not just the prompt, then measured each fix with live runs and free replays of saved model responses.",
            "Analyzed the shop's existing order system to map its pricing model to the new catalog and list the cases that could produce a wrong quote.",
            "Saved chats with version checks, Supabase auth, a staff dashboard, and unit tests that use mocked models.",
        ],
        technologies: ["TypeScript", "Next.js", "Vercel AI SDK", "LLM Integration", "Zod", "Supabase", "PostgreSQL", "Vitest"],
        cover: { art: "intake", accent: "#a78bfa" },
        status: "In progress",
    },
    {
        id: "rust-reverse-proxy",
        name: "Rust Reverse Proxy",
        context: "Personal project",
        tagline: "A reverse proxy built in Rust on raw TCP, with my own HTTP parser",
        description:
            "A reverse proxy written in Rust that takes incoming HTTP requests and forwards them to backend servers. Instead of using an HTTP library, I wrote the HTTP/1.1 parsing myself on top of Tokio TCP connections.",
        highlights: [
            "Wrote an HTTP/1.1 parser from scratch that handles requests arriving in pieces, chunked bodies, and keep-alive connections.",
            "Tested the parser with unit and fuzz tests, and return proper error responses for bad or oversized requests.",
            "Handle many connections at once with async Rust and Tokio, using timeouts and size limits.",
            "Spread traffic across multiple backend servers and skip any that stop responding.",
            "Shut down cleanly by finishing in-flight requests first.",
        ],
        technologies: ["Rust", "Tokio", "TCP", "HTTP/1.1", "Docker"],
        cover: { art: "terminal", accent: "#f97316" },
        links: {
            // github: "https://github.com/18mstalberg/<repo>",
        },
    },
    {
        id: "digital-diagnostics-monitoring",
        name: "Patient Monitor Alert Detection",
        context: "Client project · Uptech Studio",
        tagline: "Automated alert detection from healthcare monitor screens, for Digital Diagnostics",
        description:
            "A system that watches patient monitor screens and flags when one shows an alert, like heart rate or blood pressure. A desktop agent captures the screens, an AWS server detects the alerts, and a real-time web dashboard shows them, all built for a HIPAA-regulated environment.",
        highlights: [
            "Independently architected and built the whole system, from the desktop agent and detection service to the dashboard and AWS infrastructure.",
            "Built a Python desktop agent that automatically captures screenshots of patient monitors and sends them to an AWS server for processing.",
            "Wrote a custom image processing and detection algorithm that spots alerts in under a second.",
            "Tracked 100+ monitors in total: 10+ at each of dozens of locations.",
            "Built a real-time Next.js dashboard hosted on AWS, with login and access control through Amazon Cognito.",
            "Worked within HIPAA requirements, using AWS services configured to protect patient health information.",
            "Day-to-day technical contact for Digital Diagnostics after kickoff: ran weekly standups, turned feedback from Slack, email, text, and calls into tickets, and demoed changes to refine the solution.",
            "Documented the system and walked their team through the dashboard, how the automated alert calls to on-site staff work, and creating users for the admin dashboard.",
        ],
        featured: true,
        technologies: ["Python", "Image Processing", "TypeScript", "Next.js", "AWS", "Amazon Cognito"],
        cover: { art: "pipeline", accent: "#2dd4bf" },
        status: "Complete",
    },
    {
        id: "evmatch-ocpp",
        name: "EVMatch Charger Integration",
        context: "Client project · Uptech Studio, then direct contract",
        tagline: "OCPP integration for EVMatch, a smart EV charging platform for apartments, homes, and businesses",
        description:
            "EVMatch provides affordable, customer-focused EV charging. I worked on the backend that communicates with chargers over the OCPP protocol, turning charger data into the values customers see and control in the EVMatch mobile app.",
        highlights: [
            "Integrated OCPP communication into the backend so charger status and charging session data reach customer-facing features.",
            "Built backend support for customers to track, start, and stop charging sessions from the mobile app.",
            "Tested against physical chargers to make sure data and commands were sent and received correctly.",
            "Troubleshot communication issues between charging hardware and the cloud backend.",
            "Sole technical contact for EVMatch: ran weekly standups and worked through issues and feedback with their team over Slack, email, and calls.",
            "After the Uptech engagement, EVMatch contracted me directly (Dec 2025 – Apr 2026) to move charger functionality from OCPI to OCPP: fixing and securing it along the way, validating it through hands-on testing with physical chargers, and documenting the setup for their team.",
        ],
        technologies: ["TypeScript", "OCPP", "OCPI", "EV Charging"],
        cover: { art: "ocpp", accent: "#34d399" },
        status: "Complete",
        links: {
            clientSite: "https://evmatch.com/",
        },
    },
    {
        id: "holistic-pet-hub",
        name: "Holistic Pet Hub",
        context: "Client project · Uptech Studio",
        tagline: "Full-stack mobile app I built solo, live on the App Store and Google Play",
        description:
            "A pet product scanner that scores how safe a product's ingredients are, with pet profiles and access to holistic pet coaches and vets. I built the whole thing on my own: the Flutter app, the Supabase backend, and paid subscriptions.",
        highlights: [
            "Sole developer, from the first build to release on the App Store and Google Play from a single Flutter codebase.",
            "Built barcode scanning that looks up products in a database of thousands of pet products and scores how safe their ingredients are.",
            "Built pet profiles (breed, age, health conditions) that personalize product recommendations.",
            "Built the backend on Supabase, using Postgres, auth, and edge functions for server-side logic.",
            "Integrated RevenueCat to run the Premium subscription and free trial across iOS and Android.",
            "Day-to-day technical contact after kickoff: ran weekly standups, turned client feedback into tickets, and helped the client set up the product content that feeds the app.",
        ],
        technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Edge Functions", "RevenueCat"],
        cover: { art: "mobile", accent: "#fbbf24", image: holisticPetHubShots },
        status: "Complete",
        links: {
            appStore: "https://apps.apple.com/app/id6547833947",
            googlePlay: "https://play.google.com/store/apps/details?id=com.holisticpethub.app",
        },
    },
];

/** Featured projects first, otherwise in the order listed above. */
export const orderedProjects = [...projects].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));

export const getProject = (id: string | undefined) => projects.find((p) => p.id === id);
