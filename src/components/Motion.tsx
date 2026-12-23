"use client";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Runs the scroll animations for the whole page. Sections opt in with data
 * attributes, so the page stays complete and readable without JavaScript.
 *
 * - data-scramble: decodes the text when it comes into view
 * - data-reveal: rises into place
 * - data-draw: grows downwards as the page scrolls
 */
const Motion = () => {
    useGSAP(() => {
        const media = gsap.matchMedia();

        media.add(MOTION_OK, () => {
            gsap.utils.toArray<HTMLElement>("[data-scramble]").forEach((el) => {
                gsap.to(el, {
                    duration: 1,
                    ease: "none",
                    scrambleText: {
                        text: el.textContent ?? "",
                        chars: "01<>/{}=",
                    },
                    scrollTrigger: {
                        trigger: el,
                        start: "top 88%",
                        once: true,
                    },
                });
            });

            const hidden = gsap.utils
                .toArray<HTMLElement>("[data-reveal]")
                .filter((el) => el.getBoundingClientRect().top > innerHeight);
            /* Opacity only: hidden content must stay reachable by keyboard. */
            gsap.set(hidden, { opacity: 0, y: 28 });
            ScrollTrigger.batch(hidden, {
                start: "top 92%",
                once: true,
                onEnter: (items) =>
                    gsap.to(items, {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        ease: "power3.out",
                        stagger: 0.09,
                        overwrite: true,
                        clearProps: "transform,opacity",
                    }),
            });

            gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
                gsap.from(el, {
                    scaleY: 0,
                    transformOrigin: "top",
                    ease: "none",
                    scrollTrigger: {
                        trigger: el.parentElement,
                        start: "top 75%",
                        end: "bottom 60%",
                        scrub: 0.6,
                    },
                });
            });
        });
    });

    return null;
};

export default Motion;
