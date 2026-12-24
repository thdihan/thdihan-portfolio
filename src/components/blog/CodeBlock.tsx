"use client";
import { Check, Copy } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";

type CodeBlockProps = { language?: string; children: ReactNode };

/** A block of code, with its language and a button that copies it. */
const CodeBlock = ({ language, children }: CodeBlockProps) => {
    const code = useRef<HTMLPreElement>(null);
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(
                code.current?.textContent ?? ""
            );
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* Copying can be blocked. The code can still be selected. */
        }
    };

    const Icon = copied ? Check : Copy;
    return (
        <div className="code-block">
            <div className="flex min-h-11 items-center justify-between border-b border-[#2B2F3D] pl-5 text-[13px] text-[#A9AFBD]">
                <span>{language}</span>
                <button
                    type="button"
                    onClick={copy}
                    className="inline-flex min-h-11 items-center gap-2 px-4 transition-colors duration-150 hover:text-[#F2F4F8] focus-visible:!-outline-offset-2 print:hidden"
                >
                    <Icon aria-hidden="true" className="size-4" />
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
            <pre ref={code} tabIndex={0}>
                {children}
            </pre>
        </div>
    );
};

export default CodeBlock;
