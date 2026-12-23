import { Linkedin } from "lucide-react";
import ButtonLink from "@/components/ButtonLink";
import Section from "@/components/Section";
import { links } from "@/lib/links";

const Footer = () => (
    <footer>
        <Section
            id="contact"
            title="Open to new projects"
            intro="Need help with a web or mobile product? I’m based in Bangladesh, and LinkedIn is the best place to reach me."
        >
            <div className="flex flex-wrap gap-3">
                <ButtonLink href={links.linkedin} variant="linkedin">
                    <Linkedin aria-hidden="true" className="size-5" />
                    LinkedIn
                </ButtonLink>
                <ButtonLink href={links.github}>GitHub</ButtonLink>
                <ButtonLink href={links.cv}>CV</ButtonLink>
            </div>
            <p className="mt-[clamp(72px,9vw,120px)] border-t border-line py-8 text-sm text-soft">
                Tanvir Hossain Dihan
            </p>
        </Section>
    </footer>
);

export default Footer;
