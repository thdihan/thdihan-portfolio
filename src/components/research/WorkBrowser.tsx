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

type WorkBrowserProps = { works: Work[]; owner: string };

/** Research cards with a search box and one button for each topic. */
const WorkBrowser = ({ works, owner }: WorkBrowserProps) => {
    const [query, setQuery] = useState("");
    const [topic, setTopic] = useState<string | null>(null);

    const topics = Array.from(new Set(works.flatMap((work) => work.topics)));
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = works.filter((work) => {
        const content = searchText(work);
        return words.every((word) => content.includes(word));
    });
    const shown = matches.filter(
        (work) => !topic || work.topics.includes(topic)
    );

    const filters = [
        { label: "All", value: null, count: matches.length },
        ...topics.map((name) => ({
            label: name,
            value: name,
            count: matches.filter((work) => work.topics.includes(name)).length,
        })),
    ];

    return (
        <>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 font-interface print:hidden">
                <div className="relative w-full sm:w-72">
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-paper-soft"
                    />
                    <input
                        type="search"
                        aria-label="Search research works"
                        placeholder="Search research"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        className="h-12 w-full appearance-none rounded-none border border-paper-soft bg-paper pl-12 pr-3 text-lg text-paper-ink placeholder:text-paper-soft"
                    />
                </div>
                <div
                    role="group"
                    aria-label="Filter by topic"
                    className="flex flex-wrap gap-2"
                >
                    {filters.map((filter) => (
                        <button
                            key={filter.label}
                            type="button"
                            aria-pressed={topic === filter.value}
                            onClick={() => setTopic(filter.value)}
                            className={cn(
                                "min-h-12 border px-4 font-semibold transition-colors duration-150",
                                topic === filter.value
                                    ? "border-paper-deep bg-paper-deep text-paper"
                                    : "border-paper-soft/50 bg-paper text-paper-deep hover:border-paper-deep"
                            )}
                        >
                            {filter.label}{" "}
                            <span className="font-normal">{filter.count}</span>
                        </button>
                    ))}
                </div>
            </div>
            <p
                role="status"
                className="mb-6 mt-4 font-interface text-base text-paper-soft print:hidden"
            >
                Showing {shown.length} of {works.length}
            </p>
            {shown.length > 0 ? (
                <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {shown.map((work) => (
                        <li
                            key={work.title}
                            className={cn(
                                "min-w-0",
                                work.steps.length > 0 && "col-span-full"
                            )}
                        >
                            <WorkCard
                                work={work}
                                owner={owner}
                                wide={work.steps.length > 0}
                            />
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="border border-dashed border-paper-soft px-6 py-14 text-center">
                    <p className="text-xl">No research matches this search.</p>
                    <button
                        type="button"
                        onClick={() => {
                            setQuery("");
                            setTopic(null);
                        }}
                        className="paper-link mt-2 min-h-11 font-interface font-semibold"
                    >
                        Show everything
                    </button>
                </div>
            )}
        </>
    );
};

export default WorkBrowser;
