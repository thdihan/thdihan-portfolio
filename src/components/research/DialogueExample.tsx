"use client";
import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Message = { from: "Patient" | "Psychiatrist"; text: string };

/* Written for this page, following the rule the study gives the model:
   split the message up, and add no new details. */
const examples: Record<"Single turn" | "Multi-turn", Message[]> = {
    "Single turn": [
        {
            from: "Patient",
            text: "I haven’t been sleeping well since my exams started. I lie awake thinking about everything I could get wrong, and by morning I’m too tired to study.",
        },
        {
            from: "Psychiatrist",
            text: "That sounds exhausting. Worries often feel louder at night. Setting aside time to wind down before bed may help.",
        },
    ],
    "Multi-turn": [
        { from: "Patient", text: "I haven’t been sleeping well." },
        {
            from: "Psychiatrist",
            text: "I’m sorry to hear that. When did it start?",
        },
        { from: "Patient", text: "When my exams started." },
        {
            from: "Psychiatrist",
            text: "What is on your mind when you lie awake?",
        },
        { from: "Patient", text: "Everything I could get wrong." },
        {
            from: "Psychiatrist",
            text: "That sounds exhausting. How do you feel by morning?",
        },
        { from: "Patient", text: "Too tired to study." },
    ],
};

type View = keyof typeof examples;
const views = Object.keys(examples) as View[];

/** Shows one exchange before and after it is expanded. */
const DialogueExample = () => {
    const root = useRef<HTMLElement>(null);
    const [view, setView] = useState<View>("Multi-turn");

    useGSAP(
        () => {
            gsap.matchMedia().add(MOTION_OK, () => {
                gsap.from("[data-message]", {
                    opacity: 0,
                    y: 14,
                    duration: 0.45,
                    ease: "power2.out",
                    stagger: 0.12,
                });
            });
        },
        { scope: root, dependencies: [view], revertOnUpdate: true }
    );

    return (
        <figure
            ref={root}
            className="rounded-sm border border-line bg-panel p-4 sm:p-6"
        >
            <div
                role="group"
                aria-label="Conversation format"
                className="grid grid-cols-2 gap-1 rounded-sm border border-line bg-ground p-1"
            >
                {views.map((name) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={view === name}
                        onClick={() => setView(name)}
                        className={cn(
                            "min-h-11 rounded-sm font-bold transition-colors duration-200",
                            view === name
                                ? "bg-signal text-ground"
                                : "text-soft hover:text-ink"
                        )}
                    >
                        {name}
                    </button>
                ))}
            </div>
            <ol
                aria-live="polite"
                className="mt-5 grid min-h-[32rem] content-start gap-2.5 sm:min-h-[27rem]"
            >
                {examples[view].map((message) => (
                    <li
                        key={message.text}
                        data-message
                        className={cn(
                            "max-w-[88%] rounded-sm border px-4 py-2.5 text-[15px] leading-normal",
                            message.from === "Patient"
                                ? "justify-self-start border-line bg-ground"
                                : "justify-self-end border-signal/40 bg-signal/10"
                        )}
                    >
                        <span className="sr-only">{message.from}: </span>
                        {message.text}
                    </li>
                ))}
            </ol>
            <figcaption className="mt-4 border-t border-line pt-4 text-sm leading-normal text-soft">
                Patient on the left, psychiatrist on the right. A short example
                written for this page, not taken from the data.
            </figcaption>
        </figure>
    );
};

export default DialogueExample;
