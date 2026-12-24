import { site } from "@/lib/content";
import { cn } from "@/lib/utils";
import ModeSwitch from "./ModeSwitch";
import { researchPath } from "./paths";

const navLink =
    "inline-flex min-h-11 items-center text-paper-soft transition-colors duration-150 hover:text-paper-ink";

/** The way to the other pages, and the light and dark switch. */
const TopBar = () => (
    <header className="border-b border-paper-line bg-paper-panel print:hidden">
        <nav
            aria-label="Site"
            className="mx-auto flex min-h-[68px] max-w-[1360px] flex-wrap items-center gap-x-7 px-4 text-sm font-bold uppercase sm:px-6"
        >
            <a
                href="/"
                aria-label="Home"
                className="grid size-11 place-items-center rounded-sm border border-paper-accent bg-paper-tint text-paper-accent"
            >
                TD
            </a>
            <a href={site.home.portfolio} className={navLink}>
                Portfolio
            </a>
            <a href={researchPath} className={cn(navLink, "text-paper-accent")}>
                Research
            </a>
            <div className="ml-auto">
                <ModeSwitch />
            </div>
        </nav>
    </header>
);

export default TopBar;
