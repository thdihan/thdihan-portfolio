import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
    primary: "textured-button tracking-[.28em]",
    linkedin: "textured-button textured-button-blue tracking-[.28em]",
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
    const external = !href.startsWith("#");

    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={cn(
                "inline-flex min-h-12 items-center gap-3 rounded-sm border px-6 font-mono font-bold uppercase transition-colors duration-200",
                variants[variant]
            )}
        >
            {children}
        </a>
    );
};

export default ButtonLink;
