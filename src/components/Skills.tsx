import Section from "./Section";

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
        skills: ["Git", "Docker", "Prisma", "Mongoose", "Redux", "Linux"],
    },
];

const Skills = () => (
    <Section id="skills" title="Skills">
        <dl className="border-b border-edge/[.16]">
            {categories.map((category) => (
                <div
                    key={category.title}
                    className="reveal grid gap-x-8 gap-y-1 border-t border-edge/[.16] py-5 md:grid-cols-[200px_1fr]"
                >
                    <dt className="leading-[1.7] text-dim">{category.title}</dt>
                    <dd className="text-lg leading-[1.6]">
                        {category.skills.join(", ")}
                    </dd>
                </div>
            ))}
        </dl>
    </Section>
);

export default Skills;
