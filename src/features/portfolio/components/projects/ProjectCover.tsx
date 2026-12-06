import type { CSSProperties, ReactNode } from "react";
import { LuArrowRight, LuBolt, LuLayoutDashboard, LuLock, LuMonitor, LuPawPrint, LuReceipt, LuScanBarcode } from "react-icons/lu";
import { SiAmazonwebservices } from "react-icons/si";
import type { Project } from "../../data/projects";

/*
 * Illustrated covers for projects without shareable screenshots (client work, CLI tools).
 * Drawn in markup so they stay crisp and match the palette, and labelled as illustrations.
 * Everything inside sizes with container-query units (cqw), so one cover scales
 * from a small card thumbnail to the full-width case-study header.
 */

const Window = ({ title, children, className }: { title: string; children: ReactNode; className?: string }) => (
    <div
        className={`absolute overflow-hidden rounded-[1.6cqw] border border-white/10 bg-bg-raised/90 shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.8)] backdrop-blur ${className ?? ""}`}
    >
        <div className="flex items-center gap-[0.9cqw] border-b border-white/[0.07] px-[2cqw] py-[1.3cqw]">
            <span className="size-[1.1cqw] rounded-full bg-white/15" />
            <span className="size-[1.1cqw] rounded-full bg-white/15" />
            <span className="size-[1.1cqw] rounded-full bg-white/15" />
            <span className="ml-[1.5cqw] font-mono text-[1.6cqw] text-white/40">{title}</span>
        </div>
        {children}
    </div>
);

const TerminalArt = () => {
    const rows = [
        { m: "GET", p: "/api/orders", s: "200", u: "upstream-a", t: "2ms" },
        { m: "POST", p: "/api/checkout", s: "201", u: "upstream-b", t: "4ms" },
        { m: "GET", p: "/api/users/42", s: "200", u: "upstream-a", t: "1ms" },
        { m: "GET", p: "/health", s: "200", u: "upstream-b", t: "1ms" },
    ];
    return (
        <Window title="reverse-proxy — cargo run" className="inset-x-[7%] top-[13%] -bottom-[6%]">
            <div className="space-y-[0.9cqw] p-[2.4cqw] font-mono text-[1.75cqw] leading-relaxed">
                <p className="text-white/40">
                    <span className="text-[var(--accent)]">❯</span> cargo run --release
                </p>
                <p className="text-white/55">
                    listening on <span className="text-white/85">0.0.0.0:8080</span> · 3 upstreams
                </p>
                {rows.map((r) => (
                    <p key={r.p} className="flex gap-[1.6cqw] text-white/55">
                        <span className="w-[6cqw] text-[var(--accent)]">{r.m}</span>
                        <span className="flex-1 text-white/80">{r.p}</span>
                        <span className="text-emerald-400">{r.s}</span>
                        <span className="hidden w-[13cqw] @[360px]:inline">{r.u}</span>
                        <span className="w-[5cqw] text-right">{r.t}</span>
                    </p>
                ))}
                <p className="text-rose-400/90">✕ upstream-c failed health check · removed from pool</p>
                <p className="text-white/40">
                    <span className="text-[var(--accent)]">❯</span> <span className="inline-block h-[2cqw] w-[1cqw] translate-y-[0.3cqw] animate-pulse bg-white/60" />
                </p>
            </div>
        </Window>
    );
};

const ECG = ({ alert }: { alert?: boolean }) => (
    <svg viewBox="0 0 120 30" className="h-[5cqw] w-full" preserveAspectRatio="none" aria-hidden>
        <path
            d="M0 18 H14 L17 14 L20 18 H28 L31 22 L34 3 L37 27 L40 18 H52 L55 14 L59 18 H74 L77 14 L80 18 H88 L91 22 L94 3 L97 27 L100 18 H112 L115 14 L118 18 H120"
            fill="none"
            stroke={alert ? "#fb7185" : "var(--accent)"}
            strokeWidth="1.6"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);

const Stage = ({ icon, title, sub, children }: { icon: ReactNode; title: string; sub: string; children: ReactNode }) => (
    <div className="flex w-[25.5cqw] shrink-0 flex-col rounded-[1.6cqw] border border-white/10 bg-bg-raised/90 p-[1.6cqw] shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.8)]">
        <div className="flex items-center gap-[1cqw]">
            <span className="inline-flex size-[3.6cqw] items-center justify-center rounded-[0.9cqw] bg-[var(--accent)]/15 text-[var(--accent)]">
                {icon}
            </span>
            <span className="leading-tight">
                <span className="block text-[1.7cqw] font-semibold text-white/90">{title}</span>
                <span className="block font-mono text-[1.25cqw] text-white/40">{sub}</span>
            </span>
        </div>
        <div className="mt-[1.6cqw]">{children}</div>
    </div>
);

