import { LuArrowUpRight } from "react-icons/lu";
import { Link } from "react-router";
import type { Project } from "../../data/projects";
import { trackPointer } from "../../lib/pointer";
import TechChip from "../ui/TechChip";
import ProjectCover from "./ProjectCover";

type ProjectCardProps = {
    project: Project;
    index: number;
    featured?: boolean;
};

const MAX_CHIPS = 4;

const ProjectCard = ({ project, index, featured = false }: ProjectCardProps) => {
    const extra = project.technologies.length - MAX_CHIPS;

    return (
        <Link
            to={`/projects/${project.id}`}
            onPointerMove={trackPointer}
            className={`card spotlight group flex h-full flex-col overflow-hidden rounded-3xl transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong ${
                featured ? "lg:grid lg:grid-cols-[1.25fr_1fr]" : ""
            }`}
        >
            <div className={`relative overflow-hidden border-line ${featured ? "border-b lg:border-r lg:border-b-0" : "border-b"}`}>
                <ProjectCover
                    project={project}
                    className={`aspect-[16/10] transition-transform duration-700 ease-out group-hover:scale-[1.03] ${featured ? "lg:aspect-auto lg:h-full" : ""}`}
                />
                <span className="absolute left-4 top-4 rounded-lg border border-white/10 bg-bg/60 px-2 py-1 font-mono text-[11px] text-fg-muted backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                </span>
            </div>

            <div className={`flex flex-1 flex-col ${featured ? "p-7 sm:p-10" : "p-6"}`}>
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">{project.context}</span>
                    {featured && (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent-soft">
                            Featured
                        </span>
                    )}
                    {project.status === "In progress" && (
                        <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-fg-muted">In progress</span>
                    )}
                </div>
                <h3 className={`mt-3 font-semibold tracking-tight text-fg ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>
                    {project.name}
                </h3>
                <p className={`mt-2 leading-relaxed text-fg-muted ${featured ? "text-base" : "text-sm"}`}>
                    {featured ? project.description : project.tagline}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.technologies.slice(0, MAX_CHIPS).map((t) => (
                        <li key={t}>
                            <TechChip name={t} />
                        </li>
                    ))}
                    {extra > 0 && (
                        <li className="inline-flex items-center rounded-lg border border-line px-2.5 py-1 text-xs text-fg-subtle">+{extra}</li>
                    )}
                </ul>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium text-accent-soft">
                    View details
                    <LuArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                    />
                </span>
            </div>
        </Link>
    );
};

export default ProjectCard;
