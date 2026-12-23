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
                "press rounded-[14px] border px-[25px] py-[15px] text-[17px] font-semibold underline-offset-[.2em] hover:underline",
                primary
                    ? "border-blue-500 bg-blue-500 text-[#071022] shadow-[0_10px_24px_-12px_rgba(2,6,18,.8)]"
                    : "border-edge/30 bg-edge/[.08] text-ink"
            )}
        >
            {children}
        </a>
    );
};

export default ButtonLink;
