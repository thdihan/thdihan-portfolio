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
                "inline-flex min-h-12 items-center rounded-lg border px-5 font-medium transition-colors duration-200",
                primary
                    ? "border-ink bg-ink text-ground hover:border-white hover:bg-white"
                    : "border-edge/40 bg-ground/50 text-ink hover:border-edge/60 hover:bg-ground/80"
            )}
        >
            {children}
        </a>
    );
};

export default ButtonLink;
