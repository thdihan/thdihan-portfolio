"use client";
import { useRef } from "react";
import ButtonLink from "@/components/ButtonLink";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import DotGrid from "./DotGrid";

type HeroProps = { name: string; intro: string; github: string };

const Hero = ({ name, intro, github }: HeroProps) => {
    const root = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            gsap.matchMedia().add(MOTION_OK, () => {
                gsap.from("[data-hero-item]", {
                    opacity: 0,
                    y: 16,
                    duration: 0.7,
                    ease: "power3.out",
                    stagger: 0.12,
                });
            });
        },
        { scope: root }
    );

    return (
        <section
            ref={root}
            id="top"
            className="gutter relative flex min-h-[min(100svh,900px)] items-center justify-center overflow-clip border-b border-line pb-16 pt-32"
        >
            <DotGrid />
            <div className="relative max-w-[900px] text-center">
                <h1 className="text-balance text-[clamp(36px,5.6vw,68px)] font-mono font-bold leading-[1.1] tracking-[-0.03em]">
                    {name}
                </h1>
                <p
                    data-hero-item
                    className="mx-auto mt-6 max-w-[46ch] text-pretty text-[clamp(16px,1.4vw,20px)] leading-[1.6] text-soft"
                >
                    {intro}
                </p>
                <div
                    data-hero-item
                    className="mt-10 flex flex-wrap justify-center gap-3"
                >
                    <ButtonLink href="#work" variant="primary">
                        View work
                    </ButtonLink>
                    <ButtonLink href={github}>GitHub</ButtonLink>
                </div>
            </div>
        </section>
    );
};

export default Hero;
