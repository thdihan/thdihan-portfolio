import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

/*
 * Reads and checks everything in content/. A mistake in a content file stops
 * the build with a message that names the file and the field.
 */

/* The editor may save a cleared field as "" or null. Treat both as missing. */
const blankToMissing = (value: unknown) =>
    value === null || (typeof value === "string" && !value.trim())
        ? undefined
        : value;
const optional = <T extends z.ZodType>(schema: T) =>
    z.preprocess(blankToMissing, schema.optional());

const text = z.preprocess(
    blankToMissing,
    z.string({ error: "is required" }).trim()
);
const url = z.preprocess(
    blankToMissing,
    z
        .string({ error: "is required" })
        .trim()
        .refine((value) => /^https?:\/\//.test(value) && URL.canParse(value), {
            error: "must be a full link that starts with https://",
        })
);
export const upload = z
    .string()
    .refine(
        (value) =>
            value.startsWith("/") &&
            fs.existsSync(path.join(process.cwd(), "public", value)),
        { error: "points to a file that is not in public/" }
    );

/* A page on this site, such as /portfolio, or a full link to another one. */
const page = text.refine(
    (value) =>
        /^\/[\w/-]*$/.test(value) ||
        (/^https?:\/\//.test(value) && URL.canParse(value)),
    { error: "must start with / or https://" }
);

export const thumbnailColors = [
    "violet",
    "teal",
    "orange",
    "yellow",
    "red",
    "blue",
    "pink",
    "green",
] as const;

export const areaIcons = [
    "web",
    "mobile",
    "security",
    "server",
    "cloud",
    "data",
    "ai",
] as const;

const projectSchema = z.object({
    title: text,
    position: optional(z.number()),
    kind: text,
    description: text,
    technologies: text,
    github: optional(url),
    thumbnail: z.preprocess(
        (value) => value ?? {},
        z.object({
            image: optional(upload),
            alt: optional(z.string()),
            headline: optional(z.string()),
            color: optional(z.enum(thumbnailColors)),
        })
    ),
});

const experienceSchema = z.object({
    entries: z.array(
        z.object({
            role: text,
            place: text,
            period: text,
            description: text,
            link: z.preprocess(
                (value) =>
                    value && Object.values(value).some((v) => blankToMissing(v))
                        ? value
                        : undefined,
                z.object({ label: text, url }).optional()
            ),
        })
    ),
});

const expertiseSchema = z.object({
    areas: z.array(
        z.object({
            title: text,
            icon: z.enum(areaIcons),
            tools: text,
            description: text,
        })
    ),
    skills: z.array(z.object({ title: text, items: text })),
});

const siteSchema = z.object({
    name: text,
    job: text,
    /* Where the site lives, such as https://example.com. */
    address: url.transform((value) => new URL(value).origin),
    home: z.object({
        title: text,
        photo: optional(upload),
        description: text,
        portfolio: page,
        research: optional(page),
        blog: optional(page),
    }),
    blog: z.object({ title: text, intro: text }),
    intro: text,
    work: z.object({ intro: optional(z.string()) }),
    contact: z.object({ title: text, text }),
    links: z.object({
        github: url,
        linkedin: url,
        cv: optional(url),
        cvFile: optional(upload),
    }),
    search: z.object({ title: text, description: text }),
});

/* An empty list may be saved as null. */
const list = <T extends z.ZodType>(schema: T) =>
    z.preprocess((value) => value ?? [], z.array(schema));
/* Marks an entry whose details are still to be added. */
const pending = z.preprocess(blankToMissing, z.boolean().default(false));

/* "My Paper: Part 2" becomes "my-paper-part-2". */
const toAddress = (title: string) =>
    title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

export const workKinds = [
    "Undergrad thesis",
    "Post-grad thesis",
    "Paper",
    "Project",
] as const;
export const workLinks = [
    "Paper",
    "Code",
    "Slides",
    "Dataset",
    "Video",
    "Demo",
] as const;
const researchSchema = z.object({
    position: text,
    focus: z.object({ title: text, text }),
    profiles: list(z.object({ title: text, link: url })),
    topics: list(z.object({ title: text, description: text })),
    education: list(
        z.object({
            title: text,
            place: text,
            period: text,
            detail: optional(z.string()),
            pending,
        })
    ),
    courses: list(
        z.object({ title: text, detail: optional(z.string()), pending })
    ),
    works: list(
        z
            .object({
                title: text,
                address: optional(
                    z.string().regex(/^[a-z0-9-]+$/, {
                        error: "can only have small letters, numbers and hyphens",
                    })
                ),
                kind: z.enum(workKinds),
                year: optional(z.string()),
                topics: list(text),
                authors: optional(z.string()),
                supervisor: optional(z.string()),
                venue: optional(z.string()),
                summary: text,
                steps: list(z.object({ title: text, description: text })),
                sections: list(
                    z.object({
                        title: text,
                        text: optional(z.string()),
                        points: list(
                            z.object({ title: text, description: text })
                        ),
                    })
                ),
                materials: list(text),
                links: list(
                    z.object({ title: z.enum(workLinks), link: optional(url) })
                ),
                pending,
            })
            .transform(({ address, ...work }) => ({
                ...work,
                slug: address ?? toAddress(work.title),
            }))
    ).refine(
        (works) =>
            new Set(works.map((work) => work.slug)).size === works.length,
        { error: "has two entries with the same page address" }
    ),
    search: z.object({ title: text, description: text }),
});

const read = <T extends z.ZodType>(file: string, schema: T): z.output<T> => {
    const name = `content/${file}`;
    let data: unknown;
    try {
        data = JSON.parse(
            fs.readFileSync(path.join(process.cwd(), "content", file), "utf8")
        );
    } catch (error) {
        throw new Error(`${name}: ${(error as Error).message}`);
    }

    const result = schema.safeParse(data);
    if (!result.success)
        throw new Error(
            result.error.issues
                .map((i) => `${name}: "${i.path.join(".")}" ${i.message}`)
                .join("\n")
        );
    return result.data;
};

export const projects = fs
    .readdirSync(path.join(process.cwd(), "content/projects"))
    .filter((file) => file.endsWith(".json"))
    .map((file) => ({
        slug: file.slice(0, -5),
        ...read(`projects/${file}`, projectSchema),
    }))
    .sort(
        (a, b) =>
            (a.position ?? Infinity) - (b.position ?? Infinity) ||
            a.title.localeCompare(b.title)
    );

export const { entries: experience } = read(
    "experience.json",
    experienceSchema
);

export const expertise = read("expertise.json", expertiseSchema);

export const site = read("site.json", siteSchema);

export const research = read("research.json", researchSchema);
export type Work = (typeof research.works)[number];

/* An uploaded CV wins over the link. */
export const cvLink = site.links.cvFile ?? site.links.cv;

export type Project = (typeof projects)[number];
export type AreaIcon = (typeof areaIcons)[number];
export type ThumbnailColor = (typeof thumbnailColors)[number];
