import { postPath } from "@/components/blog/paths";
import { posts } from "@/lib/blog";
import { site } from "@/lib/content";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

const escape = (text: string) =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The RSS feed, for people who follow the blog in a reader app. */
export const GET = () => {
    const items = posts
        .filter((post) => !post.sample)
        .map((post) => {
            const link = absolute(postPath(post.slug));
            return `<item>
<title>${escape(post.title)}</title>
<link>${link}</link>
<guid>${link}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
<description>${escape(post.summary)}</description>
${post.topics.map((topic) => `<category>${escape(topic)}</category>`).join("\n")}
</item>`;
        });

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escape(`${site.blog.title}, ${site.name}`)}</title>
<link>${absolute("/blog")}</link>
<description>${escape(site.blog.intro)}</description>
<language>en</language>
<atom:link href="${absolute("/blog/feed.xml")}" rel="self" type="application/rss+xml" />
${items.join("\n")}
</channel>
</rss>`,
        { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } }
    );
};
