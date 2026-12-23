"use client";
import { useRef } from "react";
import ButtonLink from "@/components/ButtonLink";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { links } from "@/lib/links";
import CodeRain from "./CodeRain";

const NAME = "Tanvir Hossain Dihan";

const Hero = () => {
    const root = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            gsap.matchMedia().add(MOTION_OK, () => {
                gsap.timeline()
                    .to("[data-hero-name]", {
                        duration: 1.5,
                        ease: "none",
                        scrambleText: {
                            text: NAME,
                            chars: "01<>/{}=#",
                            speed: 0.6,
                        },
                    })
                    .from(
                        "[data-hero-item]",
                        {
                            opacity: 0,
                            y: 16,
                            duration: 0.7,
                            ease: "power3.out",
                            stagger: 0.12,
                        },
                        0.5
                    );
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
            <CodeRain />
            <div className="relative max-w-[900px] text-center">
                <h1
                    aria-label={NAME}
                    className="text-balance text-[clamp(36px,5.6vw,68px)] font-bold leading-[1.1] tracking-[-0.03em]"
                >
                    <span aria-hidden="true" data-hero-name>
                        {NAME}
                    </span>
                </h1>
                <p
                    data-hero-item
                    className="mx-auto mt-6 max-w-[46ch] text-pretty text-[clamp(16px,1.4vw,20px)] leading-[1.6] text-soft"
                >
                    Software engineer building web and mobile products, and
                    learning cyber security.
                </p>
                <div
                    data-hero-item
                    className="mt-10 flex flex-wrap justify-center gap-3"
                >
                    <ButtonLink href="#work" primary>
                        View work
                    </ButtonLink>
                    <ButtonLink href={links.github}>GitHub</ButtonLink>
                </div>
            </div>
        </section>
    );
};

export default Hero;
