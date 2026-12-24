import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { type Post, posts } from "@/lib/blog";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";
import Markdown from "./Markdown";
import { blogPath, postPath } from "./paths";
import PostMeta from "./PostMeta";

const Contents = ({ headings }: Pick<Post, "headings">) => (
    <nav aria-label="On this page" className="paper-panel p-5">
        <h2 className="text-sm font-bold text-paper-accent">On this page</h2>
        <ul className="mt-2">
            {headings.map((heading) => (
                <li key={heading.id}>
                    <a
                        href={`#${heading.id}`}
                        className={cn(
                            "block py-1.5 text-sm leading-normal text-paper-soft hover:text-paper-ink",
                            heading.depth === 3 && "pl-4"
                        )}
                    >
                        {heading.text}
                    </a>
                </li>
            ))}
        </ul>
    </nav>
);

/** One post, with a list of its headings and links to its neighbours. */
const PostPage = ({ post }: { post: Post }) => {
    const index = posts.findIndex((other) => other.slug === post.slug);
    const neighbours = [
        { label: "Older post", post: posts[index + 1] },
        { label: "Newer post", post: posts[index - 1] },
    ];

    return (
        <main className="mx-auto max-w-[1160px] px-4 pb-10 pt-3 sm:px-6">
            <a
                href={blogPath}
                className="mb-2 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-paper-accent underline-offset-4 hover:underline print:hidden"
            >
                <ArrowLeft aria-hidden="true" className="size-4" />
                All posts
            </a>
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
                <article className="paper-panel min-w-0 p-5 sm:p-10">
                    <header
                        className={cn(
                            !post.thumbnail && "border-b border-paper-line pb-8"
                        )}
                    >
                        <PostMeta post={post} />
                        <h1 className="mt-4 text-balance text-[clamp(27px,4vw,44px)] font-mono font-bold leading-[1.2] tracking-[-0.05em]">
                            {post.title}
                        </h1>
                        <p className="mt-4 text-[15px]">
                            By{" "}
                            <a
                                href={site.home.portfolio}
                                className="font-bold text-paper-accent underline underline-offset-4"
                            >
                                {site.name}
                            </a>
                        </p>
                        {post.topics.length > 0 && (
                            <ul
                                aria-label="Topics"
                                className="mt-5 flex flex-wrap gap-2 text-sm leading-7"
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
                        )}
                    </header>
                    {post.thumbnail && (
                        <Image
                            src={post.thumbnail}
                            alt={post.thumbnailAlt ?? ""}
                            width={1280}
                            height={720}
                            priority
                            sizes="(max-width: 1024px) 100vw, 740px"
                            className="mt-8 aspect-video w-full rounded-sm object-cover"
                        />
                    )}
                    <Markdown>{post.body}</Markdown>
                </article>
                {post.headings.length > 1 && (
                    <div className="hidden max-h-[calc(100vh-2.5rem)] overflow-y-auto lg:sticky lg:top-5 lg:block print:!hidden">
                        <Contents headings={post.headings} />
                    </div>
                )}
            </div>
            <nav
                aria-label="More posts"
                className="mt-5 grid gap-5 sm:grid-cols-2 print:hidden"
            >
                {neighbours.map(
                    (neighbour) =>
                        neighbour.post && (
                            <a
                                key={neighbour.label}
                                href={postPath(neighbour.post.slug)}
                                className={cn(
                                    "paper-panel p-5 transition-colors duration-200 hover:border-paper-accent sm:p-6",
                                    neighbour.label === "Newer post" &&
                                        "sm:col-start-2 sm:text-right"
                                )}
                            >
                                <span className="text-sm text-paper-soft">
                                    {neighbour.label}
                                </span>
                                <span className="mt-1 block text-pretty font-bold leading-normal">
                                    {neighbour.post.title}
                                </span>
                            </a>
                        )
                )}
            </nav>
        </main>
    );
};

export default PostPage;