const Connector = ({ label }: { label: string }) => (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-[0.6cqw] px-[0.6cqw]">
        <span className="whitespace-nowrap font-mono text-[1.1cqw] text-white/35">{label}</span>
        <div className="relative h-px w-full bg-gradient-to-r from-white/10 via-[var(--accent)] to-white/10">
            <LuArrowRight className="absolute -right-[0.4cqw] top-1/2 size-[1.8cqw] -translate-y-1/2 text-[var(--accent)]" aria-hidden />
        </div>
    </div>
);

/** DDI system: desktop agent captures monitor screens → AWS detection → live dashboard. */
const PipelineArt = () => (
    <>
        <div className="absolute inset-x-[5%] top-[12%] bottom-[17%] flex items-center">
            <Stage icon={<LuMonitor className="size-[2cqw]" />} title="Desktop agent" sub="Python · capture">
                <div className="grid grid-cols-2 gap-[0.8cqw]">
                    {["01", "02", "03", "04"].map((id) => {
                        const alert = id === "03";
                        return (
                            <div
                                key={id}
                                className={`rounded-[0.7cqw] border px-[0.8cqw] py-[0.6cqw] ${
                                    alert ? "border-rose-400/40 bg-rose-400/[0.07]" : "border-white/[0.07] bg-white/[0.02]"
                                }`}
                            >
                                <span className="block font-mono text-[1cqw] text-white/40">MON-{id}</span>
                                <ECG alert={alert} />
                            </div>
                        );
                    })}
                </div>
            </Stage>

            <Connector label="screenshots" />

            <Stage icon={<SiAmazonwebservices className="size-[2.2cqw]" />} title="Detection service" sub="AWS · image processing">
                <div className="relative rounded-[0.9cqw] border border-white/[0.07] bg-white/[0.02] p-[1cqw]">
                    <span className="block font-mono text-[1cqw] text-white/40">MON-03</span>
                    <ECG alert />
                    {/* Detection box around the alert region */}
                    <span className="absolute inset-x-[38%] bottom-[0.5cqw] top-[1.6cqw] rounded-[0.4cqw] border border-dashed border-rose-300" />
                </div>
                <div className="mt-[1.2cqw] flex items-center justify-between font-mono text-[1.25cqw]">
                    <span className="text-rose-300">alert detected</span>
                    <span className="rounded-[0.5cqw] bg-[var(--accent)]/15 px-[0.8cqw] py-[0.15cqw] text-[var(--accent)]">&lt;1s</span>
                </div>
            </Stage>

            <Connector label="real-time" />

            <Stage icon={<LuLayoutDashboard className="size-[2cqw]" />} title="Live dashboard" sub="Next.js · Cognito">
                <ul className="divide-y divide-white/[0.06] text-[1.25cqw]">
                    {[
                        ["Location A · MON-03", true],
                        ["Location A · MON-01", false],
                        ["Location B · MON-07", false],
                    ].map(([label, alert]) => (
                        <li key={label as string} className="flex items-center justify-between py-[0.75cqw]">
                            <span className="text-white/70">{label}</span>
                            <span className={`size-[1cqw] rounded-full ${alert ? "bg-rose-400 shadow-[0_0_1cqw] shadow-rose-400" : "bg-emerald-400/70"}`} />
                        </li>
                    ))}
                </ul>
                <p className="mt-[0.8cqw] flex items-center gap-[0.6cqw] font-mono text-[1.1cqw] text-white/40">
                    <LuLock className="size-[1.2cqw]" /> signed in · access control
                </p>
            </Stage>
        </div>
        <div className="absolute inset-x-0 bottom-[7%] flex justify-center">
            <span className="rounded-full border border-white/10 bg-bg-raised/80 px-[1.6cqw] py-[0.5cqw] font-mono text-[1.25cqw] text-white/45">
                HIPAA-regulated environment · AWS
            </span>
        </div>
    </>
);

// Charger ↔ backend traffic, using real OCPP 1.6 message names. CP = charge point, CS = central system.
const OCPP_LOG = [
    { t: "14:02:07", from: "cp", action: "BootNotification", result: "Accepted" },
    { t: "14:02:07", from: "cp", action: "StatusNotification", result: "Available" },
    { t: "14:05:31", from: "cs", action: "RemoteStartTransaction", result: "Accepted" },
    { t: "14:05:32", from: "cp", action: "StartTransaction", result: "txId 4821" },
    { t: "14:05:33", from: "cp", action: "StatusNotification", result: "Charging" },
    { t: "14:20:32", from: "cp", action: "MeterValues", result: "14.2 kWh" },
    { t: "14:48:10", from: "cs", action: "RemoteStopTransaction", result: "Accepted" },
] as const;

