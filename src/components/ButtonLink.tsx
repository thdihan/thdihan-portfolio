import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
    href: string;
    primary?: boolean;
    children: ReactNode;
};

const ButtonLink = ({ href, primary, children }: ButtonLinkProps) => {
    const external = href.startsWith("http");

    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={cn(
                "inline-flex min-h-12 items-center rounded-sm border px-6 font-bold uppercase transition-colors duration-200",
                primary
                    ? "signal-button border-signal/50 tracking-[.28em]"
                    : "border-line bg-ground text-soft hover:border-soft hover:text-ink"
            )}
        >
            {children}
        </a>
    );
};

export default ButtonLink;
