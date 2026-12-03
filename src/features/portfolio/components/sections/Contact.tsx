import { useState } from "react";
import { LuArrowUpRight, LuCheck, LuCopy, LuMail, LuMapPin } from "react-icons/lu";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { profile } from "../../data/profile";
import { ButtonAnchor } from "../ui/Button";
import Reveal from "../ui/Reveal";
import { Eyebrow } from "../ui/SectionHeading";

const channels = [
    { label: "GitHub", value: `@${profile.github.handle}`, href: profile.github.url, icon: SiGithub },
    { label: "LinkedIn", value: profile.linkedin.handle, href: profile.linkedin.url, icon: SiLinkedin },
];

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <section id="contact" aria-labelledby="contact-title" className="relative py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-surface p-8 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] sm:p-12 lg:p-16">
                        {/* Glow */}
                        <div aria-hidden className="absolute -top-40 left-1/4 h-80 w-[36rem] rounded-full bg-accent/25 blur-[110px]" />
                        <div aria-hidden className="absolute -bottom-40 right-0 h-72 w-96 rounded-full bg-glow/15 blur-[110px]" />
                        <div aria-hidden className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

                        <div className="relative grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                            <div>
                                <Eyebrow>Contact</Eyebrow>
                                <h2 id="contact-title" className="mt-5 max-w-xl text-4xl font-semibold tracking-tight text-balance text-fg sm:text-5xl">
                                    Have a project or role in mind?
                                </h2>
                                <p className="mt-5 max-w-lg text-lg leading-relaxed text-fg-muted">
                                    I'd like to hear about it. Email is the fastest way to reach me.
                                </p>
                                <div className="mt-9 flex flex-wrap items-center gap-3">
                                    <ButtonAnchor href={`mailto:${profile.email}`}>
                                        <LuMail className="size-4" aria-hidden />
                                        Send an email
                                    </ButtonAnchor>
                                    <button
                                        type="button"
                                        onClick={copyEmail}
                                        className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white/[0.03] px-4 py-2.5 font-mono text-[13px] text-fg-muted transition-colors hover:border-white/25 hover:text-fg"
                                    >
                                        {profile.email}
                                        {copied ? (
                                            <LuCheck className="size-4 text-success" aria-hidden />
                                        ) : (
                                            <LuCopy className="size-4" aria-hidden />
                                        )}
                                        <span className="sr-only" aria-live="polite">
                                            {copied ? "Email copied" : "Copy email"}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            <ul className="flex flex-col gap-3">
                                {channels.map(({ label, value, href, icon: Icon }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center gap-4 rounded-2xl border border-line bg-bg/40 p-4 backdrop-blur transition-colors hover:border-line-strong hover:bg-bg/60"
                                        >
                                            <span className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-fg">
                                                <Icon className="size-[18px]" aria-hidden />
                                            </span>
                                            <span className="flex-1 leading-tight">
                                                <span className="block text-xs text-fg-subtle">{label}</span>
                                                <span className="block text-sm font-medium text-fg">{value}</span>
                                            </span>
                                            <LuArrowUpRight
                                                className="size-4 text-fg-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                                                aria-hidden
                                            />
                                        </a>
                                    </li>
                                ))}
                                <li className="flex items-center gap-4 rounded-2xl border border-line bg-bg/40 p-4 backdrop-blur">
                                    <span className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-fg">
                                        <LuMapPin className="size-[18px]" aria-hidden />
                                    </span>
                                    <span className="leading-tight">
                                        <span className="block text-xs text-fg-subtle">Based in</span>
                                        <span className="block text-sm font-medium text-fg">{profile.location}</span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Contact;
