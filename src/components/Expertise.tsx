import { MonitorSmartphone, ShieldCheck, SquareCode } from "lucide-react";
import Section from "./Section";

const areas = [
    {
        Icon: SquareCode,
        title: "Web development",
        tools: "React, Next.js, Node.js",
        description:
            "Full-stack products from database schema to interface, with typed code, authentication and validation.",
    },
    {
        Icon: MonitorSmartphone,
        title: "Mobile development",
        tools: "Flutter, Dart, Firebase",
        description:
            "Android apps with responsive layouts, REST APIs and real-time multiplayer.",
    },
    {
        Icon: ShieldCheck,
        title: "Cyber security",
        tools: "Learning now",
        description:
            "Studying how applications are attacked, so the code I write is harder to break.",
    },
];

const skills = [
    {
        title: "Languages",
        items: "TypeScript, JavaScript, Python, Java, Dart, C, C++, C#, SQL, Bash",
    },
    {
        title: "Frameworks",
        items: "Express.js, Tailwind CSS, Material UI, Bootstrap, Redux",
    },
    {
        title: "Data and tools",
        items: "PostgreSQL, MySQL, MongoDB, Prisma, Mongoose, Docker, Git, Linux",
    },
];

const Expertise = () => (
    <Section id="expertise" title="Expertise">
        <div className="grid gap-3 md:grid-cols-3">
            {areas.map(({ Icon, title, tools, description }) => (
                <div
                    key={title}
                    data-reveal
                    className="rounded-sm border border-line bg-panel p-6"
                >
                    <Icon
                        aria-hidden="true"
                        className="size-8 text-signal"
                        strokeWidth={1.25}
                    />
                    <h3 className="mt-6 text-xl font-bold leading-[1.3] tracking-[-0.02em]">
                        {title}
                    </h3>
                    <p className="mt-1 text-sm leading-normal text-signal">
                        {tools}
                    </p>
                    <p className="mt-4 text-pretty leading-[1.65] text-soft">
                        {description}
                    </p>
                </div>
            ))}
        </div>
        <dl
            data-reveal
            className="mt-3 rounded-sm border border-line bg-panel px-6"
        >
            {skills.map((skill) => (
                <div
                    key={skill.title}
                    className="grid gap-x-8 gap-y-1 border-b border-line py-4 last:border-b-0 md:grid-cols-[180px_1fr]"
                >
                    <dt className="leading-[1.65] text-signal">
                        {skill.title}
                    </dt>
                    <dd className="text-pretty leading-[1.65]">
                        {skill.items}
                    </dd>
                </div>
            ))}
        </dl>
    </Section>
);

export default Expertise;
