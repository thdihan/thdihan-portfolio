import { ArrowDown, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import ModeSwitch from "@/components/research/ModeSwitch";
import Pending from "@/components/research/Pending";
import WorkBrowser from "@/components/research/WorkBrowser";
import { cvLink, research, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = research.search;

const { position, focus, profiles, topics, education, courses, works } =
    research;

const links = [
    ...(cvLink ? [{ label: "CV", href: cvLink, look: "textured-button" }] : []),
    {
        label: "LinkedIn",
        href: site.links.linkedin,
        look: "textured-button textured-button-blue",
    },
    ...[{ title: "GitHub", link: site.links.github }, ...profiles].map(
        ({ title, link }) => ({
            label: title,
            href: link,
            look: "border-paper-line text-paper-ink hover:border-paper-accent",
        })
    ),
];

const navLink =
    "inline-flex min-h-11 items-center text-paper-soft transition-colors duration-150 hover:text-paper-ink";

const TopBar = () => (
    <header className="border-b border-paper-line bg-paper-panel print:hidden">
        <nav
            aria-label="Site"
            className="mx-auto flex min-h-[68px] max-w-[1360px] flex-wrap items-center gap-x-7 px-4 text-sm font-bold uppercase sm:px-6"
        >
            <a
                href="/"
                aria-label="Home"
                className="grid size-11 place-items-center rounded-sm border border-paper-accent bg-paper-tint text-paper-accent"
            >
                TD
            </a>
            <a href={site.home.portfolio} className={navLink}>
                Portfolio
            </a>
            <a
                href="/research"
                aria-current="page"
                className={cn(navLink, "text-paper-accent")}
            >
                Research
            </a>
            <div className="ml-auto">
                <ModeSwitch />
            </div>
        </nav>
    </header>
);

type PartProps = { title: string; children: ReactNode };

const Part = ({ title, children }: PartProps) => (
    <section className="border-t border-paper-line p-5 sm:p-6">
        <h2 className="mb-3 font-bold text-paper-accent">{title}</h2>
        {children}
    </section>
);

const Profile = () => (
    <>
        <div className="p-5 sm:p-6">
            <div className="flex items-end gap-5">
                <div className="aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-sm border border-paper-line bg-paper-tint">
                    {site.home.photo ? (
                        <Image
                            src={site.home.photo}
                            alt={`Portrait of ${site.name}`}
                            width={224}
                            height={280}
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
                <h1 className="min-w-0 text-[clamp(24px,6.6vw,30px)] font-bold leading-[1.15] tracking-[-0.04em]">
                    {site.name}
                </h1>
            </div>
            <p className="mt-4 text-[15px] leading-[1.6] text-paper-soft">
                {position}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 print:hidden">
                {links.map((link) => (
                    <li key={link.label}>
                        <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                                "inline-flex min-h-11 items-center rounded-sm border px-4 text-sm font-bold uppercase transition-colors duration-150",
                                link.look
                            )}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
            <a
                href="#works"
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-paper-accent underline underline-offset-4 lg:hidden print:hidden"
            >
                See research works
                <ArrowDown aria-hidden="true" className="size-4" />
            </a>
        </div>
        <Part title="Current research">
            <p className="text-balance text-xl font-bold leading-[1.35] tracking-[-0.03em]">
                {focus.title}
            </p>
            <p className="mt-3 text-pretty text-[15px] leading-[1.65] text-paper-soft">
                {focus.text}
            </p>
        </Part>
        {topics.length > 0 && (
            <Part title="Also explored">
                <dl className="grid gap-3 text-[15px] leading-[1.6]">
                    {topics.map((topic) => (
                        <div key={topic.title}>
                            <dt className="font-bold">{topic.title}</dt>
                            <dd className="text-pretty text-sm leading-[1.6] text-paper-soft">
                                {topic.description}
                            </dd>
                        </div>
                    ))}
                </dl>
            </Part>
        )}
        {education.length > 0 && (
            <Part title="Education">
                <ol>
                    {education.map((item, index) => (
                        <li
                            key={item.title}
                            className="relative pb-5 pl-6 before:absolute before:-bottom-1.5 before:left-[5px] before:top-1.5 before:w-0.5 before:bg-paper-line last:pb-0 last:before:hidden"
                        >
                            <span
                                aria-hidden="true"
                                className={cn(
                                    "absolute left-0 top-1.5 size-3 border-2 border-paper-accent",
                                    index === 0
                                        ? "bg-paper-accent"
                                        : "bg-paper-panel"
                                )}
                            />
                            <h3 className="text-[15px] font-bold leading-[1.6]">
                                {item.title}
                            </h3>
                            <p className="text-sm leading-[1.6] text-paper-soft">
                                {item.place}
                            </p>
                            <p className="text-sm leading-[1.6] text-paper-soft">
                                {item.pending ? <Pending /> : item.period}
                            </p>
                        </li>
                    ))}
                </ol>
            </Part>
        )}
        {courses.length > 0 && (
            <Part title="Key courses">
                <ul className="grid gap-1.5 text-[15px] leading-[1.6]">
                    {courses.map((course) => (
                        <li
                            key={course.title}
                            className="flex flex-wrap items-baseline justify-between gap-x-4"
                        >
                            {course.title}
                            {course.pending ? (
                                <Pending />
                            ) : (
                                <span className="text-sm text-paper-soft">
                                    {course.detail}
                                </span>
                            )}
                        </li>
                    ))}
                </ul>
            </Part>
        )}
    </>
);

export default function ResearchPage() {
    return (
        <>
            <TopBar />
            <main className="mx-auto grid max-w-[1360px] gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:py-6 print:!block">
                {/* Scrolls with the page until its end shows, then stays. */}
                <div className="paper-panel lg:sticky lg:bottom-6 lg:self-end">
                    <Profile />
                </div>
                <section
                    id="works"
                    aria-labelledby="works-title"
                    className="min-w-0 scroll-mt-4"
                >
                    <WorkBrowser works={works} owner={site.name} />
                </section>
            </main>
        </>
    );
}
