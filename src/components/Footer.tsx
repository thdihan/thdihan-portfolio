import ButtonLink from "@/components/ButtonLink";
import { links } from "@/lib/links";

const Footer = () => (
    <footer
        id="contact"
        className="footer-dusk px-[clamp(20px,4.5vw,64px)] pb-10 pt-[clamp(54px,9vw,136px)]"
    >
        <div className="mx-auto flex max-w-[1312px] flex-col items-center gap-7 text-center">
            <h2 className="reveal max-w-[1000px] text-balance font-display text-[clamp(36px,6vw,84px)] font-bold leading-[1.05] tracking-[-0.04em]">
                Let’s build something that matters
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
                <ButtonLink href={links.linkedin} primary>
                    LinkedIn
                </ButtonLink>
                <ButtonLink href={links.github}>GitHub</ButtonLink>
            </div>
            <p className="mt-[clamp(34px,7vw,110px)] leading-[normal] text-white">
                Tanvir Hossain Dihan
            </p>
        </div>
    </footer>
);

export default Footer;
