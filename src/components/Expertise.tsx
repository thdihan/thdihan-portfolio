import { cn } from "@/lib/utils";
import Section, { SectionTitle } from "./Section";

const areas = [
    {
        title: "Frontend",
        subtitle: "React, Next.js",
        description:
            "Passionate about UI and UX. Over 5 years with HTML, CSS, JavaScript, React and Next.js.",
        color: "text-azure",
        wide: true,
    },
    {
        title: "Mobile",
        subtitle: "Flutter for Android and iOS",
        description: "One codebase, two platforms, with Flutter.",
        color: "text-mango",
        wide: false,
    },
    {
        title: "Software",
        subtitle: "Functional and object-oriented",
        description: "Dart, Python, Java, JavaScript and TypeScript.",
        color: "text-blush",
        wide: false,
    },
    {
        title: "Backend",
        subtitle: "Node.js, Express, Prisma",
        description:
            "APIs and databases with PostgreSQL, MySQL, MongoDB and Firebase, shipped with Docker on Linux.",
        color: "text-mint",
        wide: true,
    },
];

const Expertise = () => (
    <Section id="expertise">
        <SectionTitle>From database to pixels to phone</SectionTitle>
        <div className="flex flex-wrap gap-6">
            {areas.map((area) => (
                <div
                    key={area.title}
                    className={cn(
                        "panel lift reveal flex min-w-[min(100%,300px)] flex-col gap-[18px] p-[clamp(24px,2.6vw,38px)]",
                        area.wide ? "tile-wide" : "tile-narrow"
                    )}
                >
                    <div>
                        <h3
                            className={cn(
                                "font-display text-[clamp(26px,2.4vw,34px)] font-bold leading-[1.15] tracking-[-0.03em]",
                                area.color
                            )}
                        >
                            {area.title}
                        </h3>
                        <p className="mt-1.5 text-[19px] font-semibold leading-[normal]">
                            {area.subtitle}
                        </p>
                    </div>
                    <p className="font-mono leading-[1.7] text-[#D2DCF0]">
                        <span className="text-dim">&lt;p&gt;</span>
                        <span className="block pl-[2ch]">
                            {area.description}
                        </span>
                        <span className="text-dim">&lt;/p&gt;</span>
                    </p>
                </div>
            ))}
        </div>
    </Section>
);

export default Expertise;
