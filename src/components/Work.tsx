import Image, { type StaticImageData } from "next/image";
import cards from "@/assets/renders/polashi.webp";
import blocks from "@/assets/renders/website-builder.webp";
import fitnessShop from "@/assets/renders/fitness-shop.webp";
import healthConnect from "@/assets/renders/health-connect.webp";
import insightForm from "@/assets/renders/insight-form.webp";
import kothaBritto from "@/assets/renders/kotha-britto.webp";
import { cn } from "@/lib/utils";

type Project = {
    title: string;
    kind: string;
    description: string;
    technologies: string;
    github?: string;
    image: StaticImageData;
    alt: string;
};

const featured: Project = {
    title: "Insight Form",
    kind: "Form builder",
    description:
        "Clients build their own forms from sections and five field types, reorder fields by dragging, then share a link and collect responses.",
    technologies: "Next.js, React Hook Form, Prisma, PostgreSQL",
    github: "https://github.com/thdihan/insight-forms",
    image: insightForm,
    alt: "Insight Form's builder on a laptop, with the finished form on a phone",
};

const projects: Project[] = [
    {
        title: "Health Connect",
        kind: "Telemedicine platform",
        description:
            "Patients find a doctor, book an appointment, then consult over video and chat. Doctors write e-prescriptions from their own dashboard.",
        technologies: "React, Node.js, Express, Prisma, PostgreSQL",
        github: "https://github.com/thdihan/health-connect-backend-nodejs",
        image: healthConnect,
        alt: "Health Connect's doctor search on a tablet",
    },
    {
        title: "Kotha-Britto",
        kind: "Banglish language platform",
        description:
            "Turns Banglish, Bangla typed in Roman letters, into Bangla script. Retrieval-augmented generation gives its chatbot the right context.",
        technologies: "Gemini, React, Redux Toolkit, Express, MongoDB",
        image: kothaBritto,
        alt: "Kotha-Britto's table of Banglish and Bangla sentences on a tablet",
    },
    {
        title: "PH Fitness Shop",
        kind: "E-commerce demo",
        description:
            "Search, category filters, cart and checkout, plus an admin area for products and stock.",
        technologies: "React, Redux Toolkit, Express, MongoDB",
        github: "https://github.com/thdihan/ph-fitness-shop",
        image: fitnessShop,
        alt: "PH Fitness Shop's product editor on a laptop",
    },
    {
        title: "Polashi",
        kind: "Multiplayer mobile game",
        description:
            "A hidden-role card game about the Battle of Polashi, played together from separate phones.",
        technologies: "Flutter, Dart, Firebase",
        github: "https://github.com/thdihan/polashi_flutter_game",
        image: cards,
        alt: "Three playing cards titled Polashi in Bangla",
    },
    {
        title: "Portfolio Website Builder",
        kind: "Site builder",
        description:
            "Drag sections into place and choose a theme to put together a portfolio site.",
        technologies: "Next.js, TypeScript, Tailwind CSS",
        image: blocks,
        alt: "Blocks being arranged into a page layout",
    },
];

const Details = ({ project }: { project: Project }) => (
    <>
        <p className="font-mono text-sm text-azure">{project.kind}</p>
        <h3 className="mt-2 font-display text-[24px] font-semibold leading-[1.25] tracking-[-0.02em]">
            {project.title}
        </h3>
        <p className="mt-3 max-w-[56ch] text-pretty leading-[1.65] text-soft">
            {project.description}
        </p>
        <p className="mt-4 text-[15px] leading-normal">
            {project.technologies}
        </p>
        {project.github && (
            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View code for ${project.title}`}
                className="mt-2 inline-flex min-h-11 items-center font-medium text-azure underline-offset-4 hover:underline"
            >
                View code
            </a>
        )}
    </>
);

const Work = () => (
    <section
        id="work"
        className="gutter overflow-x-clip pt-[clamp(96px,12vw,176px)]"
    >
        <div className="mx-auto max-w-[1200px]">
            <div className="grid items-center gap-x-8 gap-y-10 md:grid-cols-[1fr_1.45fr]">
                <div className="reveal">
                    <h2 className="font-display text-[clamp(52px,7.6vw,108px)] font-semibold leading-[.98] tracking-[-0.045em]">
                        Selected work
                    </h2>
                    <div className="mt-10 max-md:hidden">
                        <Details project={featured} />
                    </div>
                </div>
                <div className="featured-render reveal md:-mr-[clamp(0px,6vw,96px)]">
                    <Image
                        src={featured.image}
                        alt={featured.alt}
                        sizes="(max-width: 768px) 110vw, 780px"
                        className="w-full max-md:-mx-[6%] max-md:w-[112%] max-md:max-w-none"
                    />
                </div>
                <div className="reveal md:hidden">
                    <Details project={featured} />
                </div>
            </div>

            <div className="mt-[clamp(56px,7vw,104px)] grid gap-6 md:grid-cols-6">
                {projects.map((project, index) => (
                    <article
                        key={project.title}
                        className={cn(
                            "project reveal flex flex-col overflow-clip rounded-lg bg-[#0F1830]",
                            index < 2 ? "md:col-span-3" : "md:col-span-2"
                        )}
                    >
                        <div className="overflow-clip">
                            <Image
                                src={project.image}
                                alt={project.alt}
                                sizes="(max-width: 768px) 100vw, 590px"
                                className="aspect-[16/11] w-full object-cover"
                            />
                        </div>
                        <div className="p-[clamp(22px,2.4vw,32px)]">
                            <Details project={project} />
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default Work;
