import { Linkedin } from "lucide-react";
import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { cvLink, site } from "@/lib/content";

const pages = [
    { label: "Home", href: "/" },
    { label: "Research", href: site.home.research },
    { label: "Blog", href: site.home.blog },
];

const Footer = () => (
    <footer>
        <Section
            id="contact"
            title={site.contact.title}
            intro={site.contact.text}
        >
            <div className="flex flex-wrap gap-3">
                <ButtonLink href={site.links.linkedin} variant="linkedin">
                    <Linkedin aria-hidden="true" className="size-5" />
                    LinkedIn
                </ButtonLink>
                <ButtonLink href={site.links.github}>GitHub</ButtonLink>
                {cvLink && <ButtonLink href={cvLink}>CV</ButtonLink>}
            </div>
            <div className="mt-[clamp(72px,9vw,120px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-6 text-sm text-soft">
                <p>{site.name}</p>
                <nav aria-label="Site" className="flex gap-6">
                    {pages.map(
                        (page) =>
                            page.href && (
                                <a
                                    key={page.label}
                                    href={page.href}
                                    className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-signal"
                                >
                                    {page.label}
                                </a>
                            )
                    )}
                </nav>
            </div>
        </Section>
    </footer>
);

export default Footer;
