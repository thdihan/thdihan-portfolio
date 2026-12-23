import { projects, site } from "@/lib/content";
import Section from "./Section";
import Thumbnail from "./Thumbnail";

const Work = () => (
    <Section id="work" title="Selected work" intro={site.work.intro}>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
                <article key={project.slug} data-reveal className="project">
                    <div className="overflow-clip rounded-lg">
                        <Thumbnail project={project} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold leading-[1.3] tracking-[-0.02em]">
                        {project.title}
                    </h3>
                    <p className="mt-1 text-sm leading-normal text-signal">
                        {project.kind}
                    </p>
                    <p className="mt-3 text-pretty leading-[1.65] text-soft">
                        {project.description}
                    </p>
                    <p className="mt-3 text-sm leading-[1.6]">
                        {project.technologies}
                    </p>
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View code for ${project.title}`}
                            className="mt-1 inline-flex min-h-11 items-center font-bold text-signal underline-offset-4 hover:underline"
                        >
                            View code
                        </a>
                    )}
                </article>
            ))}
        </div>
    </Section>
);

export default Work;
