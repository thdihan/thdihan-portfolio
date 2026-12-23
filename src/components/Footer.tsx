import { Linkedin } from "lucide-react";
import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { cvLink, site } from "@/lib/content";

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
            <p className="mt-[clamp(72px,9vw,120px)] border-t border-line py-8 text-sm text-soft">
                {site.name}
            </p>
        </Section>
    </footer>
);

export default Footer;
