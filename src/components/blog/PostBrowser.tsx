"use client";
import { ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Post } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { postPath } from "./paths";
import PostMeta from "./PostMeta";

export type PostSummary = Omit<Post, "body" | "headings" | "draft" | "words">;

type PostBrowserProps = {
    posts: PostSummary[];
    title: string;
    intro: string;
};

/** The list of posts, with a search box and topic buttons. */
const PostBrowser = ({ posts, title, intro }: PostBrowserProps) => {
    const [topic, setTopic] = useState<string | null>(null);
    const [query, setQuery] = useState("");

    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = posts.filter((post) => {
        const content = [post.title, post.summary, ...post.topics]
            .join(" ")
            .toLowerCase();
        return words.every((word) => content.includes(word));
    });
    const shown = matches.filter(
        (post) => !topic || post.topics.includes(topic)
    );
    const topics = Array.from(new Set(posts.flatMap((post) => post.topics)));

    const filters = [
        { label: "All posts", value: null, count: matches.length },
        ...topics.map((name) => ({
            label: name,
            value: name,
            count: matches.filter((post) => post.topics.includes(name)).length,
        })),
    ];

    return (
        <main className="mx-auto grid max-w-[1360px] items-start gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:py-6">
            <div className="paper-panel min-w-0 lg:sticky lg:top-6">
                <div className="p-5 sm:p-6">
                    <h1 className="text-4xl font-bold tracking-[-0.05em]">
                        {title}
                    </h1>
                    <p className="mt-3 text-pretty text-[15px] leading-[1.7] text-paper-soft">
                        {intro}
                    </p>
                    <div className="relative mt-5">
                        <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-paper-soft"
                        />
                        <input
                            type="search"
                            aria-label="Search posts"
                            placeholder="Search posts"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            className="h-11 w-full appearance-none rounded-sm border border-paper-soft/70 bg-paper-panel pl-11 pr-3 text-base text-paper-ink placeholder:text-paper-soft"
                        />
                    </div>
                </div>
                {topics.length > 0 && (
                    <div
                        role="group"
                        aria-label="Topic"
                        className="flex gap-2 overflow-x-auto border-t border-paper-line p-5 sm:px-6 lg:flex-col lg:gap-0.5 lg:p-3"
                    >
                        {filters.map((filter) => (
                            <button
                                key={filter.label}
                                type="button"
                                aria-pressed={topic === filter.value}
                                onClick={() => setTopic(filter.value)}
                                className={cn(
                                    "flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-sm px-3 text-left text-[15px] transition-colors duration-150",
                                    topic === filter.value
                                        ? "bg-paper-accent font-bold text-paper-panel"
                                        : "text-paper-ink hover:bg-paper-tint max-lg:border max-lg:border-paper-line"
                                )}
                            >
                                {filter.label}
                                <span className="text-sm">{filter.count}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="min-w-0">
                <p role="status" className="sr-only">
                    {shown.length} of {posts.length} posts shown
                </p>
                {shown.length > 0 ? (
                    <ul className="grid gap-5">
                        {shown.map((post, index) => (
                            <li key={post.slug} className="min-w-0">
                                <article className="paper-panel group relative flex flex-col transition-colors duration-200 hover:border-paper-accent md:flex-row-reverse md:items-start">
                                    {post.thumbnail && (
                                        <div className="overflow-hidden md:m-7 md:ml-0 md:w-[38%] md:shrink-0 md:rounded-sm">
                                            <Image
                                                src={post.thumbnail}
                                                alt={post.thumbnailAlt ?? ""}
                                                width={1280}
                                                height={720}
                                                sizes="(max-width: 768px) 100vw, 340px"
                                                priority={index === 0}
                                                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                            />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1 p-5 sm:p-7">
                                        <PostMeta post={post} />
                                        <h2 className="mt-3 text-pretty text-[clamp(20px,2.2vw,26px)] font-bold leading-[1.35] tracking-[-0.04em]">
                                            <a
                                                href={postPath(post.slug)}
                                                className="after:absolute after:inset-0 group-hover:text-paper-accent"
                                            >
                                                {post.title}
                                            </a>
                                        </h2>
                                        <p className="mt-3 max-w-[68ch] text-pretty font-reading text-lg leading-[1.6] text-paper-soft">
                                            {post.summary}
                                        </p>
                                        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                                            <ul
                                                aria-label="Topics"
                                                className="flex flex-wrap gap-2 text-sm leading-7"
                                            >
                                                {post.topics.map((name) => (
                                                    <li
                                                        key={name}
                                                        className="rounded-sm bg-paper-tint px-2.5"
                                                    >
                                                        {name}
                                                    </li>
                                                ))}
                                            </ul>
                                            <span
                                                aria-hidden="true"
                                                className="ml-auto inline-flex items-center gap-2 text-[15px] font-bold text-paper-accent"
                                            >
                                                Read post
                                                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="paper-panel px-6 py-14 text-center">
                        <p>
                            {posts.length > 0
                                ? "No posts match these filters."
                                : "The first post is on its way."}
                        </p>
                        {posts.length > 0 && (
                            <button
                                type="button"
                                onClick={() => {
                                    setTopic(null);
                                    setQuery("");
                                }}
                                className="mt-2 min-h-11 font-bold text-paper-accent underline underline-offset-4"
                            >
                                Show all posts
                            </button>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
};

export default PostBrowser;
