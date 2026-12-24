import type { Work } from "@/lib/content";
import { cn } from "@/lib/utils";
import Pending from "./Pending";
import WorkPicture from "./WorkPicture";

/** Lists the authors with the owner of this profile in bold. */
const Authors = ({ names, owner }: { names: string; owner: string }) => (
    <p className="mt-3 leading-snug">
        {names.split(",").map((name, index) => (
            <span key={name}>
                {index > 0 && ", "}
                {name.trim() === owner ? (
                    <strong className="font-semibold">{owner}</strong>
                ) : (
                    name.trim()
                )}
            </span>
        ))}
    </p>
);

const actionStyle =
    "inline-flex min-h-11 items-center font-interface font-semibold paper-link";

type WorkCardProps = {
    work: Work;
    owner: string;
    /** Puts the picture beside the text where there is room. */
    wide?: boolean;
};

const WorkCard = ({ work, owner, wide }: WorkCardProps) => (
    <article
        className={cn(
            "flex h-full flex-col bg-paper shadow-[0_1px_2px_rgb(10_63_48/0.14),0_10px_28px_-14px_rgb(10_63_48/0.28)]",
            wide && "md:flex-row"
        )}
    >
        <WorkPicture
            name={work.picture}
            className={cn(
                "h-44 w-full shrink-0",
                wide && "md:h-auto md:w-[38%]"
            )}
        />
        <div className="flex min-w-0 flex-1 flex-col p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-interface text-base leading-normal text-paper-soft">
                <p>{[work.kind, work.year].filter(Boolean).join(", ")}</p>
                {work.pending && <Pending />}
            </div>
            <h3 className="mt-2 text-pretty text-[23px] font-semibold leading-[1.25]">
                {work.title}
            </h3>
            {work.authors && <Authors names={work.authors} owner={owner} />}
            {work.venue && (
                <p className="italic text-paper-soft">{work.venue}</p>
            )}
            {work.supervisor && (
                <p className="text-paper-soft">
                    Supervised by {work.supervisor}
                </p>
            )}
            <p className="mt-3 text-pretty text-[17px] leading-[1.55]">
                {work.summary}
            </p>
            {work.steps.length > 0 && (
                <details className="mt-4 border-y border-paper-line">
                    <summary className="min-h-11 cursor-pointer py-2.5 font-interface font-semibold leading-normal text-paper-accent">
                        How it works
                    </summary>
                    <ol className="grid gap-3 pb-5 pt-1">
                        {work.steps.map((step) => (
                            <li
                                key={step.title}
                                className="text-[17px] leading-normal"
                            >
                                <strong className="font-semibold">
                                    {step.title}.
                                </strong>{" "}
                                {step.description}
                            </li>
                        ))}
                    </ol>
                </details>
            )}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5">
                <ul
                    aria-label="Topics"
                    className="flex flex-wrap gap-2 font-interface text-sm font-semibold leading-normal text-paper-deep"
                >
                    {work.topics.map((topic) => (
                        <li key={topic} className="bg-paper-tint px-2.5 py-1">
                            {topic}
                        </li>
                    ))}
                </ul>
                {(work.paper || work.code) && (
                    <div className="flex gap-5">
                        {work.paper && (
                            <a
                                href={work.paper}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={actionStyle}
                            >
                                Paper
                            </a>
                        )}
                        {work.code && (
                            <a
                                href={work.code}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={actionStyle}
                            >
                                Code
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    </article>
);

export default WorkCard;
