import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPath, postPath } from "@/components/blog/paths";
import PostPage from "@/components/blog/PostPage";
import TopBar from "@/components/paper/TopBar";
import StructuredData from "@/components/seo/StructuredData";
import { posts } from "@/lib/blog";
import { site } from "@/lib/content";
import { breadcrumbData, pageMetadata, postData, postImage } from "@/lib/seo";

type PostRouteProps = { params: { post: string } };

const findPost = (slug: string) => posts.find((post) => post.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () =>
    posts.map((post) => ({ post: post.slug }));

export const generateMetadata = ({ params }: PostRouteProps): Metadata => {
    const post = findPost(params.post);
    if (!post) return {};
    return pageMetadata({
        path: postPath(post.slug),
        title: `${post.title}, ${site.name}`,
        description: post.summary,
        image: postImage(post),
        published: post.date,
        updated: post.updated,
        topics: post.topics,
        hidden: post.sample,
    });
};

export default function PostRoute({ params }: PostRouteProps) {
    const post = findPost(params.post);
    if (!post) notFound();
    const path = postPath(post.slug);
    return (
        <>
            <StructuredData
                items={[
                    postData(post, path),
                    breadcrumbData(
                        { name: "Blog", path: blogPath },
                        { name: post.title, path }
                    ),
                ]}
            />
            <TopBar current="Blog" />
            <PostPage post={post} />
        </>
    );
}
