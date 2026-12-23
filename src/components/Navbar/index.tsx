import { cvLink } from "@/lib/content";
import { cn } from "@/lib/utils";

const items = [
    { label: "Expertise", href: "#expertise" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Security", href: "#security" },
    { label: "Contact", href: "#contact", wideOnly: true },
];

const linkStyle =
    "inline-flex min-h-11 items-center text-[13px] font-bold uppercase transition-colors duration-200";

const Navbar = () => (
    <header className="gutter z-20 border-b border-line bg-ground max-sm:absolute max-sm:inset-x-0 sm:sticky sm:top-0 sm:-mb-[69px] sm:h-[69px]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 py-3">
            <a href="#top" className={cn(linkStyle, "gap-3 text-ink")}>
                <span
                    aria-hidden="true"
                    className="grid size-8 place-items-center rounded-sm border border-signal bg-signal/15 text-xs text-signal"
                >
                    TD
                </span>
                Tanvir Dihan
            </a>
            <nav
                aria-label="Main"
                className="flex flex-wrap gap-x-4 max-sm:order-last max-sm:w-full max-sm:justify-between sm:gap-x-7"
            >
                {items.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className={cn(
                            linkStyle,
                            "text-soft hover:text-signal",
                            item.wideOnly && "max-sm:hidden"
                        )}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
            {cvLink && (
                <a
                    href={cvLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(linkStyle, "text-signal hover:text-ink")}
                >
                    CV
                </a>
            )}
        </div>
    </header>
);

export default Navbar;
