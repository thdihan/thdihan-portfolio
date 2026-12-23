import Image, { type StaticImageData } from "next/image";
import fitnessShop from "@/assets/thumbnails/fitness-shop.webp";
import healthConnect from "@/assets/thumbnails/health-connect.webp";
import insightForm from "@/assets/thumbnails/insight-form.webp";
import kothaBritto from "@/assets/thumbnails/kotha-britto.webp";
import polashi from "@/assets/thumbnails/polashi.webp";
import websiteBuilder from "@/assets/thumbnails/website-builder.webp";
import Section from "./Section";

type Project = {
    title: string;
    kind: string;
    description: string;
    technologies: string;
    github?: string;
    image: StaticImageData;
    alt: string;
};

const projects: Project[] = [
    {
        title: "Insight Form",
        kind: "Form builder",
        description:
            "Clients build their own forms from five field types, reorder them by dragging, then share a link and collect responses.",
        technologies: "Next.js, React Hook Form, Prisma, PostgreSQL",
        github: "https://github.com/thdihan/insight-forms",
        image: insightForm,
        alt: "Thumbnail: Build any form, with floating form fields and a cursor",
    },
    {
        title: "Health Connect",
        kind: "Telemedicine platform",
        description:
            "Patients find a doctor, book an appointment, then consult over video and chat. Doctors write e-prescriptions.",
        technologies: "React, Node.js, Express, Prisma, PostgreSQL",
        github: "https://github.com/thdihan/health-connect-backend-nodejs",
        image: healthConnect,
        alt: "Thumbnail: Your doctor, online, with a booking phone and a stethoscope",
    },
    {
        title: "Kotha-Britto",
        kind: "Banglish language platform",
        description:
            "Turns Banglish, Bangla typed in Roman letters, into Bangla script, with a chatbot that uses retrieval for context.",
        technologies: "Gemini, React, Redux Toolkit, Express, MongoDB",
        image: kothaBritto,
        alt: "Thumbnail: Banglish to Bangla, with two speech bubbles",
    },
    {
        title: "PH Fitness Shop",
        kind: "E-commerce demo",
        description:
            "Search, category filters, cart and checkout, plus an admin area for products and stock.",
        technologies: "React, Redux Toolkit, Express, MongoDB",
        github: "https://github.com/thdihan/ph-fitness-shop",
        image: fitnessShop,
        alt: "Thumbnail: Shop the gym, with a large dumbbell",
    },
    {
        title: "Polashi",
        kind: "Multiplayer mobile game",
        description:
            "A hidden-role card game about the Battle of Polashi, played together from separate phones.",
        technologies: "Flutter, Dart, Firebase",
        github: "https://github.com/thdihan/polashi_flutter_game",
        image: polashi,
        alt: "Thumbnail: Trust no one, with three Polashi playing cards",
    },
    {
        title: "Portfolio Website Builder",
        kind: "Site builder",
        description:
            "Drag sections into place and choose a theme to put together a portfolio site.",
        technologies: "Next.js, TypeScript, Tailwind CSS",
        image: websiteBuilder,
        alt: "Thumbnail: Drag, drop, done, with page blocks being arranged",
    },
];

const Work = () => (
    <Section
        id="work"
        title="Selected work"
        intro="Web and mobile products I’ve built, alone and in teams."
    >
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
                <article key={project.title} data-reveal className="project">
                    <div className="overflow-clip rounded-lg">
                        <Image
                            src={project.image}
                            alt={project.alt}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
                            className="aspect-video w-full object-cover"
                        />
                    </div>
                    <h3 className="mt-5 text-xl font-bold leading-[1.3] tracking-[-0.02em]">
                        {project.title}
                    </h3>
                    <p className="mt-1 text-sm leading-normal text-signal">
                        {project.kind}
                    </p>
                    <p className="mt-3 text-pretty leading-[1.65] text-soft">
                        {project.description}
                    </p>
                    <p className="mt-3 text-sm leading-[1.6]">
                        {project.technologies}
                    </p>
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View code for ${project.title}`}
                            className="mt-1 inline-flex min-h-11 items-center font-bold text-signal underline-offset-4 hover:underline"
                        >
                            View code
                        </a>
                    )}
                </article>
            ))}
        </div>
    </Section>
);

export default Work;
