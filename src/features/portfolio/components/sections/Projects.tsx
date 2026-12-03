import { orderedProjects } from "../../data/projects";
import ProjectCard from "../projects/ProjectCard";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const Projects = () => {
    const featured = orderedProjects.filter((p) => p.featured);
    const rest = orderedProjects.filter((p) => !p.featured);

    return (
        <section id="projects" aria-labelledby="projects-title" className="relative border-t border-line bg-bg-raised/60 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal>
                    <SectionHeading
                        id="projects-title"
                        eyebrow="Projects"
                        title="Selected work."
                        description="Production systems for clients and things I build on my own, from healthcare monitoring to low-level networking."
                    />
                </Reveal>

                <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {featured.map((project, i) => (
                        <Reveal key={project.id} className="md:col-span-2 lg:col-span-3">
                            <ProjectCard project={project} index={i} featured />
                        </Reveal>
                    ))}
                    {rest.map((project, i) => (
                        <Reveal key={project.id} delay={i * 80}>
                            <ProjectCard project={project} index={featured.length + i} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
