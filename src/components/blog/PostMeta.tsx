import type { Post } from "@/lib/blog";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
});

const showDate = (date: string) => dateFormat.format(new Date(date));

type PostMetaProps = {
    post: Pick<Post, "date" | "updated" | "minutes" | "sample">;
};

/** The date, how long a post takes to read, and whether it is a sample. */
const PostMeta = ({ post }: PostMetaProps) => (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm leading-6 text-paper-soft">
        <time dateTime={post.date}>{showDate(post.date)}</time>
        {post.updated && (
            <span>
                Updated{" "}
                <time dateTime={post.updated}>{showDate(post.updated)}</time>
            </span>
        )}
        <span>{post.minutes} min read</span>
        {post.sample && (
            <span className="rounded-sm border border-dashed border-paper-soft px-2 text-xs leading-6">
                Sample post
            </span>
        )}
    </div>
);

export default PostMeta;
