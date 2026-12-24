import {
    Code,
    Database,
    FileText,
    type LucideIcon,
    MonitorPlay,
    Play,
    Presentation,
} from "lucide-react";
import type { Work } from "@/lib/content";
import { cn } from "@/lib/utils";
import Pending from "./Pending";
import WorkPicture from "./WorkPicture";

const linkIcons: Record<Work["links"][number]["title"], LucideIcon> = {
    Paper: FileText,
    Code,
    Slides: Presentation,
    Dataset: Database,
    Video: Play,
    Demo: MonitorPlay,
};

const kindColors: Record<Work["kind"], string> = {
    "Undergrad thesis": "bg-[#0F6B50]",
    "Post-grad thesis": "bg-[#0A58A8]",
    Paper: "bg-[#6A4FA3]",
    Project: "bg-[#8C3B2A]",
};

/** Lists the authors with the owner of this profile in bold. */
const Authors = ({ names, owner }: { names: string; owner: string }) => (
    <p className="mt-3 text-sm leading-relaxed text-paper-soft">
        {names.split(",").map((name, index) => (
            <span key={name}>
                {index > 0 && ", "}
                {name.trim() === owner ? (
                    <strong className="text-paper-ink">{owner}</strong>
                ) : (
                    name.trim()
                )}
            </span>
        ))}
    </p>
);

/** A link button. Without an address, it shows what is still to come. */
const WorkLink = ({ title, link }: Work["links"][number]) => {
    const Icon = linkIcons[title];
    const style =
        "inline-flex min-h-11 items-center gap-2 rounded-sm border px-3.5 text-sm font-bold";
    const icon = <Icon aria-hidden="true" className="size-4" />;

    if (!link)
        return (
            <span
                title="Link to be added"
                className={cn(
                    style,
                    "border-dashed border-paper-line text-paper-soft"
                )}
            >
                {icon}
                {title}
                <span className="sr-only">, link to be added</span>
            </span>
        );
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                style,
                "border-paper-accent text-paper-accent transition-colors duration-150 hover:bg-paper-accent hover:text-paper-panel"
            )}
        >
            {icon}
            {title}
        </a>
    );
};

type WorkCardProps = { work: Work; owner: string };

const WorkCard = ({ work, owner }: WorkCardProps) => (
    <article className="paper-panel flex flex-1 flex-col overflow-hidden transition-colors duration-200 hover:border-paper-accent">
        {/* The picture grows, so that both columns end together. */}
        <div className="relative min-h-48 flex-1">
            <WorkPicture
                name={work.picture}
                className="absolute inset-0 size-full"
            />
        </div>
        <div className="p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <p
                    className={cn(
                        "rounded-sm px-2.5 font-bold leading-7 text-white",
                        kindColors[work.kind]
                    )}
                >
                    {work.kind}
                </p>
                {work.pending && <Pending />}
                {work.year && (
                    <p className="ml-auto text-paper-soft">{work.year}</p>
                )}
            </div>
            <h3 className="text-pretty text-lg font-bold leading-[1.4] tracking-[-0.02em]">
                {work.title}
            </h3>
            {work.authors && <Authors names={work.authors} owner={owner} />}
            {work.venue && (
                <p className="text-sm leading-relaxed text-paper-soft">
                    {work.venue}
                </p>
            )}
            {work.supervisor && (
                <p className="text-sm leading-relaxed text-paper-soft">
                    Supervised by {work.supervisor}
                </p>
            )}
            <p className="mt-3 text-pretty text-[15px] leading-[1.65]">
                {work.summary}
            </p>
            {work.steps.length > 0 && (
                <details className="mt-4 border-y border-paper-line">
                    <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold leading-5 text-paper-accent">
                        How it works
                    </summary>
                    <ol className="grid gap-3 pb-4">
                        {work.steps.map((step) => (
                            <li
                                key={step.title}
                                className="text-sm leading-relaxed"
                            >
                                <strong>{step.title}.</strong>{" "}
                                {step.description}
                            </li>
                        ))}
                    </ol>
                </details>
            )}
            <ul
                aria-label="Topics"
                className="mt-5 flex flex-wrap gap-2 text-sm leading-7"
            >
                {work.topics.map((topic) => (
                    <li key={topic} className="rounded-sm bg-paper-tint px-2.5">
                        {topic}
                    </li>
                ))}
            </ul>
            {work.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 print:hidden">
                    {work.links.map((link) => (
                        <WorkLink key={link.title} {...link} />
                    ))}
                </div>
            )}
        </div>
    </article>
);

export default WorkCard;
