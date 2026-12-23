import { Plus } from "lucide-react";
import Section from "./Section";

const entries = [
    {
        period: "Aug 2024 to Sep 2025",
        role: "Director, Technical Affairs",
        place: "IUT Computer Society",
        description:
            "Led technical decisions and infrastructure planning for the society’s events and platforms. Helped organise the 11th National ICT Fest and taught MERN stack sessions to junior members.",
    },
    {
        period: "May to Jun 2024",
        role: "Flutter Developer Intern",
        place: "Battery Low Interactive Ltd., Dhaka",
        description:
            "Developed Android applications in Flutter, including a multiplayer historical card game. Built responsive interfaces, state management and REST API integrations.",
    },
    {
        period: "2021 to 2025",
        role: "BSc in Computer Science and Engineering",
        place: "Islamic University of Technology",
        description:
            "Thesis: a framework for multi-turn mental health dialogue expansion and LLM-based evaluation. Fine-tuned a LLaMA model to simulate patients and scored conversations with psychology-aligned metrics.",
        link: {
            label: "Read the thesis code",
            href: "https://github.com/thdihan/thesis-a-framework-for-multi-turn-mental-health-dialogue-expansion-and-llm-based-evaluation",
        },
    },
];

const Experience = () => (
    <Section id="experience" title="Experience and education">
        <div className="mx-auto grid max-w-[880px] gap-3">
            {entries.map((entry, index) => (
                <details
                    key={entry.role}
                    open={index === 0}
                    className="entry reveal rounded-lg bg-[#132B5C]"
                >
                    <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-x-6 px-[clamp(18px,2.4vw,28px)] py-4 [&::-webkit-details-marker]:hidden">
                        <span className="grow">
                            <span className="block text-lg font-semibold leading-[1.4]">
                                {entry.role}
                            </span>
                            <span className="block leading-normal text-[#CFDAF0]">
                                {entry.place}
                            </span>
                            <span className="mt-1 block font-mono text-sm text-azure sm:hidden">
                                {entry.period}
                            </span>
                        </span>
                        <span className="shrink-0 font-mono text-sm text-azure max-sm:hidden">
                            {entry.period}
                        </span>
                        <Plus
                            aria-hidden="true"
                            className="entry-icon size-5 shrink-0 text-azure"
                        />
                    </summary>
                    <div className="border-t border-edge/20 px-[clamp(18px,2.4vw,28px)] pb-6 pt-5 leading-[1.65] text-[#CFDAF0]">
                        <p className="max-w-[68ch] text-pretty">
                            {entry.description}
                        </p>
                        {entry.link && (
                            <a
                                href={entry.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-flex min-h-11 items-center font-medium text-azure underline-offset-4 hover:underline"
                            >
                                {entry.link.label}
                            </a>
                        )}
                    </div>
                </details>
            ))}
        </div>
    </Section>
);

export default Experience;
