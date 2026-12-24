import { isValidElement, type ReactNode } from "react";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import Image from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";

/** The language named after the backticks, such as "ts". */
const findLanguage = (code: ReactNode) =>
    isValidElement<{ className?: string }>(code)
        ? code.props.className?.match(/language-(\S+)/)?.[1]
        : undefined;

const components: Components = {
    /* The page already has a title, so a # heading becomes a section. */
    h1: ({ id, children }) => <h2 id={id}>{children}</h2>,
    a: ({ id, href, title, children, "aria-label": label }) => {
        const external = /^https?:/.test(href ?? "");
        return (
            <a
                id={id}
                href={href}
                title={title}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
            >
                {children}
            </a>
        );
    },
    pre: ({ children }) => (
        <CodeBlock language={findLanguage(children)}>{children}</CodeBlock>
    ),
    img: ({ src, alt = "", title }) => {
        if (typeof src !== "string") return null;
        if (!src.startsWith("/"))
            return (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt={alt} title={title} loading="lazy" />
            );
        /* With its size known, the text does not jump as a picture loads. */
        const { width, height } = imageSize(
            fs.readFileSync(path.join(process.cwd(), "public", src))
        );
        return (
            <Image
                src={src}
                alt={alt}
                title={title}
                width={width}
                height={height}
                sizes="(max-width: 720px) 100vw, 672px"
                unoptimized={/\.(svg|gif)$/i.test(src)}
            />
        );
    },
    table: ({ children }) => (
        <div className="table-scroll" tabIndex={0}>
            <table>{children}</table>
        </div>
    ),
};

/** Shows the text of a post. HTML inside the Markdown is not run. */
const Markdown = ({ children }: { children: string }) => (
    <div className="post-text">
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSlug, rehypeHighlight]}
            components={components}
        >
            {children}
        </ReactMarkdown>
    </div>
);

export default Markdown;
