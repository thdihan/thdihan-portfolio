import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { research, site, type Work } from "@/lib/content";
import { cn } from "@/lib/utils";
import Citation from "./Citation";
import { researchPath, workPath } from "./paths";
import Pending from "@/components/paper/Pending";
import { Authors, Tags, WorkLabels, WorkLinks } from "./WorkParts";

/** A BibTeX entry, once the authors and the year are known. */
const toCitation = ({ title, kind, authors, year, venue }: Work) => {
    if (!authors || !year || kind === "Project") return null;

    const names = authors.split(",").map((name) => name.trim());
    const surname = names[0].split(" ").at(-1);
    const word = title.split(/\W+/).find((part) => part.length > 3);
    return [
        `@misc{${`${surname}${year}${word}`.toLowerCase()},`,
        `  title        = {{${title}}},`,
        `  author       = {${names.join(" and ")}},`,
        `  year         = {${year}},`,
        `  howpublished = {${[kind, venue].filter(Boolean).join(", ")}}`,
        "}",
    ].join("\n");
};

type PartProps = { title: string; children: ReactNode };

const Part = ({ title, children }: PartProps) => (
    <section className="border-t border-paper-line p-5 sm:p-8">
        <h2 className="mb-4 text-xl font-mono font-bold tracking-[-0.03em]">
            {title}
        </h2>
        {children}
    </section>
);

const Fact = ({ title, children }: PartProps) => (
    <div className="border-t border-paper-line px-5 py-4 first:border-t-0 sm:px-6">
        <dt className="mb-1 text-sm font-bold text-paper-accent">{title}</dt>
        <dd className="text-[15px] leading-[1.65]">{children}</dd>
    </div>
);

/** The page for one research work. */
const WorkDetails = ({ work }: { work: Work }) => {
    const { works } = research;
    const index = works.findIndex((other) => other.slug === work.slug);
    const neighbours = [
        { label: "Previous", work: works[index - 1] },
        { label: "Next", work: works[index + 1] },
    ];
    const citation = toCitation(work);

    return (
        <main className="mx-auto max-w-[1360px] px-4 pb-10 pt-3 sm:px-6">
            <a
                href={researchPath}
                className="mb-2 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-paper-accent underline-offset-4 hover:underline print:hidden"
            >
                <ArrowLeft aria-hidden="true" className="size-4" />
                All research
            </a>
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
                <article className="paper-panel min-w-0">
                    <header className="p-5 sm:p-8">
                        <WorkLabels work={work} />
                        <h1 className="mt-5 text-balance text-[clamp(24px,3.2vw,38px)] font-mono font-bold leading-[1.25] tracking-[-0.04em]">
                            {work.title}
                        </h1>
                        {work.authors && (
                            <p className="mt-4 text-[15px] leading-[1.7] text-paper-soft">
                                <Authors
                                    names={work.authors}
                                    owner={site.name}
                                />
                            </p>
                        )}
                        <div className="mt-6">
                            <WorkLinks links={work.links} />
                        </div>
                    </header>
                    <Part title="Overview">
                        <p className="max-w-[56ch] text-pretty leading-[1.75]">
                            {work.summary}
                        </p>
                    </Part>
                    {work.steps.length > 0 && (
                        <Part title="How it works">
                            <ol>
                                {work.steps.map((step, number) => (
                                    <li
                                        key={step.title}
                                        className="relative pb-7 pl-14 before:absolute before:bottom-0 before:left-[17px] before:top-9 before:w-0.5 before:bg-paper-line last:pb-0 last:before:hidden"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="absolute left-0 top-0 grid size-9 place-items-center rounded-sm border border-paper-accent bg-paper-tint font-bold text-paper-accent"
                                        >
                                            {number + 1}
                                        </span>
                                        <h3 className="font-bold leading-9">
                                            {step.title}
                                        </h3>
                                        <p className="max-w-[56ch] text-pretty text-[15px] leading-[1.7] text-paper-soft">
                                            {step.description}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </Part>
                    )}
                    {work.sections.map((section) => (
                        <Part key={section.title} title={section.title}>
                            {section.text && (
                                <p className="max-w-[56ch] whitespace-pre-line text-pretty leading-[1.75]">
                                    {section.text}
                                </p>
                            )}
                            {section.points.length > 0 && (
                                <dl
                                    className={cn(
                                        "grid gap-x-8 gap-y-5 sm:grid-cols-2",
                                        section.text && "mt-6"
                                    )}
                                >
                                    {section.points.map((point) => (
                                        <div
                                            key={point.title}
                                            className="border-l-2 border-paper-line pl-4"
                                        >
                                            <dt className="font-bold leading-[1.6]">
                                                {point.title}
                                            </dt>
                                            <dd className="text-pretty text-[15px] leading-[1.65] text-paper-soft">
                                                {point.description}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                            {!section.text && !section.points.length && (
                                <Pending />
                            )}
                        </Part>
                    ))}
                    {citation && (
                        <Part title="Cite this work">
                            <Citation entry={citation} />
                        </Part>
                    )}
                </article>
                <aside
                    aria-label="Details"
                    className="paper-panel lg:sticky lg:top-5"
                >
                    <dl>
                        <Fact title="Type">{work.kind}</Fact>
                        {work.year && <Fact title="Year">{work.year}</Fact>}
                        {work.venue && (
                            <Fact
                                title={
                                    work.kind.endsWith("thesis")
                                        ? "University"
                                        : "Venue"
                                }
                            >
                                {work.venue}
                            </Fact>
                        )}
                        {work.supervisor && (
                            <Fact title="Supervisor">{work.supervisor}</Fact>
                        )}
                        {work.topics.length > 0 && (
                            <Fact title="Topics">
                                <Tags label="Topics" names={work.topics} />
                            </Fact>
                        )}
                        {work.materials.length > 0 && (
                            <Fact title="Models, data and tools">
                                <Tags
                                    label="Models, data and tools"
                                    names={work.materials}
                                />
                            </Fact>
                        )}
                    </dl>
                </aside>
            </div>
            <nav
                aria-label="More research"
                className="mt-5 grid gap-5 sm:grid-cols-2 print:hidden"
            >
                {neighbours.map(
                    (neighbour) =>
                        neighbour.work && (
                            <a
                                key={neighbour.label}
                                href={workPath(neighbour.work.slug)}
                                className={cn(
                                    "paper-panel p-5 transition-colors duration-200 hover:border-paper-accent sm:p-6",
                                    neighbour.label === "Next" &&
                                        "sm:col-start-2 sm:text-right"
                                )}
                            >
                                <span className="text-sm text-paper-soft">
                                    {neighbour.label}
                                </span>
                                <span className="mt-1 block text-pretty font-bold leading-normal">
                                    {neighbour.work.title}
                                </span>
                            </a>
                        )
                )}
            </nav>
        </main>
    );
};

export default WorkDetails;
