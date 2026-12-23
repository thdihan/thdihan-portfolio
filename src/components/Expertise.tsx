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
        <div className="reveal grid border border-edge/30 md:grid-cols-3">
            {areas.map(({ Icon, title, tools, description }) => (
                <div
                    key={title}
                    className="border-edge/30 p-[clamp(24px,3vw,40px)] max-md:border-b max-md:last:border-b-0 md:border-r md:last:border-r-0"
                >
                    <Icon
                        aria-hidden="true"
                        className="size-9 text-azure"
                        strokeWidth={1.25}
                    />
                    <h3 className="mt-6 font-display text-[24px] font-semibold leading-[1.25] tracking-[-0.02em]">
                        {title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[15px] leading-normal text-azure">
                        {tools}
                    </p>
                    <p className="mt-5 text-pretty leading-[1.65] text-soft">
                        {description}
                    </p>
                </div>
            ))}
        </div>
        <dl className="reveal mt-10 grid gap-x-[clamp(24px,3vw,40px)] gap-y-7 md:grid-cols-3">
            {skills.map((skill) => (
                <div key={skill.title}>
                    <dt className="font-semibold">{skill.title}</dt>
                    <dd className="mt-1.5 text-pretty leading-[1.65] text-soft">
                        {skill.items}
                    </dd>
                </div>
            ))}
        </dl>
    </Section>
);

export default Expertise;
