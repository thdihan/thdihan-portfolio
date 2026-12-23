import Image, { type StaticImageData } from "next/image";
import healthConnect from "@/assets/projects/health-connect.webp";
import insightForm from "@/assets/projects/insight-form-public.webp";
import kothaBritto from "@/assets/projects/kotha-britto.webp";
import { cn } from "@/lib/utils";
import Section from "./Section";

type Project = {
    title: string;
    kind: string;
    description: string;
    technologies: string;
    github?: string;
    image?: StaticImageData;
    imageAlt?: string;
};

const projects: Project[] = [
    {
        title: "Insight Form",
        kind: "Form builder",
        description:
            "Clients build their own forms from sections and five field types, reorder fields by dragging, then share a link and collect responses. Built for production use with authentication, validation and a relational data model.",
        technologies: "Next.js, React Hook Form, Prisma, PostgreSQL",
        github: "https://github.com/thdihan/insight-forms",
        image: insightForm,
        imageAlt:
            "An event registration form made with Insight Form, being filled in",
    },
    {
        title: "Health Connect",
        kind: "Telemedicine platform",
        description:
            "Patients find a doctor by speciality and district, book an appointment, then consult over video and chat. Doctors write e-prescriptions from their own dashboard.",
        technologies: "React, Node.js, Express, Prisma, PostgreSQL",
        github: "https://github.com/thdihan/health-connect-backend-nodejs",
        image: healthConnect,
        imageAlt: "Health Connect's list of available doctors with filters",
    },
    {
        title: "Kotha-Britto",
        kind: "Banglish language platform",
        description:
            "Turns Banglish, Bangla typed in Roman letters, into Bangla script. People submit corrections, and retrieval-augmented generation gives the chatbot the right context.",
        technologies: "Gemini, React, Redux Toolkit, Express, MongoDB",
        image: kothaBritto,
        imageAlt:
            "Kotha-Britto's table of Banglish sentences beside their Bangla versions",
    },
    {
        title: "PH Fitness Shop",
        kind: "E-commerce demo",
        description:
            "A storefront with search, category filters, cart and checkout, plus an admin area for managing products and stock.",
        technologies: "React, Redux Toolkit, Express, MongoDB",
        github: "https://github.com/thdihan/ph-fitness-shop",
    },
    {
        title: "Polashi",
        kind: "Multiplayer mobile game",
        description:
            "A hidden-role card game about the Battle of Polashi. Players join from their own phones, and Firebase keeps every round and vote in sync.",
        technologies: "Flutter, Dart, Firebase",
        github: "https://github.com/thdihan/polashi_flutter_game",
    },
    {
        title: "Portfolio Website Builder",
        kind: "Site builder",
        description:
            "Lets people put together a portfolio site by dragging sections into place and choosing a theme.",
        technologies: "Next.js, TypeScript, Tailwind CSS",
    },
];

const featured = projects.filter((project) => project.image);
const others = projects.filter((project) => !project.image);

const Details = ({ project }: { project: Project }) => (
    <>
        <p className="text-[15px] text-dim">{project.kind}</p>
        <h3 className="mt-1 font-display text-[24px] font-semibold leading-[1.25] tracking-[-0.02em]">
            {project.title}
        </h3>
        <p className="mt-3 max-w-[62ch] text-pretty leading-[1.65] text-soft">
            {project.description}
        </p>
        <p className="mt-4 text-[15px] leading-normal text-ink">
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
    <Section
        id="work"
        title="Selected work"
        intro="Web and mobile products I’ve built, alone and in teams. Screenshots show sample data."
    >
        <div className="grid gap-x-8 gap-y-[clamp(48px,6vw,80px)] md:grid-cols-2">
            {featured.map((project, index) => (
                <article
                    key={project.title}
                    className={cn(
                        "project reveal",
                        index === 0 &&
                            "md:col-span-2 md:grid md:grid-cols-[1.55fr_1fr] md:items-center md:gap-12"
                    )}
                >
                    <div className="overflow-clip rounded-xl border border-edge/[.18]">
                        <Image
                            src={project.image!}
                            alt={project.imageAlt ?? ""}
                            sizes="(max-width: 768px) 100vw, 680px"
                            className="aspect-[16/10] w-full object-cover object-left-top"
                        />
                    </div>
                    <div className={index === 0 ? "max-md:mt-6" : "mt-6"}>
                        <Details project={project} />
                    </div>
                </article>
            ))}
        </div>
        <div className="mt-[clamp(48px,6vw,80px)] grid gap-x-8 gap-y-10 md:grid-cols-3">
            {others.map((project) => (
                <article
                    key={project.title}
                    className="reveal border-t border-edge/[.16] pt-6"
                >
                    <Details project={project} />
                </article>
            ))}
        </div>
    </Section>
);

export default Work;
