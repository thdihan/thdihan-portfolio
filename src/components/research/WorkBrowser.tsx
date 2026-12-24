"use client";
import { Search } from "lucide-react";
import { useState } from "react";
import type { Work } from "@/lib/content";
import { cn } from "@/lib/utils";
import WorkCard from "./WorkCard";

const searchText = (work: Work) =>
    [
        work.title,
        work.kind,
        work.year,
        work.authors,
        work.supervisor,
        work.venue,
        work.summary,
        ...work.topics,
        ...work.steps.flatMap((step) => [step.title, step.description]),
    ]
        .join(" ")
        .toLowerCase();

const unique = <T,>(values: T[]) => Array.from(new Set(values));

type WorkBrowserProps = { works: Work[]; owner: string };

/** Research cards with a tab for each type, a search box and topic buttons. */
const WorkBrowser = ({ works, owner }: WorkBrowserProps) => {
    const [kind, setKind] = useState<string | null>(null);
    const [topic, setTopic] = useState<string | null>(null);
    const [query, setQuery] = useState("");

    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = works.filter((work) => {
        const content = searchText(work);
        return (
            (!kind || work.kind === kind) &&
            (!topic || work.topics.includes(topic)) &&
            words.every((word) => content.includes(word))
        );
    });

    const kinds = [null, ...unique(works.map((work) => work.kind))];
    const topics = unique(works.flatMap((work) => work.topics));

    return (
        <>
            <div className="paper-panel print:hidden">
                <div className="flex flex-wrap items-center justify-between gap-x-6 px-5 pt-5 sm:px-6">
                    <h2
                        id="works-title"
                        className="text-2xl font-bold tracking-[-0.03em]"
                    >
                        Research works
                    </h2>
                    <p role="status" className="text-sm text-paper-soft">
                        {shown.length} of {works.length} shown
                    </p>
                </div>
                <div
                    role="group"
                    aria-label="Type of work"
                    className="mt-3 flex gap-6 overflow-x-auto px-5 sm:px-6"
                >
                    {kinds.map((name) => (
                        <button
                            key={name ?? "all"}
                            type="button"
                            aria-pressed={kind === name}
                            onClick={() => setKind(name)}
                            className={cn(
                                "min-h-11 shrink-0 border-b-[3px] text-[15px] transition-colors duration-150 focus-visible:!-outline-offset-2",
                                kind === name
                                    ? "border-paper-accent font-bold text-paper-ink"
                                    : "border-transparent text-paper-soft hover:text-paper-ink"
                            )}
                        >
                            {name ?? "All"}
                        </button>
                    ))}
                </div>
                <div className="flex flex-wrap items-center gap-3 border-t border-paper-line px-5 py-4 sm:px-6">
                    <div className="relative w-full sm:w-64">
                        <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-paper-soft"
                        />
                        <input
                            type="search"
                            aria-label="Search research works"
                            placeholder="Search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            className="h-11 w-full appearance-none rounded-sm border border-paper-soft/70 bg-paper-panel pl-11 pr-3 text-base text-paper-ink placeholder:text-paper-soft"
                        />
                    </div>
                    <div
                        role="group"
                        aria-label="Topic"
                        className="flex flex-wrap gap-2"
                    >
                        {topics.map((name) => (
                            <button
                                key={name}
                                type="button"
                                aria-pressed={topic === name}
                                onClick={() =>
                                    setTopic(topic === name ? null : name)
                                }
                                className={cn(
                                    "min-h-11 rounded-sm border px-4 text-[15px] font-bold transition-colors duration-150",
                                    topic === name
                                        ? "border-paper-accent bg-paper-accent text-paper-panel"
                                        : "border-paper-line text-paper-ink hover:border-paper-accent"
                                )}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            {shown.length > 0 ? (
                <div
                    role="list"
                    className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
                >
                    {/* Two columns of cards with their own heights. In a
                        single column, the cards keep their order. */}
                    {[0, 1].map((column) => (
                        <div
                            key={column}
                            role="none"
                            className="contents min-w-0 flex-col gap-5 sm:flex lg:contents xl:flex"
                        >
                            {shown.map(
                                (work, index) =>
                                    index % 2 === column && (
                                        <div
                                            key={work.title}
                                            role="listitem"
                                            className="flex min-w-0 grow flex-col"
                                            style={{ order: index }}
                                        >
                                            <WorkCard
                                                work={work}
                                                owner={owner}
                                            />
                                        </div>
                                    )
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="paper-panel mt-5 px-6 py-14 text-center">
                    <p>No research matches these filters.</p>
                    <button
                        type="button"
                        onClick={() => {
                            setKind(null);
                            setTopic(null);
                            setQuery("");
                        }}
                        className="mt-2 min-h-11 font-bold text-paper-accent underline underline-offset-4"
                    >
                        Show everything
                    </button>
                </div>
            )}
        </>
    );
};

export default WorkBrowser;
