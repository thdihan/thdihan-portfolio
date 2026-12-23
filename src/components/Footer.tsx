import { links } from "@/lib/links";

const contacts = [
    { label: "LinkedIn", href: links.linkedin },
    { label: "GitHub", href: links.github },
    { label: "CV", href: links.cv },
];

const Footer = () => (
    <footer
        id="contact"
        className="footer-dusk gutter mt-[clamp(96px,12vw,176px)] pb-10 pt-[clamp(80px,9vw,136px)]"
    >
        <div className="mx-auto max-w-[1200px]">
            <div className="reveal grid gap-x-12 gap-y-12 md:grid-cols-[1.4fr_1fr] md:items-end">
                <div>
                    <h2 className="text-balance font-display text-[clamp(36px,5.2vw,72px)] font-semibold leading-[1.06] tracking-[-0.035em]">
                        Open to new projects
                    </h2>
                    <p className="mt-5 max-w-[44ch] text-pretty text-lg leading-[1.6] text-[#CFDAF0]">
                        Need help with a web or mobile product? I’m based in
                        Bangladesh, and LinkedIn is the best place to reach me.
                    </p>
                </div>
                <ul>
                    {contacts.map((contact) => (
                        <li
                            key={contact.label}
                            className="border-b border-edge/30"
                        >
                            <a
                                href={contact.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block py-4 font-mono text-[clamp(20px,2vw,26px)] leading-normal transition-colors duration-200 hover:text-azure"
                            >
                                {contact.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <p className="mt-[clamp(56px,7vw,96px)] text-[15px] text-[#CFDAF0]">
                Tanvir Hossain Dihan
            </p>
        </div>
    </footer>
);

export default Footer;
