import type { CSSProperties } from "react";
import Image from "next/image";
import { anton } from "@/fonts";
import type { Project, ThumbnailColor } from "@/lib/content";
import { cn } from "@/lib/utils";

const palettes: Record<
    ThumbnailColor,
    { from: string; to: string; text: string; accent: string }
> = {
    violet: { from: "#8b4dff", to: "#5a1fe0", text: "#fff", accent: "#ffd60a" },
    teal: { from: "#22c7b5", to: "#067a72", text: "#fff", accent: "#ffe14d" },
    orange: { from: "#ff8a3d", to: "#ea4c0c", text: "#fff", accent: "#1a1014" },
    yellow: {
        from: "#ffd82e",
        to: "#f5a800",
        text: "#101114",
        accent: "#c8102e",
    },
    red: { from: "#f5394f", to: "#a50d24", text: "#fff", accent: "#ffd257" },
    blue: { from: "#2fb4ff", to: "#0a62d6", text: "#fff", accent: "#ffe03d" },
    pink: { from: "#ff5fa8", to: "#c7146b", text: "#fff", accent: "#ffe95c" },
    green: { from: "#35c76a", to: "#0c7a3a", text: "#fff", accent: "#fff04d" },
};

/** Splits a headline into at most three lines of similar length. */
const toLines = (headline: string) => {
    const words = headline.trim().split(/\s+/);
    if (words.length <= 3) return words;

    let best = [words.join(" ")];
    const longest = (lines: string[]) =>
        Math.max(...lines.map((line) => line.length));
    for (let i = 1; i < words.length - 1; i++)
        for (let j = i + 1; j < words.length; j++) {
            const lines = [
                words.slice(0, i),
                words.slice(i, j),
                words.slice(j),
            ].map((line) => line.join(" "));
            if (longest(lines) < longest(best)) best = lines;
        }
    return best;
};

/** The uploaded picture, or one drawn from the headline and colour. */
const Thumbnail = ({ project }: { project: Project }) => {
    const { image, alt, headline = project.title, color } = project.thumbnail;

    if (image)
        return (
            <Image
                src={image}
                alt={alt ?? `Thumbnail for ${project.title}`}
                width={1280}
                height={720}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
                className="thumbnail aspect-video w-full object-cover"
            />
        );

    const palette = palettes[color ?? "violet"];
    const lines = toLines(headline);
    const longest = Math.max(...lines.map((line) => line.length));
    /* Sizes are in % of the card width, so the text always fits. */
    const size = Math.min(48 / lines.length, 88 / (longest * 0.5));

    return (
        <div
            role="img"
            aria-label={`Thumbnail: ${headline}`}
            className="thumbnail drawn-thumbnail"
            style={
                {
                    "--from": palette.from,
                    "--to": palette.to,
                    "--accent": palette.accent,
                } as CSSProperties
            }
        >
            <p
                className={cn(anton.className, "relative uppercase")}
                style={{
                    color: palette.text,
                    fontSize: `${size.toFixed(2)}cqw`,
                    lineHeight: 1.06,
                }}
            >
                {lines.map((line, index) => (
                    <span
                        key={index}
                        className="block whitespace-nowrap"
                        style={
                            lines.length > 1 && index === lines.length - 1
                                ? { color: palette.accent }
                                : undefined
                        }
                    >
                        {line}
                    </span>
                ))}
            </p>
        </div>
    );
};

export default Thumbnail;
