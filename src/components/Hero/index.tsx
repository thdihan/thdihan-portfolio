import Image from "next/image";
import stack from "@/assets/renders/stack.webp";
import ButtonLink from "@/components/ButtonLink";
import { links } from "@/lib/links";

const Hero = () => (
    <section
        id="top"
        className="hero-dusk gutter relative flex min-h-[min(100svh,1000px)] items-center justify-center overflow-clip pb-16 pt-32"
    >
        <div className="hero-stack pointer-events-none absolute inset-0 flex items-center justify-center">
            <Image
                src={stack}
                alt=""
                priority
                sizes="(max-width: 768px) 115vw, 820px"
                className="w-[min(820px,115vw)] max-w-none brightness-[.85]"
            />
        </div>
        <div className="relative text-center">
            <h1 className="font-display text-[clamp(52px,9.4vw,144px)] font-semibold uppercase leading-[.98] tracking-[-0.03em] [text-shadow:0_0_.08em_rgba(5,10,26,.45)]">
                <span className="word">
                    <span>Tanvir</span>
                </span>
                <br />
                <span className="word">
                    <span>Hossain</span>
                </span>{" "}
                <span className="word">
                    <span>Dihan</span>
                </span>
            </h1>
            <p className="intro mt-7 text-balance font-mono text-[clamp(16px,1.6vw,22px)] leading-[1.6] [--delay:.4s] [text-shadow:0_2px_16px_rgba(5,10,26,.8)]">
                Software engineer for web and mobile, learning cyber security
            </p>
            <div className="intro mt-9 flex flex-wrap justify-center gap-3 [--delay:.5s]">
                <ButtonLink href="#work" primary>
                    View work
                </ButtonLink>
                <ButtonLink href={links.github}>GitHub</ButtonLink>
            </div>
        </div>
    </section>
);

export default Hero;
