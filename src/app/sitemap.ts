import type { MetadataRoute } from "next";
import { postPath } from "@/components/blog/paths";
import { workPath } from "@/components/research/paths";
import { posts } from "@/lib/blog";
import { research } from "@/lib/content";
import { absolute } from "@/lib/seo";

/** Pages for search engines. Samples and unfinished works stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["/", "/portfolio", "/research", "/blog"];
    const works = research.works.filter((work) => !work.pending);
    return [
        ...pages.map((page) => ({ url: absolute(page) })),
        ...works.map((work) => ({ url: absolute(workPath(work.slug)) })),
        ...posts
            .filter((post) => !post.sample)
            .map((post) => ({
                url: absolute(postPath(post.slug)),
                lastModified: post.updated ?? post.date,
            })),
    ];
}
