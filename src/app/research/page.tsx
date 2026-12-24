import { UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import FocusPicture from "@/components/research/FocusPicture";
import Pending from "@/components/research/Pending";
import WorkBrowser from "@/components/research/WorkBrowser";
import { cvLink, research, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = research.search;

const { position, focus, profiles, topics, education, courses, works } =
    research;

const links = [
    ...(cvLink ? [{ label: "CV", href: cvLink }] : []),
    ...profiles.map(({ title, link }) => ({ label: title, href: link })),
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "GitHub", href: site.links.github },
];

const sections = [
    { label: "Current research", href: "#focus" },
    { label: "Education", href: "#education" },
    { label: "Key courses", href: "#courses" },
    { label: "Research works", href: "#works" },
];

const gutter = "px-[clamp(20px,4.5vw,72px)]";
const headingStyle = "text-3xl font-semibold leading-tight tracking-[-0.01em]";
const panelLink =
    "inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:!outline-white";

/** The name, photo and links. It stays in view on wide screens. */
const Profile = () => (
    <header
        className={cn(
            "bg-paper-deep py-6 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:px-9 lg:py-8",
            gutter
        )}
    >
        <nav
            aria-label="Site"
            className="flex gap-6 font-interface text-base text-white/80 print:hidden"
        >
            <a href="/" className={panelLink}>
                Home
            </a>
            <a href={site.home.portfolio} className={panelLink}>
                Portfolio
            </a>
        </nav>
        <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-6 lg:block">
            <div className="aspect-[4/5] w-28 overflow-hidden bg-[#D5E8DF] sm:w-36 lg:w-44">
                {site.home.photo ? (
                    <Image
                        src={site.home.photo}
                        alt={`Portrait of ${site.name}`}
                        width={352}
                        height={440}
                        priority
                        className="size-full object-cover"
                    />
                ) : (
                    <div className="grid size-full place-items-center text-paper-accent">
                        <UserRound
                            aria-hidden="true"
                            strokeWidth={1}
                            className="size-1/2"
                        />
                    </div>
                )}
            </div>
            <div>
                <h1 className="text-[clamp(28px,7.4vw,40px)] font-semibold leading-[1.08] tracking-[-0.015em] lg:mt-6 lg:text-[34px]">
                    {site.name}
                </h1>
                <p className="mt-3 hidden text-pretty leading-snug text-white/85 sm:block">
                    {position}
                </p>
            </div>
        </div>
        <p className="mt-4 leading-snug text-white/85 sm:hidden">{position}</p>
        <nav
            aria-label="Sections"
            className="mt-7 hidden border-t border-white/25 pt-4 font-interface lg:block print:!hidden"
        >
            <ul>
                {sections.map((section) => (
                    <li key={section.href}>
                        <a href={section.href} className={panelLink}>
                            {section.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
        <ul className="mt-4 flex flex-wrap gap-x-6 font-interface font-semibold lg:mt-auto lg:pt-6">
            {links.map((link) => (
                <li key={link.label}>
                    <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(panelLink, "underline")}
                    >
                        {link.label}
                    </a>
                </li>
            ))}
        </ul>
    </header>
);

const Focus = () => (
    <section
        id="focus"
        aria-labelledby="focus-title"
        className={cn("pb-14 pt-12 lg:pt-20", gutter)}
    >
        <div className="items-center gap-16 xl:grid xl:grid-cols-[minmax(0,1fr)_300px]">
            <div>
                <h2
                    id="focus-title"
                    className="font-interface text-lg font-semibold text-paper-accent"
                >
                    Current research
                </h2>
                <p className="mt-3 max-w-[16ch] text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.06] tracking-[-0.02em] sm:max-w-[20ch]">
                    {focus.title}
                </p>
                <p className="mt-6 max-w-[58ch] text-pretty text-xl leading-[1.6]">
                    {focus.text}
                </p>
            </div>
            <div className="hidden xl:block">
                <FocusPicture />
            </div>
        </div>
        {topics.length > 0 && (
            <>
                <h3 className="mt-12 text-xl font-semibold">
                    Other topics I have explored
                </h3>
                <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
                    {topics.map((topic) => (
                        <div
                            key={topic.title}
                            className="border-t-2 border-paper-accent pt-3"
                        >
                            <dt className="font-semibold leading-snug text-paper-accent">
                                {topic.title}
                            </dt>
                            <dd className="mt-1 text-pretty text-[17px] leading-normal text-paper-soft">
                                {topic.description}
                            </dd>
                        </div>
                    ))}
                </dl>
            </>
        )}
    </section>
);

const Education = () => (
    <section
        id="education"
        aria-labelledby="education-title"
        className={cn("py-14", gutter)}
    >
        <h2 id="education-title" className={headingStyle}>
            Education
        </h2>
        <ol className="mt-8">
            {education.map((item, index) => (
                <li
                    key={item.title}
                    className="relative pb-9 pl-9 before:absolute before:bottom-0 before:left-[7px] before:top-2 before:w-0.5 before:bg-paper-accent/35 last:pb-0"
                >
                    <span
                        aria-hidden="true"
                        className={cn(
                            "absolute left-0 top-1.5 size-4 rounded-full border-2 border-paper-accent",
                            index === 0 ? "bg-paper-accent" : "bg-paper"
                        )}
                    />
                    <p className="font-interface text-base text-paper-soft">
                        {item.period}
                    </p>
                    <h3 className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[22px] font-semibold leading-snug">
                        {item.title}
                        {item.pending && <Pending />}
                    </h3>
                    <p className="text-paper-soft">{item.place}</p>
                    {item.detail && <p className="mt-1">{item.detail}</p>}
                </li>
            ))}
        </ol>
    </section>
);

const Courses = () => (
    <section
        id="courses"
        aria-labelledby="courses-title"
        className={cn("bg-paper-accent py-14 text-white", gutter)}
    >
        <h2 id="courses-title" className={headingStyle}>
            Key courses
        </h2>
        <ul className="mt-6">
            {courses.map((course) => (
                <li
                    key={course.title}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-white/30 py-3.5 last:border-b-0"
                >
                    <span className="text-xl">{course.title}</span>
                    <span className="font-interface text-base text-white/85">
                        {course.pending ? "To be added" : course.detail}
                    </span>
                </li>
            ))}
        </ul>
    </section>
);

export default function ResearchPage() {
    return (
        <div className="lg:grid lg:grid-cols-[304px_minmax(0,1fr)] print:!block">
            <Profile />
            <main>
                <Focus />
                <div className="border-t border-paper-line xl:grid xl:grid-cols-[1.15fr_1fr]">
                    <Education />
                    <Courses />
                </div>
                <section
                    id="works"
                    aria-labelledby="works-title"
                    className={cn("bg-paper-tint pb-20 pt-14", gutter)}
                >
                    <h2 id="works-title" className={cn(headingStyle, "mb-6")}>
                        Research works
                    </h2>
                    <WorkBrowser works={works} owner={site.name} />
                </section>
            </main>
        </div>
    );
}
