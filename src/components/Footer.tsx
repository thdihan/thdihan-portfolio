import ButtonLink from "@/components/ButtonLink";
import { links } from "@/lib/links";

const Footer = () => (
    <footer
        id="contact"
        className="footer-dusk gutter mt-[clamp(72px,9vw,128px)] pb-10 pt-[clamp(56px,7vw,96px)]"
    >
        <div className="mx-auto max-w-[1120px]">
            <div className="reveal flex flex-wrap items-end justify-between gap-8">
                <div>
                    <h2 className="font-display text-[clamp(28px,3vw,40px)] font-semibold leading-[1.15] tracking-[-0.025em]">
                        Get in touch
                    </h2>
                    <p className="mt-3 max-w-[44ch] text-lg leading-[1.6] text-[#CFDAF0]">
                        I’m based in Bangladesh and open to collaborating on web
                        and mobile products.
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <ButtonLink href={links.linkedin} primary>
                        LinkedIn
                    </ButtonLink>
                    <ButtonLink href={links.github}>GitHub</ButtonLink>
                    <ButtonLink href={links.cv}>Download CV</ButtonLink>
                </div>
            </div>
            <p className="mt-[clamp(56px,7vw,96px)] text-[15px] text-[#CFDAF0]">
                Tanvir Hossain Dihan
            </p>
        </div>
    </footer>
);

export default Footer;
