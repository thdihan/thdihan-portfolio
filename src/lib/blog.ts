import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import type { Heading, Nodes, Root } from "mdast";
import { fromMarkdown } from "mdast-util-from-markdown";
import { toString } from "mdast-util-to-string";
import { z } from "zod";
import { upload } from "./content";
import { shorten } from "./utils";

/*
 * Reads the posts in content/blog/. Each one is a Markdown file, and its file
 * name is its address: my-first-post.md opens at /blog/my-first-post.
 *
 * The details at the top of the file are optional. Without them, the title is
 * the first heading, the summary is the first paragraph, and the date comes
 * from the file name, as in 2026-12-24-my-first-post.md.
 */

const folder = path.join(process.cwd(), "content/blog");
const datedName = /^(\d{4}-\d{2}-\d{2})-(.+)$/;
const wordsPerMinute = 200;

const blankToMissing = (value: unknown) =>
    value === null || value === "" ? undefined : value;

/* YAML reads 2026-12-24 as a date, and "2026-12-24" as text. */
const date = z.preprocess(
    (value) =>
        value instanceof Date
            ? value.toISOString().slice(0, 10)
            : blankToMissing(value),
    z.iso.date({ error: "must look like 2026-12-24" }).optional()
);

const detailsSchema = z.object({
    title: z.preprocess(blankToMissing, z.string().trim().optional()),
    date,
    updated: date,
    thumbnail: z.preprocess(blankToMissing, upload.optional()),
    thumbnailAlt: z.preprocess(blankToMissing, z.string().trim().optional()),
    summary: z.preprocess(blankToMissing, z.string().trim().optional()),
    topics: z.preprocess((value) => {
        if (typeof value === "string")
            return value
                .split(",")
                .map((topic) => topic.trim())
                .filter(Boolean);
        return value ?? [];
    }, z.array(z.string())),
    draft: z.preprocess((value) => value ?? false, z.boolean()),
    sample: z.preprocess((value) => value ?? false, z.boolean()),
});

/** The addresses of the pictures in a post. */
const listPictures = (node: Nodes): string[] =>
    node.type === "image"
        ? [node.url]
        : "children" in node
          ? node.children.flatMap(listPictures)
          : [];

/** The headings for the contents list, with the same ids as on the page. */
const listHeadings = (tree: Root) => {
    const slugger = new GithubSlugger();
    return tree.children
        .filter((node): node is Heading => node.type === "heading")
        .map((node) => ({
            id: slugger.slug(toString(node)),
            text: toString(node),
            depth: node.depth,
        }))
        .filter((heading) => heading.depth <= 3);
};

const readPost = (file: string) => {
    const fail = (message: string): never => {
        throw new Error(`content/blog/${file}: ${message}`);
    };

    const source = fs.readFileSync(path.join(folder, file), "utf8");
    let parsed: matter.GrayMatterFile<string>;
    try {
        /* The empty options skip a cache that would hide a broken file. */
        parsed = matter(source, {});
    } catch (error) {
        return fail(
            `the details between the --- lines are not valid. ${(error as Error).message}`
        );
    }
    const details = detailsSchema.safeParse(parsed.data);
    if (!details.success)
        return fail(
            details.error.issues
                .map((issue) => `"${issue.path.join(".")}" ${issue.message}`)
                .join(", ")
        );

    const name = file.replace(/\.md$/, "");
    const [, dateInName, nameAfterDate] = name.match(datedName) ?? [];
    const slug = new GithubSlugger().slug(nameAfterDate ?? name);

    /* The page shows the title itself, so a title heading in the text goes. */
    let body = parsed.content.trim();
    let tree = fromMarkdown(body);
    const first = tree.children[0];
    let heading: string | undefined;
    if (first?.type === "heading" && first.depth === 1) {
        heading = toString(first);
        body = body.slice(first.position?.end.offset).trim();
        tree = fromMarkdown(body);
    }

    for (const picture of listPictures(tree))
        if (
            picture.startsWith("/") &&
            !fs.existsSync(path.join(process.cwd(), "public", picture))
        )
            fail(`the picture ${picture} is not in public/`);

    const opening = tree.children.find(
        (node) => node.type === "paragraph" && toString(node).trim()
    );
    const words = toString(tree).split(/\s+/).filter(Boolean).length;
    const { title, date, summary, ...rest } = details.data;

    return {
        ...rest,
        slug,
        title:
            title ??
            heading ??
            fail("needs a title, or a first line that starts with #"),
        date:
            date ??
            dateInName ??
            fail(
                "needs a date, or a file name that starts with one, such as 2026-12-24-my-post.md"
            ),
        summary: summary ?? shorten(opening ? toString(opening) : "", 200),
        words,
        minutes: Math.max(1, Math.round(words / wordsPerMinute)),
        headings: listHeadings(tree),
        body,
    };
};

export type Post = ReturnType<typeof readPost>;

const readPosts = () => {
    if (!fs.existsSync(folder)) return [];
    const found = fs
        .readdirSync(folder)
        .filter((file) => file.endsWith(".md"))
        .map(readPost)
        .filter((post) => !post.draft)
        .sort(
            (a, b) =>
                b.date.localeCompare(a.date) || a.title.localeCompare(b.title)
        );

    const addresses = new Set<string>();
    for (const { slug } of found) {
        if (addresses.has(slug))
            throw new Error(
                `content/blog: two files share the address /blog/${slug}. Rename one.`
            );
        addresses.add(slug);
    }
    return found;
};

/** Every post that is not a draft, newest first. */
export const posts = readPosts();
