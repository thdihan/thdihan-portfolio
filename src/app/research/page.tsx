import { UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { cvLink, research, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = research.search;

const { position, focus, profiles, topics, education, courses, works } =
    research;

const links = [
    ...profiles.map(({ title, link }) => ({ label: title, href: link })),
    ...(cvLink ? [{ label: "CV", href: cvLink }] : []),
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "GitHub", href: site.links.github },
];

type SectionProps = { id: string; title: string; children: ReactNode };

/** A heading on the left with its content on the right, as in a CV. */
const Section = ({ id, title, children }: SectionProps) => (
    <section
        aria-labelledby={id}
        className="grid gap-x-12 gap-y-6 border-t border-paper-line py-12 md:grid-cols-[210px_minmax(0,1fr)] md:py-14"
    >
        <h2 id={id} className="text-2xl font-semibold leading-tight">
            {title}
        </h2>
        <div>{children}</div>
    </section>
);

const Pending = () => (
    <span className="whitespace-nowrap rounded-sm border border-dashed border-paper-soft px-2 py-0.5 text-sm font-normal text-paper-soft">
        To be added
    </span>
);

/** Lists the authors with the owner of this profile in bold. */
const Authors = ({ names }: { names: string }) =>
    names.split(",").map((name, index) => (
        <span key={name}>
            {index > 0 && ", "}
            {name.trim() === site.name ? (
                <strong className="font-semibold">{name.trim()}</strong>
            ) : (
                name.trim()
            )}
        </span>
    ));

export default function ResearchPage() {
    return (
        <div className="mx-auto max-w-[1080px] px-[clamp(20px,5vw,48px)]">
            <nav
                aria-label="Site"
                className="flex gap-7 py-4 text-base print:hidden"
            >
                <a
                    href="/"
                    className="paper-link inline-flex min-h-11 items-center"
                >
                    Home
                </a>
                <a
                    href={site.home.portfolio}
                    className="paper-link inline-flex min-h-11 items-center"
                >
                    Professional portfolio
                </a>
            </nav>
            <main>
                <header className="grid items-center gap-x-12 gap-y-8 pb-14 pt-8 md:grid-cols-[210px_minmax(0,1fr)] md:pb-16 md:pt-12">
                    <div className="aspect-[4/5] w-40 overflow-hidden bg-paper-tint md:w-full">
                        {site.home.photo ? (
                            <Image
                                src={site.home.photo}
                                alt={`Portrait of ${site.name}`}
                                width={420}
                                height={525}
                                priority
                                className="size-full object-cover"
                            />
                        ) : (
                            <div className="grid size-full place-items-center text-paper-accent/45">
                                <UserRound
                                    aria-hidden="true"
                                    strokeWidth={1}
                                    className="size-2/5"
                                />
                            </div>
                        )}
                    </div>
                    <div>
                        <h1 className="text-balance text-[clamp(38px,5.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.02em]">
                            {site.name}
                        </h1>
                        <p className="mt-4 text-pretty text-xl leading-normal text-paper-soft">
                            {position}
                        </p>
                        <ul className="mt-6 flex flex-wrap gap-x-7">
                            {links.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="paper-link inline-flex min-h-11 items-center"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </header>

                <Section id="focus" title="Current research">
                    <p className="text-balance text-[clamp(26px,3.2vw,36px)] font-medium leading-[1.2] tracking-[-0.01em] text-paper-accent">
                        {focus.title}
                    </p>
                    <p className="mt-5 max-w-[62ch] text-pretty text-xl leading-[1.6]">
                        {focus.text}
                    </p>
                </Section>

                {topics.length > 0 && (
                    <Section id="topics" title="Other topics explored">
                        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                            {topics.map((topic) => (
                                <div key={topic.title}>
                                    <dt className="text-xl font-semibold leading-snug">
                                        {topic.title}
                                    </dt>
                                    <dd className="mt-1.5 text-pretty text-paper-soft">
                                        {topic.description}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Section>
                )}

                {education.length > 0 && (
                    <Section id="education" title="Education">
                        <ol className="grid gap-8">
                            {education.map((item) => (
                                <li
                                    key={item.title}
                                    className="grid gap-x-10 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto]"
                                >
                                    <h3
                                        className={cn(
                                            "flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-semibold leading-snug",
                                            item.pending && "text-paper-soft"
                                        )}
                                    >
                                        {item.title}
                                        {item.pending && <Pending />}
                                    </h3>
                                    <p className="text-paper-soft sm:text-right">
                                        {item.period}
                                    </p>
                                    <p className="text-paper-soft sm:col-span-2">
                                        {item.place}
                                    </p>
                                    {item.detail && (
                                        <p className="sm:col-span-2">
                                            {item.detail}
                                        </p>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </Section>
                )}

                {courses.length > 0 && (
                    <Section id="courses" title="Key courses">
                        <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                            {courses.map((course) => (
                                <li key={course.title}>
                                    <span
                                        className={cn(
                                            "flex flex-wrap items-center gap-x-3 gap-y-1",
                                            course.pending && "text-paper-soft"
                                        )}
                                    >
                                        {course.title}
                                        {course.pending && <Pending />}
                                    </span>
                                    {course.detail && (
                                        <span className="block text-paper-soft">
                                            {course.detail}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </Section>
                )}

                <Section id="works" title="Research works">
                    <ol className="grid gap-14">
                        {works.map((work) => (
                            <li key={work.title}>
                                <article>
                                    <p className="text-paper-soft">
                                        {work.kind}, {work.year}
                                    </p>
                                    <h3 className="mt-1 text-balance text-[clamp(23px,2.6vw,29px)] font-semibold leading-[1.25]">
                                        {work.title}
                                    </h3>
                                    <p className="mt-3">
                                        <Authors names={work.authors} />
                                    </p>
                                    <p className="italic text-paper-soft">
                                        {work.venue}
                                    </p>
                                    {work.supervisor && (
                                        <p className="text-paper-soft">
                                            Supervised by {work.supervisor}
                                        </p>
                                    )}
                                    <p className="mt-5 max-w-[68ch] text-pretty">
                                        {work.summary}
                                    </p>
                                    {work.steps.length > 0 && (
                                        <ol
                                            aria-label="Method"
                                            className="mt-7 grid gap-x-8 gap-y-6 bg-paper-tint p-6 sm:grid-cols-2 sm:p-7"
                                        >
                                            {work.steps.map((step) => (
                                                <li key={step.title}>
                                                    <h4 className="font-semibold text-paper-accent">
                                                        {step.title}
                                                    </h4>
                                                    <p className="text-pretty text-[17px] leading-normal">
                                                        {step.description}
                                                    </p>
                                                </li>
                                            ))}
                                        </ol>
                                    )}
                                    <div className="mt-4 flex flex-wrap gap-x-7">
                                        {work.paper && (
                                            <a
                                                href={work.paper}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="paper-link inline-flex min-h-11 items-center"
                                            >
                                                Read the paper
                                            </a>
                                        )}
                                        {work.code && (
                                            <a
                                                href={work.code}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="paper-link inline-flex min-h-11 items-center"
                                            >
                                                View the code
                                            </a>
                                        )}
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ol>
                </Section>
            </main>
        </div>
    );
}