const OcppArt = () => (
    <Window title="ocpp — charger ↔ backend" className="inset-x-[7%] top-[13%] -bottom-[6%]">
        <div className="flex items-center gap-[1.6cqw] px-[2.4cqw] pt-[2.2cqw] text-[1.6cqw]">
            <span className="flex items-center gap-[0.8cqw] rounded-[0.9cqw] border border-white/10 bg-white/[0.03] px-[1.2cqw] py-[0.6cqw] text-white/80">
                <LuBolt className="size-[1.9cqw] text-[var(--accent)]" aria-hidden />
                charger-01
            </span>
            <span className="relative flex-1 border-t border-dashed border-white/15">
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bg-raised px-[1cqw] font-mono text-[1.3cqw] text-white/40">
                    WebSocket · OCPP
                </span>
            </span>
            <span className="flex items-center gap-[0.8cqw] rounded-[0.9cqw] border border-white/10 bg-white/[0.03] px-[1.2cqw] py-[0.6cqw] text-white/80">
                <span className="size-[1cqw] animate-pulse rounded-full bg-[var(--accent)]" />
                backend
            </span>
        </div>
        <div className="mt-[1.6cqw] divide-y divide-white/[0.05] px-[2.4cqw] font-mono text-[1.6cqw]">
            {OCPP_LOG.map((row) => (
                <p key={row.action + row.t} className="flex items-center gap-[1.6cqw] py-[1.05cqw]">
                    <span className="text-white/30">{row.t}</span>
                    <span className={`w-[7cqw] ${row.from === "cp" ? "text-[var(--accent)]" : "text-sky-300/80"}`}>
                        {row.from === "cp" ? "CP → CS" : "CP ← CS"}
                    </span>
                    <span className="flex-1 text-white/85">{row.action}</span>
                    <span className="rounded-[0.6cqw] bg-white/[0.05] px-[0.9cqw] py-[0.2cqw] text-white/55">{row.result}</span>
                </p>
            ))}
        </div>
    </Window>
);

const MobileArt = () => (
    <>
        <div className="absolute left-1/2 top-[10%] aspect-[9/18.5] w-[30%] -translate-x-1/2 rounded-[4cqw] border border-white/15 bg-bg-raised p-[1cqw] shadow-[0_4cqw_8cqw_-2cqw_rgb(0_0_0/0.85)]">
            <div className="flex h-full flex-col overflow-hidden rounded-[3.2cqw] bg-gradient-to-b from-surface-2 to-bg-raised px-[2cqw] pt-[2.4cqw]">
                <div className="mx-auto h-[1.2cqw] w-[9cqw] rounded-full bg-black/60" />
                <p className="mt-[2cqw] flex items-center gap-[0.8cqw] text-[1.8cqw] font-semibold text-white/90">
                    <LuScanBarcode className="size-[2.2cqw] text-[var(--accent)]" aria-hidden />
                    Scan a product
                </p>
                <div className="relative mt-[2cqw] flex aspect-[4/3] items-center justify-center rounded-[1.6cqw] border border-[var(--accent)]/40 bg-white/[0.03]">
                    <div className="flex h-[50%] items-stretch gap-[0.35cqw]">
                        {[2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2].map((w, i) => (
                            <span key={i} className="bg-white/70" style={{ width: `${w * 0.28}cqw` }} />
                        ))}
                    </div>
                    <span className="absolute inset-x-[8%] top-1/2 h-px bg-[var(--accent)] shadow-[0_0_1.4cqw_0.3cqw_var(--accent)]" />
                </div>
                <div className="mt-[2cqw] rounded-[1.4cqw] border border-white/[0.07] bg-white/[0.03] p-[1.6cqw]">
                    <p className="text-[1.3cqw] text-white/45">Ingredient score</p>
                    <p className="mt-[0.3cqw] flex items-baseline gap-[0.8cqw]">
                        <span className="text-[3.4cqw] font-semibold leading-none text-white">92</span>
                        <span className="rounded-full bg-emerald-400/15 px-[0.9cqw] text-[1.3cqw] text-emerald-300">Great</span>
                    </p>
                </div>
            </div>
        </div>
        <div className="absolute left-[12%] top-[36%] flex items-center gap-[1.2cqw] rounded-[1.6cqw] border border-white/10 bg-bg-raised/90 px-[1.8cqw] py-[1.4cqw] shadow-[0_2cqw_4cqw_-1cqw_rgb(0_0_0/0.8)]">
            <LuPawPrint className="size-[2.6cqw] text-[var(--accent)]" aria-hidden />
            <span className="text-[1.6cqw] leading-tight text-white/80">
                Pet profile
                <span className="block text-[1.3cqw] text-white/45">Personalized picks</span>
            </span>
        </div>
        <div className="absolute right-[12%] top-[58%] rounded-[1.6cqw] border border-white/10 bg-bg-raised/90 px-[1.8cqw] py-[1.4cqw] font-mono text-[1.4cqw] text-white/60 shadow-[0_2cqw_4cqw_-1cqw_rgb(0_0_0/0.8)]">
            iOS · Android
        </div>
    </>
);

