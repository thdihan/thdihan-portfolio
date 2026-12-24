import {
    Code,
    Database,
    FileText,
    type LucideIcon,
    MonitorPlay,
    Play,
    Presentation,
} from "lucide-react";
import type { Work } from "@/lib/content";
import { cn } from "@/lib/utils";
import Pending from "@/components/paper/Pending";

const kindColors: Record<Work["kind"], string> = {
    "Undergrad thesis": "bg-[#0F6B50]",
    "Post-grad thesis": "bg-[#0A58A8]",
    Paper: "bg-[#6A4FA3]",
    Project: "bg-[#8C3B2A]",
};

/** The type of work, whether it is still to be added, and its year. */
export const WorkLabels = ({ work }: { work: Work }) => (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <p
            className={cn(
                "rounded-sm px-2.5 font-bold leading-7 text-white",
                kindColors[work.kind]
            )}
        >
            {work.kind}
        </p>
        {work.pending && <Pending />}
        {work.year && <p className="ml-auto text-paper-soft">{work.year}</p>}
    </div>
);

/** Lists the authors with the owner of this profile in bold. */
export const Authors = ({ names, owner }: { names: string; owner: string }) => (
    <>
        {names.split(",").map((name, index) => (
            <span key={name}>
                {index > 0 && ", "}
                {name.trim() === owner ? (
                    <strong className="text-paper-ink">{owner}</strong>
                ) : (
                    name.trim()
                )}
            </span>
        ))}
    </>
);

/** Small labels, such as topics or tools. */
export const Tags = ({ label, names }: { label: string; names: string[] }) => (
    <ul aria-label={label} className="flex flex-wrap gap-2 text-sm leading-7">
        {names.map((name) => (
            <li key={name} className="rounded-sm bg-paper-tint px-2.5">
                {name}
            </li>
        ))}
    </ul>
);

const linkIcons: Record<Work["links"][number]["title"], LucideIcon> = {
    Paper: FileText,
    Code,
    Slides: Presentation,
    Dataset: Database,
    Video: Play,
    Demo: MonitorPlay,
};

/** A link button. Without an address, it shows what is still to come. */
const WorkLink = ({ title, link }: Work["links"][number]) => {
    const Icon = linkIcons[title];
    const style =
        "inline-flex min-h-11 items-center gap-2 rounded-sm border px-3.5 text-sm font-bold";
    const icon = <Icon aria-hidden="true" className="size-4" />;

    if (!link)
        return (
            <span
                title="Link to be added"
                className={cn(
                    style,
                    "border-dashed border-paper-line text-paper-soft"
                )}
            >
                {icon}
                {title}
                <span className="sr-only">, link to be added</span>
            </span>
        );
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                style,
                "border-paper-accent text-paper-accent transition-colors duration-150 hover:bg-paper-accent hover:text-paper-panel"
            )}
        >
            {icon}
            {title}
        </a>
    );
};

export const WorkLinks = ({ links }: { links: Work["links"] }) =>
    links.length > 0 && (
        <div className="flex flex-wrap gap-2 print:hidden">
            {links.map((link) => (
                <WorkLink key={link.title} {...link} />
            ))}
        </div>
    );
