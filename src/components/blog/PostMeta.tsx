import type { Post } from "@/lib/blog";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
});

type PostMetaProps = { post: Pick<Post, "date" | "minutes" | "sample"> };

/** The date, how long a post takes to read, and whether it is a sample. */
const PostMeta = ({ post }: PostMetaProps) => (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm leading-6 text-paper-soft">
        <time dateTime={post.date}>
            {dateFormat.format(new Date(post.date))}
        </time>
        <span>{post.minutes} min read</span>
        {post.sample && (
            <span className="rounded-sm border border-dashed border-paper-soft px-2 text-xs leading-6">
                Sample post
            </span>
        )}
    </div>
);

export default PostMeta;
