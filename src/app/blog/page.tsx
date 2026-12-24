import { blogPath, postPath } from "@/components/blog/paths";
import PostBrowser from "@/components/blog/PostBrowser";
import TopBar from "@/components/paper/TopBar";
import StructuredData from "@/components/seo/StructuredData";
import { posts } from "@/lib/blog";
import { site } from "@/lib/content";
import {
    absolute,
    breadcrumbData,
    drawnImage,
    pageMetadata,
    postData,
} from "@/lib/seo";

const title = `${site.blog.title}, ${site.name}`;

export const metadata = pageMetadata({
    path: blogPath,
    title,
    description: `${site.blog.intro} By ${site.name}, ${site.job.toLowerCase()}.`,
    image: drawnImage("blog", title),
});

/* The list needs no post text, so it stays out of what visitors download. */
const summaries = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    summary: post.summary,
    topics: post.topics,
    minutes: post.minutes,
    sample: post.sample,
    updated: post.updated,
    thumbnail: post.thumbnail,
    thumbnailAlt: post.thumbnailAlt,
}));

export default function BlogPage() {
    return (
        <>
            <StructuredData
                items={[
                    {
                        "@type": "Blog",
                        name: title,
                        description: site.blog.intro,
                        url: absolute(blogPath),
                        blogPost: posts
                            .filter((post) => !post.sample)
                            .map((post) => postData(post, postPath(post.slug))),
                    },
                    breadcrumbData({ name: "Blog", path: blogPath }),
                ]}
            />
            <TopBar current="Blog" />
            <PostBrowser {...site.blog} posts={summaries} />
        </>
    );
}
