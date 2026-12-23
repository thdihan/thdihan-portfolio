"use client";
import type { MouseEvent } from "react";
import ButtonLink from "@/components/ButtonLink";
import Navbar from "@/components/Navbar";
import { links } from "@/lib/links";
import HeroScreens from "./HeroScreens";

/** Hands the pointer position (-0.5 to 0.5) to CSS, which drifts the screens. */
const trackPointer = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--pointer-x", x.toFixed(3));
    el.style.setProperty("--pointer-y", y.toFixed(3));
};

const Hero = () => (
    <div className="hero-sky" onMouseMove={trackPointer}>
        <Navbar />
        <section className="relative px-[clamp(20px,4.5vw,64px)] pb-[clamp(48px,5.6vw,84px)] pt-[clamp(52px,5.6vw,84px)]">
            <div className="mx-auto flex max-w-[1312px] flex-col items-center text-center">
                <p className="intro mb-[18px] font-mono text-lg leading-[normal] text-azure">
                    Hi there, I am
                </p>
                <h1 className="font-display text-[clamp(39px,7vw,98px)] font-bold leading-[1.04] tracking-[-0.04em]">
                    <span className="word">
                        <span>Tanvir</span>
                    </span>{" "}
                    <span className="word">
                        <span>Hossain</span>
                    </span>{" "}
                    <span className="word text-[#86BFFF]">
                        <span>Dihan</span>
                    </span>
                </h1>
                <p className="intro mt-[22px] max-w-[760px] text-balance text-[clamp(20px,1.9vw,26px)] font-medium leading-[1.45] [--delay:.5s]">
                    Software engineer building full-stack web and mobile apps,
                    and learning cyber security.
                </p>
                <div className="intro mt-8 flex flex-wrap justify-center gap-3 [--delay:.62s]">
                    <ButtonLink href="#work" primary>
                        View my work
                    </ButtonLink>
                    <ButtonLink href={links.cv}>Download CV</ButtonLink>
                    <ButtonLink href={links.github}>GitHub</ButtonLink>
                </div>
                <div className="mt-[clamp(40px,4.4vw,64px)] w-full">
                    <HeroScreens />
                </div>
            </div>
        </section>
    </div>
);

export default Hero;
