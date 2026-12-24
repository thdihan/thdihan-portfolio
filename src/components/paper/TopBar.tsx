import { site } from "@/lib/content";
import { cn } from "@/lib/utils";
import ModeSwitch from "./ModeSwitch";

const pages = [
    { label: "Portfolio", href: site.home.portfolio },
    { label: "Research", href: site.home.research },
    { label: "Blog", href: site.home.blog },
];

type TopBarProps = { current: "Research" | "Blog" };

/** The way to the other pages, and the light and dark switch. */
const TopBar = ({ current }: TopBarProps) => (
    <header className="border-b border-paper-line bg-paper-panel print:hidden">
        <nav
            aria-label="Site"
            className="mx-auto flex min-h-[68px] max-w-[1360px] items-center gap-x-2.5 px-4 text-xs font-mono font-bold uppercase min-[360px]:gap-x-4 min-[360px]:text-[13px] min-[400px]:gap-x-5 sm:gap-x-7 sm:px-6 sm:text-sm"
        >
            <a
                href="/"
                aria-label="Home"
                className="grid size-11 shrink-0 place-items-center rounded-sm border border-paper-accent bg-paper-tint text-paper-accent"
            >
                TD
            </a>
            {pages.map(
                (page) =>
                    page.href && (
                        <a
                            key={page.label}
                            href={page.href}
                            className={cn(
                                "inline-flex min-h-11 items-center transition-colors duration-150",
                                page.label === current
                                    ? "text-paper-accent"
                                    : "text-paper-soft hover:text-paper-ink"
                            )}
                        >
                            {page.label}
                        </a>
                    )
            )}
            <div className="ml-auto">
                <ModeSwitch />
            </div>
        </nav>
    </header>
);

export default TopBar;
