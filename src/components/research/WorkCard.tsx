import { ArrowRight } from "lucide-react";
import type { Work } from "@/lib/content";
import { workPath } from "./paths";
import { Authors, Tags, WorkLabels, WorkLinks } from "./WorkParts";

type WorkCardProps = { work: Work; owner: string };

/** One research work. The whole card opens its details page. */
const WorkCard = ({ work, owner }: WorkCardProps) => (
    <article className="paper-panel group relative p-5 transition-colors duration-200 hover:border-paper-accent sm:p-6">
        <WorkLabels work={work} />
        <h3 className="mt-4 text-balance text-xl font-bold leading-[1.4] tracking-[-0.02em]">
            <a
                href={workPath(work.slug)}
                className="after:absolute after:inset-0 group-hover:text-paper-accent"
            >
                {work.title}
            </a>
        </h3>
        {(work.authors || work.venue) && (
            <div className="mt-2 text-sm leading-relaxed text-paper-soft">
                {work.authors && (
                    <p>
                        <Authors names={work.authors} owner={owner} />
                    </p>
                )}
                {work.venue && <p>{work.venue}</p>}
            </div>
        )}
        <p className="mb-5 mt-3 max-w-[56ch] text-pretty text-[15px] leading-[1.7]">
            {work.summary}
        </p>
        <Tags label="Topics" names={work.topics} />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-paper-line pt-4">
            {/* Above the link that covers the card. */}
            <div className="relative z-10">
                <WorkLinks links={work.links} />
            </div>
            <span
                aria-hidden="true"
                className="ml-auto inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-paper-accent print:hidden"
            >
                View details
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
        </div>
    </article>
);

export default WorkCard;
