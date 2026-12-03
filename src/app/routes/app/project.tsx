import type { CSSProperties } from "react";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuCheck, LuExternalLink } from "react-icons/lu";
import { SiApple, SiGithub, SiGoogleplay } from "react-icons/si";
import { Link, useParams } from "react-router";
import ProjectCover from "../../../features/portfolio/components/projects/ProjectCover";
import { ButtonAnchor, ButtonLink } from "../../../features/portfolio/components/ui/Button";
import { Eyebrow } from "../../../features/portfolio/components/ui/SectionHeading";
import TechChip from "../../../features/portfolio/components/ui/TechChip";
import { getProject, orderedProjects } from "../../../features/portfolio/data/projects";

const NotFound = () => (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-fg">That project doesn't exist.</h1>
        <p className="mt-3 text-fg-muted">It may have been renamed or removed.</p>
        <ButtonLink to={{ pathname: "/", hash: "#projects" }} className="mt-8">
            <LuArrowLeft className="size-4" aria-hidden />
            Back to projects
        </ButtonLink>
    </main>
);

const ProjectRoute = () => {
    const { projectId } = useParams();
    const project = getProject(projectId);

    if (!project) return <NotFound />;

    const idx = orderedProjects.findIndex((p) => p.id === project.id);
    const next = orderedProjects[(idx + 1) % orderedProjects.length];
    const { github, demo, appStore, googlePlay } = project.links ?? {};
    const links = [
        github && { href: github, label: "Source code", icon: SiGithub },
        demo && { href: demo, label: "Live demo", icon: LuExternalLink },
        appStore && { href: appStore, label: "App Store", icon: SiApple },
        googlePlay && { href: googlePlay, label: "Google Play", icon: SiGoogleplay },
    ].filter((l) => !!l);

    return (
        <main className="pt-28 pb-24 sm:pt-36" style={{ "--project-accent": project.cover.accent } as CSSProperties}>
            <title>{`${project.name} · Micah Stalberg`}</title>
            <article className="mx-auto max-w-6xl px-5 sm:px-8">
                <Link
                    to={{ pathname: "/", hash: "#projects" }}
                    className="group inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
                >
                    <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
                    All projects
                </Link>

                <header className="animate-fade-up mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Eyebrow>{project.context}</Eyebrow>
                            {project.status && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-fg-muted">
                                    <span
                                        className={`size-1.5 rounded-full ${project.status === "Complete" ? "bg-success" : "bg-amber-400"}`}
                                        aria-hidden
                                    />
                                    {project.status}
                                </span>
                            )}
                        </div>
                        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-balance text-fg sm:text-5xl lg:text-6xl">
                            {project.name}
                        </h1>
                        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-fg-muted sm:text-xl">{project.tagline}</p>
                    </div>
                    {links.length > 0 && (
                        <div className="flex flex-wrap gap-3">
                            {links.map(({ href, label, icon: Icon }, i) => (
                                <ButtonAnchor key={label} href={href} target="_blank" rel="noopener noreferrer" variant={i === 0 ? "primary" : "secondary"}>
                                    <Icon className="size-4" aria-hidden />
                                    {label}
                                </ButtonAnchor>
                            ))}
                        </div>
                    )}
                </header>

                <div className="animate-fade-up mt-12 overflow-hidden rounded-3xl border border-line-strong shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)] [animation-delay:120ms]">
                    {project.cover.image ? (
                        <ProjectCover project={project} natural />
                    ) : (
                        <ProjectCover project={project} className="aspect-[16/9]" />
                    )}
                </div>

                <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
                    <div className="space-y-14">
                        <section aria-labelledby="overview">
                            <h2 id="overview" className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">
                                Overview
                            </h2>
                            <p className="mt-4 text-lg leading-relaxed text-pretty text-fg/90">{project.description}</p>
                        </section>

                        <section aria-labelledby="built">
                            <h2 id="built" className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">
                                What I built
                            </h2>
                            <ul className="mt-5 space-y-3">
                                {project.highlights.map((h) => (
                                    <li key={h} className="card flex gap-4 rounded-2xl p-5">
                                        <span
                                            className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-lg"
                                            style={{
                                                background: "color-mix(in oklab, var(--project-accent) 16%, transparent)",
                                                color: "var(--project-accent)",
                                            }}
                                        >
                                            <LuCheck className="size-3.5" aria-hidden />
                                        </span>
                                        <span className="leading-relaxed text-fg-muted">{h}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    <aside className="lg:sticky lg:top-28 lg:self-start">
                        <div className="card rounded-2xl p-6">
                            <dl className="space-y-5 text-sm">
                                <div>
                                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Context</dt>
                                    <dd className="mt-1.5 text-fg">{project.context}</dd>
                                </div>
                                {project.links?.clientSite && (
                                    <div>
                                        <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Client</dt>
                                        <dd className="mt-1.5">
                                            <a
                                                href={project.links.clientSite}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group inline-flex items-center gap-1.5 text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent-soft"
                                            >
                                                {new URL(project.links.clientSite).hostname.replace(/^www\./, "")}
                                                <LuArrowUpRight
                                                    className="size-3.5 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                    aria-hidden
                                                />
                                            </a>
                                            <p className="mt-1 text-xs text-fg-subtle">Company website, not built by me</p>
                                        </dd>
                                    </div>
                                )}
                                {project.status && (
                                    <div>
                                        <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Status</dt>
                                        <dd className="mt-1.5 text-fg">{project.status}</dd>
                                    </div>
                                )}
                                <div>
                                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Stack</dt>
                                    <dd className="mt-3">
                                        <ul className="flex flex-wrap gap-2">
                                            {project.technologies.map((t) => (
                                                <li key={t}>
                                                    <TechChip name={t} size="md" />
                                                </li>
                                            ))}
                                        </ul>
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </aside>
                </div>

                {next && next.id !== project.id && (
                    <Link
                        to={`/projects/${next.id}`}
                        className="card group mt-24 flex flex-col gap-6 overflow-hidden rounded-3xl p-3 transition-colors hover:border-line-strong sm:flex-row sm:items-center"
                    >
                        <ProjectCover project={next} className="aspect-[16/10] w-full shrink-0 rounded-2xl sm:w-64" />
                        <div className="flex flex-1 items-center justify-between gap-4 px-3 pb-3 sm:p-0 sm:pr-6">
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Next project</p>
                                <p className="mt-2 text-xl font-semibold tracking-tight text-fg">{next.name}</p>
                                <p className="mt-1 text-sm text-fg-muted">{next.tagline}</p>
                            </div>
                            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-transform group-hover:translate-x-1">
                                <LuArrowRight className="size-5" aria-hidden />
                            </span>
                        </div>
                    </Link>
                )}
            </article>
        </main>
    );
};

export default ProjectRoute;
