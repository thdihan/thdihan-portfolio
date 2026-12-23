const items = [
    { label: "Expertise", href: "#expertise" },
    { label: "Work", href: "#work" },
    { label: "Security", href: "#security" },
    { label: "Skills", href: "#skills" },
];

const Navbar = () => (
    <header className="relative px-[clamp(20px,4.5vw,64px)] pt-[22px]">
        <div className="panel mx-auto flex max-w-[820px] flex-wrap items-center justify-between gap-x-5 rounded-[18px] py-1.5 pl-5 pr-2.5">
            <span className="font-mono text-[17px] font-semibold">thdihan</span>
            <nav aria-label="Main" className="-ml-2 flex flex-wrap">
                {items.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className="inline-flex min-h-11 items-center px-[clamp(8px,1vw,14px)] font-medium underline-offset-[.2em] hover:underline"
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
        </div>
    </header>
);

export default Navbar;
