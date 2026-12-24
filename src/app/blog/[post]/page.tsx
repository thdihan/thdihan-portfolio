import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostPage from "@/components/blog/PostPage";
import TopBar from "@/components/paper/TopBar";
import { posts } from "@/lib/blog";
import { site } from "@/lib/content";

type PostRouteProps = { params: { post: string } };

const findPost = (slug: string) => posts.find((post) => post.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () =>
    posts.map((post) => ({ post: post.slug }));

export const generateMetadata = ({ params }: PostRouteProps): Metadata => {
    const post = findPost(params.post);
    if (!post) return {};
    return {
        title: `${post.title}, ${site.name}`,
        description: post.summary,
        openGraph: {
            type: "article",
            title: post.title,
            description: post.summary,
            publishedTime: post.date,
        },
        robots: post.sample ? { index: false } : undefined,
    };
};

export default function PostRoute({ params }: PostRouteProps) {
    const post = findPost(params.post);
    if (!post) notFound();
    return (
        <>
            <TopBar current="Blog" />
            <PostPage post={post} />
        </>
    );
}
