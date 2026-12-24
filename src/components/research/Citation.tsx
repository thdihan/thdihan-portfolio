"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** A BibTeX entry with a button that copies it. */
const Citation = ({ entry }: { entry: string }) => {
    const [status, setStatus] = useState<"copied" | "failed" | null>(null);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(entry);
            setStatus("copied");
        } catch {
            setStatus("failed");
        }
    };

    const Icon = status === "copied" ? Check : Copy;
    return (
        <>
            <pre
                tabIndex={0}
                className="overflow-x-auto rounded-sm border border-paper-line bg-paper p-4 font-mono text-[13px] leading-[1.7]"
            >
                {entry}
            </pre>
            <div className="mt-3 flex flex-wrap items-center gap-4 print:hidden">
                <button
                    type="button"
                    onClick={copy}
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-paper-accent px-4 text-sm font-bold text-paper-accent transition-colors duration-150 hover:bg-paper-accent hover:text-paper-panel"
                >
                    <Icon aria-hidden="true" className="size-4" />
                    Copy citation
                </button>
                <p role="status" className="text-sm text-paper-soft">
                    {status === "copied" && "Copied"}
                    {status === "failed" &&
                        "Could not copy. Select the text instead."}
                </p>
            </div>
        </>
    );
};

export default Citation;
