import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { posts } from "@/lib/blog";
import { research, site } from "@/lib/content";
import { shorten } from "@/lib/utils";

/*
 * Draws the preview pictures that social networks show for shared pages, such
 * as /social/portfolio.png. They are made once, while the site is built.
 */

const cards = new Map([
    ["home", { label: site.job, title: site.name }],
    ["portfolio", { label: "Portfolio", title: site.name }],
    ["research", { label: "Research", title: site.name }],
    ["blog", { label: "Blog", title: site.blog.intro }],
    ...research.works.map(
        (work) =>
            [
                `research-${work.slug}`,
                { label: work.kind, title: work.title },
            ] as const
    ),
    ...posts.map(
        (post) =>
            [`blog-${post.slug}`, { label: "Blog", title: post.title }] as const
    ),
]);

export const dynamicParams = false;
export const generateStaticParams = () =>
    Array.from(cards.keys(), (name) => ({ image: `${name}.png` }));

const font = fs.readFileSync(
    path.join(process.cwd(), "src/assets/space-mono-bold.woff")
);

type SocialImageProps = { params: { image: string } };

export const GET = (_: Request, { params }: SocialImageProps) => {
    const card = cards.get(params.image.replace(/\.png$/, ""));
    if (!card) return new Response("Not found", { status: 404 });

    const title = shorten(card.title, 110);
    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 72,
                color: "#F2F4F8",
                backgroundColor: "#0B0C14",
                backgroundImage:
                    "radial-gradient(circle at 100% 0%, #17594A 0%, #0B0C14 58%)",
            }}
        >
            <div
                style={{ display: "flex", alignItems: "center", fontSize: 32 }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 84,
                        height: 84,
                        marginRight: 28,
                        border: "3px solid #2DB58A",
                        backgroundColor: "#12362D",
                        color: "#2DB58A",
                    }}
                >
                    TD
                </div>
                {card.label}
            </div>
            <div
                style={{
                    display: "flex",
                    fontSize:
                        title.length > 60 ? 54 : title.length > 28 ? 68 : 82,
                    lineHeight: 1.2,
                    letterSpacing: "-0.04em",
                }}
            >
                {title}
            </div>
            <div style={{ display: "flex", fontSize: 28, color: "#A9AFBD" }}>
                {title === site.name ? new URL(site.address).host : site.name}
            </div>
        </div>,
        {
            width: 1200,
            height: 630,
            fonts: [{ name: "Space Mono", data: font, weight: 700 }],
        }
    );
};
