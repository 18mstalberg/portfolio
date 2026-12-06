import type { IconType } from "react-icons";
import { LuCalendarRange, LuGraduationCap } from "react-icons/lu";
import { stats, type Stat } from "../../data/profile";
import { objective } from "../../data/resume";
import { trackPointer } from "../../lib/pointer";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const STAT_ICONS: Record<Stat["icon"], IconType> = {
    calendar: LuCalendarRange,
    graduation: LuGraduationCap,
};

const principles = [
    { title: "Close to the customer", body: "Requirements from the people using the software, not a ticket passed through three hands." },
    { title: "Architecture first", body: "Decisions about data, boundaries, and infrastructure made up front, not patched in later." },
    { title: "Built to be handed off", body: "Tested code and clear documentation, so clients and the next engineer can run what I build." },
];

const About = () => (
    <section id="about" aria-labelledby="about-title" className="relative py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <Reveal className="flex flex-col gap-8">
                <SectionHeading id="about-title" eyebrow="About" title="Software designed for the long run." description={objective} />
                <ul className="divide-y divide-line border-y border-line">
                    {principles.map((p, i) => (
                        <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-x-2 py-4 sm:grid-cols-[2.5rem_11rem_1fr]">
                            <span className="pt-0.5 font-mono text-xs text-accent-soft">0{i + 1}</span>
                            <h3 className="text-sm font-semibold text-fg">{p.title}</h3>
                            <p className="col-start-2 mt-1 text-sm leading-relaxed text-fg-muted sm:col-start-3 sm:mt-0">{p.body}</p>
                        </li>
                    ))}
                </ul>
            </Reveal>

            <Reveal delay={120} className="self-center">
                <ul className="grid grid-cols-2 gap-3 sm:gap-4">
                    {stats.map((stat) => {
                        const Icon = STAT_ICONS[stat.icon];
                        return (
                            <li
                                key={stat.label}
                                onPointerMove={trackPointer}
                                className="card spotlight flex flex-col gap-5 rounded-2xl p-5 sm:p-6"
                            >
                                <span className="icon-tile size-10">
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <div>
                                    <p className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{stat.value}</p>
                                    <p className="mt-1.5 text-sm leading-snug text-fg-muted">{stat.label}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </Reveal>
        </div>
    </section>
);

export default About;
