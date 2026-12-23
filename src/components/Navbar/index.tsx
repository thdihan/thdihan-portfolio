import { links } from "@/lib/links";
import { cn } from "@/lib/utils";

const items = [
    { label: "Expertise", href: "#expertise" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Security", href: "#security" },
    { label: "Contact", href: "#contact", wideOnly: true },
];

const linkStyle =
    "inline-flex min-h-11 items-center font-mono text-[13px] transition-colors duration-200 sm:text-sm";

const Navbar = () => (
    <header className="site-header gutter z-20 max-sm:absolute max-sm:inset-x-0 sm:sticky sm:top-0 sm:-mb-[68px] sm:h-[68px] sm:bg-ground/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 py-3">
            <a href="#top" className={cn(linkStyle, "text-ink max-sm:text-sm")}>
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
                            "text-[#CFDAF0] hover:text-azure",
                            item.wideOnly && "max-sm:hidden"
                        )}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
            <a
                href={links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(linkStyle, "text-azure hover:text-ink")}
            >
                CV
            </a>
        </div>
    </header>
);

export default Navbar;
