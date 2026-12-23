import Section, { SectionTitle } from "./Section";

const categories = [
    {
        title: "Languages",
        skills: [
            "TypeScript",
            "JavaScript",
            "Python",
            "Java",
            "Dart",
            "C",
            "C++",
            "C#",
            "SQL",
            "Bash",
        ],
    },
    {
        title: "Frameworks",
        skills: [
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "Flutter",
            "Tailwind CSS",
            "Material UI",
            "Bootstrap",
        ],
    },
    {
        title: "Databases",
        skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"],
    },
    {
        title: "Tools",
        skills: [
            "Git and GitHub",
            "Docker",
            "Prisma",
            "Mongoose",
            "Redux",
            "Linux (Ubuntu, Fedora, AlmaLinux)",
        ],
    },
];

const Skills = () => (
    <Section id="skills">
        <SectionTitle>For some people, learning is a passion</SectionTitle>
        <div className="border-b border-edge/[.18]">
            {categories.map((category) => (
                <div
                    key={category.title}
                    className="reveal flex flex-wrap gap-x-10 gap-y-3.5 border-t border-edge/[.18] py-[26px]"
                >
                    <h3 className="flex-[1_1_240px] font-display text-[22px] font-bold leading-[1.4] tracking-[-0.02em]">
                        {category.title}
                    </h3>
                    <ul className="flex flex-[3_1_300px] flex-wrap gap-2.5">
                        {category.skills.map((skill) => (
                            <li
                                key={skill}
                                className="rounded-[11px] bg-blue-500/[.16] px-[15px] py-2 text-[17px] font-medium leading-[normal] text-[#B9D4FF]"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </Section>
);

export default Skills;
