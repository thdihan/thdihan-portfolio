import type { Metadata } from "next";
import PostBrowser from "@/components/blog/PostBrowser";
import TopBar from "@/components/paper/TopBar";
import { posts } from "@/lib/blog";
import { site } from "@/lib/content";

export const metadata: Metadata = {
    title: `${site.blog.title}, ${site.name}`,
    description: site.blog.intro,
};

/* The list needs no post text, so it stays out of what visitors download. */
const summaries = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    summary: post.summary,
    topics: post.topics,
    minutes: post.minutes,
    sample: post.sample,
}));

export default function BlogPage() {
    return (
        <>
            <TopBar current="Blog" />
            <PostBrowser {...site.blog} posts={summaries} />
        </>
    );
}
