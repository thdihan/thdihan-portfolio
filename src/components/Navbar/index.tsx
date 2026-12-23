import { links } from "@/lib/links";

const items = [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Security", href: "#security" },
    { label: "Skills", href: "#skills" },
];

const linkStyle =
    "inline-flex min-h-11 items-center text-[15px] font-medium underline-offset-4 transition-colors duration-200";

const Navbar = () => (
    <header className="gutter relative">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 border-b border-edge/[.16] py-3">
            <a href="#top" className={`${linkStyle} text-ink`}>
                Tanvir Hossain Dihan
            </a>
            <nav aria-label="Main" className="flex flex-wrap gap-x-6">
                {items.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className={`${linkStyle} text-soft hover:text-ink`}
                    >
                        {item.label}
                    </a>
                ))}
                <a
                    href={links.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkStyle} text-ink hover:underline max-sm:hidden`}
                >
                    CV
                </a>
            </nav>
        </div>
    </header>
);

export default Navbar;
