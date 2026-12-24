import { isValidElement, type ReactNode } from "react";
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
    img: ({ src, alt = "", title }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} title={title} loading="lazy" />
    ),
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
