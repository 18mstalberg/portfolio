import { LuArrowRight, LuDownload, LuMail, LuMapPin } from "react-icons/lu";
import { SiAmazonwebservices } from "react-icons/si";
import portrait from "../../../../assets/portrait.jpg";
import { heroStack, profile } from "../../data/profile";
import { getTech } from "../../lib/tech";
import { ButtonAnchor, ButtonLink } from "../ui/Button";

const CodeCard = () => (
    <div className="card w-[300px] overflow-hidden rounded-2xl bg-surface/80 backdrop-blur-xl sm:w-[330px]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-white/10" />
                <span className="size-2.5 rounded-full bg-white/10" />
                <span className="size-2.5 rounded-full bg-white/10" />
            </div>
            <span className="font-mono text-[11px] text-fg-subtle">micah.ts</span>
            <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/60" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
        </div>
        <pre className="overflow-hidden px-4 py-3.5 font-mono text-[12px] leading-[1.7] text-fg-muted">
            <code>
                <span className="text-[#e6c07b]">const</span> <span className="text-fg">engineer</span> = {"{"}
                {"\n  "}role: <span className="text-accent-soft">"Software Engineer"</span>,
                {"\n  "}focus: [<span className="text-accent-soft">"backend"</span>, <span className="text-accent-soft">"cloud"</span>, <span className="text-accent-soft">"IT"</span>],
                {"\n  "}stack: [<span className="text-accent-soft">"TS"</span>, <span className="text-accent-soft">"Rails"</span>, <span className="text-accent-soft">"Python"</span>],
                {"\n  "}admin: [<span className="text-accent-soft">"M365"</span>, <span className="text-accent-soft">"Entra ID"</span>],
                {"\n  "}ships: <span className="text-glow">"to production"</span>,
                {"\n"}
                {"}"};
            </code>
        </pre>
    </div>
);

const Portrait = () => (
    <div className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:ml-auto">
        {/* Glow + orbit ring */}
        <div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_50%,transparent),transparent)] blur-2xl" />
        <div aria-hidden className="bg-dots absolute -right-6 -top-6 size-28 opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)]" />

        <div className="relative rounded-[2rem] bg-gradient-to-b from-white/20 via-white/5 to-white/0 p-px shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-surface">
                <img
                    src={portrait}
                    alt={`Portrait of ${profile.name}`}
                    width={880}
                    height={1100}
                    fetchPriority="high"
                    className="aspect-[4/5] w-full object-cover"
                />
                {/* Fade the bottom into the page and tint toward the palette */}
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
                <div aria-hidden className="absolute inset-0 bg-accent/10 mix-blend-color" />
            </div>
        </div>

        {/* Credential badge */}
        <div className="card absolute -left-4 top-8 flex items-center gap-3 rounded-2xl bg-surface/80 px-3.5 py-2.5 backdrop-blur-xl sm:-left-10">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#ff9900]/12 text-[#ff9900]">
                <SiAmazonwebservices className="size-5" aria-hidden />
            </span>
            <span className="leading-tight">
                <span className="block text-[13px] font-medium text-fg">AWS Certified</span>
                <span className="block text-[11px] text-fg-subtle">Cloud Practitioner</span>
            </span>
        </div>

        <div className="absolute -bottom-10 -left-4 sm:-left-16">
            <CodeCard />
        </div>
    </div>
);

const Hero = () => {
    return (
        <section aria-labelledby="hero-title" className="relative pt-32 pb-16 sm:pt-40 lg:pb-20">
            <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />

            <div className="mx-auto grid max-w-6xl items-center gap-20 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
                <div className="flex flex-col items-start">
                    <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1 pl-1 pr-3.5 text-xs text-fg-muted">
                        <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-soft">
                            {profile.role}
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <LuMapPin className="size-3.5" aria-hidden />
                            {profile.location}
                        </span>
                    </div>

                    <h1
                        id="hero-title"
                        className="animate-fade-up mt-7 text-5xl font-semibold tracking-[-0.035em] text-fg [animation-delay:80ms] sm:text-6xl lg:text-7xl"
                    >
                        Hi, I'm <span className="text-gradient">{profile.firstName}</span>.
                    </h1>
                    <p className="animate-fade-up mt-4 max-w-xl text-2xl font-medium tracking-tight text-balance text-fg/90 [animation-delay:140ms] sm:text-3xl">
                        {profile.headline}
                    </p>
                    <p className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-pretty text-fg-muted [animation-delay:200ms] sm:text-lg">
                        {profile.intro}
                    </p>

                    <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3 [animation-delay:260ms]">
                        <ButtonLink to={{ pathname: "/", hash: "#projects" }}>
                            View my work
                            <LuArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </ButtonLink>
                        {profile.resumeFile ? (
                            <ButtonAnchor variant="secondary" href={`${import.meta.env.BASE_URL}${profile.resumeFile}`} download>
                                Download résumé
                                <LuDownload className="size-4" aria-hidden />
                            </ButtonAnchor>
                        ) : (
                            <ButtonAnchor variant="secondary" href={`mailto:${profile.email}`}>
                                <LuMail className="size-4" aria-hidden />
                                Email me
                            </ButtonAnchor>
                        )}
                    </div>

                    <div className="animate-fade-up mt-14 [animation-delay:320ms]">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Technologies I work with</p>
                        <ul className="mt-4 flex flex-wrap gap-2.5">
                            {heroStack.map((name) => {
                                const { icon: Icon, color } = getTech(name);
                                return (
                                    <li key={name}>
                                        <span
                                            title={name}
                                            className="card group/tech inline-flex size-11 items-center justify-center rounded-xl transition-transform duration-200 hover:-translate-y-0.5"
                                        >
                                            <Icon className="size-5 transition-transform group-hover/tech:scale-110" style={{ color }} aria-hidden />
                                            <span className="sr-only">{name}</span>
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <div className="animate-fade-up px-6 pb-12 [animation-delay:200ms] sm:px-0 lg:pb-0">
                    <Portrait />
                </div>
            </div>
        </section>
    );
};

export default Hero;
