"use client";
import { useState } from "react";
import {
    FitnessShopCover,
    HealthConnectCover,
    InsightFormCover,
    KothaBrittoCover,
    PolashiCover,
    PortfolioBuilderCover,
} from "@/components/artwork/ProjectCovers";
import { links } from "@/lib/links";
import { cn } from "@/lib/utils";
import Section, { SectionTitle } from "./Section";

const filters = ["All", "Next.js", "React.js", "Node.js", "Flutter"];

// TODO: point each project at its own repository.
const projects = [
    {
        title: "Health Connect",
        description:
            "Telemedicine with live video, chat, bookings and e-prescriptions for patients and doctors.",
        technologies: "Next.js, Node.js, Prisma, PostgreSQL",
        github: links.github,
        categories: ["React.js", "Next.js", "Node.js"],
        Cover: HealthConnectCover,
        wide: true,
    },
    {
        title: "Kotha-Britto",
        description:
            "An AI blog and chatbot that understands Banglish and answers with context, using RAG.",
        technologies: "Gemini Pro, React, Express, MongoDB",
        github: links.github,
        categories: ["React.js", "Node.js"],
        Cover: KothaBrittoCover,
        wide: false,
    },
    {
        title: "Polashi",
        description:
            "A real-time multiplayer card game about the Battle of Polashi.",
        technologies: "Flutter, Dart, Firebase",
        github: links.github,
        categories: ["Flutter"],
        Cover: PolashiCover,
        wide: false,
    },
    {
        title: "Insight Form",
        description:
            "A form builder with custom fields, validation and storage, built for real clients.",
        technologies: "Next.js, React Hook Form, Prisma, PostgreSQL",
        github: links.github,
        categories: ["React.js", "Next.js", "Node.js"],
        Cover: InsightFormCover,
        wide: true,
    },
    {
        title: "Portfolio Website Builder",
        description: "Drag, drop and theme your way to a portfolio site.",
        technologies: "Next.js, TypeScript, Tailwind CSS",
        github: links.github,
        categories: ["Next.js", "React.js"],
        Cover: PortfolioBuilderCover,
        wide: true,
    },
    {
        title: "PH Fitness Shop",
        description:
            "A full-stack demo shop with product and admin management.",
        technologies: "React, Redux Toolkit, Node.js, MongoDB",
        github: links.github,
        categories: ["React.js", "Node.js"],
        Cover: FitnessShopCover,
        wide: false,
    },
];

const Work = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const visibleProjects =
        activeFilter === "All"
            ? projects
            : projects.filter((project) =>
                  project.categories.includes(activeFilter)
              );

    return (
        <Section id="work">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
                <SectionTitle>Things I’ve built</SectionTitle>
                <div
                    role="group"
                    aria-label="Filter projects"
                    className="flex flex-wrap gap-2"
                >
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            aria-pressed={activeFilter === filter}
                            className={cn(
                                "min-h-[46px] rounded-[14px] border border-edge/25 px-5 font-semibold leading-none transition-colors duration-300",
                                activeFilter === filter
                                    ? "bg-blue-500 text-[#071022]"
                                    : "bg-edge/[.07] text-ink"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-6">
                {visibleProjects.map(({ Cover, ...project }) => (
                    <article
                        key={project.title}
                        className={cn(
                            "panel lift reveal project flex min-w-[min(100%,320px)] flex-col overflow-clip",
                            project.wide ? "tile-wide" : "tile-narrow"
                        )}
                    >
                        <Cover />
                        <div className="flex flex-1 flex-col gap-2.5 px-[clamp(20px,2vw,30px)] pb-6 pt-[26px]">
                            <h3 className="font-display text-[26px] font-bold leading-[1.2] tracking-[-0.025em]">
                                {project.title}
                            </h3>
                            <p className="text-lg leading-normal text-soft">
                                {project.description}
                            </p>
                            <p className="font-mono text-[15px] leading-[1.6] text-azure">
                                {project.technologies}
                            </p>
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View code for ${project.title}`}
                                className="mt-auto inline-flex min-h-11 items-center self-start text-[17px] font-semibold underline-offset-[.2em] hover:underline"
                            >
                                View code
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
};

export default Work;
