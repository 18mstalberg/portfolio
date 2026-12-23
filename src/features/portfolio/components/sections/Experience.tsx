import type { IconType } from "react-icons";
import { LuAward, LuGraduationCap, LuMapPin, LuShieldCheck } from "react-icons/lu";
import { credentials, experiences, type Credential, type Experience as ExperienceItem } from "../../data/resume";
import { trackPointer } from "../../lib/pointer";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechChip from "../ui/TechChip";

const CREDENTIAL_ICONS: Record<Credential["kind"], IconType> = {
    degree: LuGraduationCap,
    certification: LuAward,
    training: LuShieldCheck,
};

const Role = ({ item }: { item: ExperienceItem }) => {
    const current = item.timeframe.includes("Present");
    const stack = item.technologies?.split(/,\s*(?![^()]*\))/) ?? [];

    return (
        <article className="relative grid gap-4 md:grid-cols-[180px_1fr] md:gap-10">
            {/* Timeline column */}
            <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2 md:pt-6">
                <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] tracking-wide ${
                        current ? "border-success/30 bg-success/10 text-success" : "border-line bg-white/[0.03] text-fg-muted"
                    }`}
                >
                    {current && <span className="size-1.5 rounded-full bg-success shadow-[0_0_8px] shadow-success" aria-hidden />}
                    {item.timeframe}
                </span>
                {item.employmentNote && <span className="text-xs leading-snug text-fg-subtle">{item.employmentNote}</span>}
            </div>

            <div onPointerMove={trackPointer} className="card spotlight rounded-2xl p-6 sm:p-8">
                <header className="flex flex-wrap items-start gap-4">
                    <span className="icon-tile size-12 shrink-0 rounded-xl text-sm font-semibold tracking-wide" aria-hidden>
                        {item.monogram}
                    </span>
                    <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-semibold tracking-tight text-fg sm:text-xl">{item.role}</h3>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-fg-muted">
                            <span className="font-medium text-fg/85">{item.company}</span>
                            <span className="text-fg-subtle" aria-hidden>·</span>
                            <span className="inline-flex items-center gap-1">
                                <LuMapPin className="size-3.5" aria-hidden />
                                {item.location}
                            </span>
                        </p>
                    </div>
                </header>

                <ul className="mt-6 space-y-3">
                    {item.achievements.map((a) => (
                        <li key={a} className="relative pl-5 text-[15px] leading-relaxed text-fg-muted">
                            <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-accent/70" />
                            {a}
                        </li>
                    ))}
                </ul>

                {stack.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5" aria-label="Technologies">
                        {stack.map((t) => (
                            <li key={t}>
                                <TechChip name={t} />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
};

const Experience = () => (
    <section id="experience" aria-labelledby="experience-title" className="relative border-t border-line bg-bg-raised/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
                <SectionHeading
                    id="experience-title"
                    eyebrow="Experience"
                    title="Where I've been building."
                    description="Product teams, client studios, IT consulting, and research work, spanning web, mobile, backend, cloud, and Microsoft 365."
                />
            </Reveal>

            <div className="relative mt-14 space-y-8 md:space-y-10">
                {/* Vertical rail on wide screens */}
                <div aria-hidden className="absolute bottom-6 left-[188px] top-6 hidden w-px bg-gradient-to-b from-accent/50 via-line to-transparent md:block" />
                {experiences.map((item, i) => (
                    <Reveal key={item.id} delay={i * 60}>
                        <Role item={item} />
                    </Reveal>
                ))}
            </div>

            <Reveal className="mt-20">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Education &amp; credentials</h3>
                <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {credentials.map((c) => {
                        const Icon = CREDENTIAL_ICONS[c.kind];
                        return (
                            <li
                                key={c.title}
                                onPointerMove={trackPointer}
                                className={`card spotlight flex gap-4 rounded-2xl p-5 ${c.inProgress ? "border-dashed!" : ""}`}
                            >
                                <span className={`icon-tile size-10 shrink-0 ${c.inProgress ? "opacity-60" : ""}`}>
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <div className="min-w-0">
                                    <p className={`font-medium leading-snug ${c.inProgress ? "text-fg/80" : "text-fg"}`}>{c.title}</p>
                                    {c.issuer && <p className="mt-1 text-sm text-fg-muted">{c.issuer}</p>}
                                    {c.inProgress ? (
                                        <p className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-fg-subtle">
                                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-amber-300">
                                                <span className="size-1.5 animate-pulse rounded-full bg-amber-300" aria-hidden />
                                                In progress
                                            </span>
                                            {c.date && <span>Expected {c.date}</span>}
                                        </p>
                                    ) : (
                                        <p className="mt-2 font-mono text-xs text-fg-subtle">
                                            {c.date}
                                            {c.detail && <span className="text-accent-soft"> · {c.detail}</span>}
                                        </p>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </Reveal>
        </div>
    </section>
);

export default Experience;
