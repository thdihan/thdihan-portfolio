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
        <ol className="border-b border-edge/[.16]">
            {entries.map((entry) => (
                <li
                    key={entry.role}
                    className="reveal grid gap-x-8 gap-y-2 border-t border-edge/[.16] py-8 md:grid-cols-[200px_1fr_1.5fr]"
                >
                    <p className="text-[15px] leading-[1.7] text-dim">
                        {entry.period}
                    </p>
                    <div>
                        <h3 className="text-lg font-semibold leading-[1.4]">
                            {entry.role}
                        </h3>
                        <p className="mt-0.5 leading-normal text-soft">
                            {entry.place}
                        </p>
                    </div>
                    <div className="leading-[1.65] text-soft max-md:mt-2">
                        <p className="max-w-[62ch] text-pretty">
                            {entry.description}
                        </p>
                        {entry.link && (
                            <a
                                href={entry.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 inline-flex min-h-11 items-center font-medium text-azure underline-offset-4 hover:underline"
                            >
                                {entry.link.label}
                            </a>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    </Section>
);

export default Experience;