/** Second Wind: a customer chat on the left, the priced repair request it produces on the right. */
const IntakeArt = () => (
    <>
        <Window title="intake — customer chat" className="left-[6%] top-[12%] -bottom-[6%] w-[52%]">
            <div className="space-y-[1.4cqw] p-[2cqw] text-[1.5cqw] leading-snug">
                <p className="ml-auto w-fit max-w-[85%] rounded-[1.2cqw] rounded-br-[0.3cqw] bg-[var(--accent)]/20 px-[1.4cqw] py-[0.9cqw] text-white/85">
                    The hip-belt buckle on my backpack snapped
                </p>
                <p className="w-fit max-w-[85%] rounded-[1.2cqw] rounded-bl-[0.3cqw] bg-white/[0.06] px-[1.4cqw] py-[0.9cqw] text-white/70">
                    I can help. Is the strap itself damaged, or just the buckle?
                </p>
                <p className="ml-auto w-fit max-w-[85%] rounded-[1.2cqw] rounded-br-[0.3cqw] bg-[var(--accent)]/20 px-[1.4cqw] py-[0.9cqw] text-white/85">
                    Just the buckle
                </p>
                <p className="w-fit max-w-[85%] rounded-[1.2cqw] rounded-bl-[0.3cqw] bg-white/[0.06] px-[1.4cqw] py-[0.9cqw] text-white/70">
                    Got it. Will you drop it off or ship it in?
                </p>
            </div>
        </Window>
        <div className="absolute right-[6%] top-[24%] w-[34%] rounded-[1.6cqw] border border-white/10 bg-bg-raised/90 p-[1.8cqw] shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.8)]">
            <p className="flex items-center gap-[0.8cqw] text-[1.6cqw] font-semibold text-white/90">
                <LuReceipt className="size-[2cqw] text-[var(--accent)]" />
                Repair request
            </p>
            <ul className="mt-[1.4cqw] divide-y divide-white/[0.06] font-mono text-[1.25cqw]">
                <li className="flex justify-between py-[0.7cqw] text-white/70">
                    <span>Replace buckle</span>
                    <span className="text-white/85">$18–24</span>
                </li>
                <li className="flex justify-between py-[0.7cqw] text-white/40">
                    <span>Handoff</span>
                    <span className="text-amber-300/80">asking…</span>
                </li>
            </ul>
            <p className="mt-[1.2cqw] rounded-[0.6cqw] bg-[var(--accent)]/15 px-[1cqw] py-[0.4cqw] text-center font-mono text-[1.1cqw] text-[var(--accent)]">
                priced from shop catalog
            </p>
        </div>
    </>
);

const ART = {
    terminal: TerminalArt,
    pipeline: PipelineArt,
    ocpp: OcppArt,
    mobile: MobileArt,
    intake: IntakeArt,
};

type ProjectCoverProps = {
    project: Project;
    className?: string;
    // Show a screenshot at its own aspect ratio instead of cropping it to the container.
    natural?: boolean;
};

const ProjectCover = ({ project, className, natural = false }: ProjectCoverProps) => {
    const { art, accent, image } = project.cover;
    const Art = ART[art];

    return (
        <div
            className={`@container relative overflow-hidden bg-surface ${className ?? ""}`}
            style={{ "--accent": accent } as CSSProperties}
        >
            {image ? (
                <img
                    src={image}
                    alt={`${project.name} screenshots`}
                    className={natural ? "block h-auto w-full" : "absolute inset-0 size-full object-cover object-left-top"}
                    loading="lazy"
                />
            ) : (
                <>
                    <div
                        aria-hidden
                        className="absolute inset-0"
                        style={{
                            background: `radial-gradient(70% 80% at 50% 0%, color-mix(in oklab, ${accent} 28%, transparent), transparent 70%), radial-gradient(50% 60% at 100% 100%, color-mix(in oklab, var(--color-glow) 14%, transparent), transparent 70%)`,
                        }}
                    />
                    <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                    <div aria-hidden>
                        <Art />
                    </div>
                    {/* Makes clear this is a drawing, not a product screenshot */}
                    <span className="absolute right-3 top-3 rounded-md border border-white/10 bg-bg/60 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle backdrop-blur">
                        Illustration
                    </span>
                </>
            )}
            <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]" />
        </div>
    );
};

export default ProjectCover;
