import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
    primary: "signal-button border-signal/50 tracking-[.28em]",
    linkedin:
        "border-[#0A66C2] bg-[#0A66C2] text-white hover:border-[#004182] hover:bg-[#004182]",
    outline: "border-line bg-ground text-soft hover:border-soft hover:text-ink",
};

type ButtonLinkProps = {
    href: string;
    variant?: keyof typeof variants;
    children: ReactNode;
};

const ButtonLink = ({
    href,
    variant = "outline",
    children,
}: ButtonLinkProps) => {
    const external = href.startsWith("http");

    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={cn(
                "inline-flex min-h-12 items-center rounded-sm border px-6 font-bold uppercase transition-colors duration-200",
                variants[variant]
            )}
        >
            {children}
        </a>
    );
};

export default ButtonLink;
