import { Linkedin } from "lucide-react";
import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import DialogueExample from "@/components/research/DialogueExample";
import Section from "@/components/Section";
import { cvLink, research, site } from "@/lib/content";

export const metadata: Metadata = research.search;

const { intro, interests, thesis, steps, criteria, publications, education } =
    research;

const sections = [
    { label: "Thesis", href: "#thesis" },
    { label: "Method", href: "#method" },
    ...(publications.length
        ? [{ label: "Papers", href: "#publications" }]
        : []),
    { label: "Education", href: "#education", wideOnly: true },
    { label: "Contact", href: "#contact" },
];

const listStyle = "rounded-sm border border-line bg-panel px-6";
const rowStyle =
    "grid gap-x-8 gap-y-1 border-b border-line py-5 last:border-b-0";

export default function ResearchPage() {
    return (
        <>
            <Navbar items={sections} />
            <main>
                <section
                    id="top"
                    className="gutter border-b border-line pb-[clamp(56px,7vw,96px)] pt-40 sm:pt-[clamp(120px,12vw,168px)]"
                >
                    <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                        <div>
                            <h1 className="text-balance text-[clamp(32px,4.2vw,54px)] font-bold leading-[1.12] tracking-[-0.03em]">
                                {intro.title}
                            </h1>
                            <p className="mt-6 max-w-[54ch] text-pretty text-lg leading-[1.65] text-soft">
                                {intro.text}
                            </p>
                            <ul
                                aria-label="Research interests"
                                className="mt-8 grid gap-x-8 gap-y-2 leading-normal sm:grid-cols-2"
                            >
                                {interests.map((interest) => (
                                    <li
                                        key={interest}
                                        className="flex items-baseline gap-3"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="size-2 shrink-0 border border-signal"
                                        />
                                        {interest}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-10 flex flex-wrap gap-3">
                                <ButtonLink href="#thesis" variant="primary">
                                    View thesis
                                </ButtonLink>
                                {cvLink && (
                                    <ButtonLink href={cvLink}>CV</ButtonLink>
                                )}
                            </div>
                        </div>
                        <DialogueExample />
                    </div>
                </section>

                <Section id="thesis" title={thesis.kind}>
                    <article className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.25fr_1fr]">
                        <div>
                            <h3 className="text-balance text-[clamp(20px,2.1vw,28px)] font-bold leading-[1.35] tracking-[-0.02em]">
                                {thesis.title}
                            </h3>
                            <p className="mt-5 leading-[1.65]">
                                {thesis.authors}
                            </p>
                            <p className="text-signal">{thesis.place}</p>
                            {thesis.supervisor && (
                                <p className="text-soft">
                                    Supervised by {thesis.supervisor}
                                </p>
                            )}
                        </div>
                        <div>
                            <p className="text-pretty leading-[1.7] text-soft">
                                {thesis.summary}
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                {thesis.paper && (
                                    <ButtonLink href={thesis.paper}>
                                        Read the thesis
                                    </ButtonLink>
                                )}
                                {thesis.code && (
                                    <ButtonLink href={thesis.code}>
                                        View code
                                    </ButtonLink>
                                )}
                            </div>
                        </div>
                    </article>
                </Section>

                <Section id="method" title="How it works">
                    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step) => (
                            <li
                                key={step.title}
                                data-reveal
                                className="flex flex-col rounded-sm border border-line bg-panel p-6"
                            >
                                <h3 className="text-xl font-bold">
                                    {step.title}
                                </h3>
                                <p className="mt-3 text-pretty leading-[1.65] text-soft">
                                    {step.description}
                                </p>
                                <p className="mt-auto pt-8 text-sm leading-normal text-soft">
                                    <span className="block text-4xl font-bold leading-tight tracking-[-0.03em] text-signal">
                                        {step.figure}
                                    </span>
                                    {step.unit}
                                </p>
                            </li>
                        ))}
                    </ol>
                    <h3 className="mb-6 mt-[clamp(56px,6vw,80px)] text-2xl font-bold tracking-[-0.02em]">
                        What the judges score, from 1 to 5
                    </h3>
                    <dl
                        data-reveal
                        className="grid gap-px overflow-clip rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {criteria.map((item) => (
                            <div key={item.title} className="bg-panel p-6">
                                <dt className="font-bold text-signal">
                                    {item.title}
                                </dt>
                                <dd className="mt-2 text-pretty leading-[1.65] text-soft">
                                    {item.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-6 max-w-[70ch] text-pretty text-sm leading-[1.65] text-soft">
                        This is a research project. The model is not a medical
                        tool, and it does not replace professional care.
                    </p>
                </Section>

                {publications.length > 0 && (
                    <Section id="publications" title="Publications">
                        <ul data-reveal className={listStyle}>
                            {publications.map((paper) => (
                                <li key={paper.title} className={rowStyle}>
                                    <h3 className="text-lg font-bold leading-normal">
                                        {paper.link ? (
                                            <a
                                                href={paper.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="underline-offset-4 hover:text-signal hover:underline"
                                            >
                                                {paper.title}
                                            </a>
                                        ) : (
                                            paper.title
                                        )}
                                    </h3>
                                    <p className="leading-normal text-soft">
                                        {paper.authors}
                                    </p>
                                    <p className="text-sm leading-normal text-signal">
                                        {paper.venue}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </Section>
                )}

                <Section id="education" title="Education">
                    <ul data-reveal className={listStyle}>
                        {education.map((item) => (
                            <li
                                key={item.title}
                                className={`${rowStyle} md:grid-cols-[180px_1fr]`}
                            >
                                <p className="leading-[1.75] text-signal">
                                    {item.period}
                                </p>
                                <div>
                                    <h3 className="text-lg font-bold leading-normal">
                                        {item.title}
                                    </h3>
                                    <p className="leading-normal text-soft">
                                        {item.place}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Section>
            </main>
            <footer>
                <Section
                    id="contact"
                    title={research.contact.title}
                    intro={research.contact.text}
                >
                    <div className="flex flex-wrap gap-3">
                        <ButtonLink
                            href={site.links.linkedin}
                            variant="linkedin"
                        >
                            <Linkedin aria-hidden="true" className="size-5" />
                            LinkedIn
                        </ButtonLink>
                        <ButtonLink href={site.links.github}>GitHub</ButtonLink>
                    </div>
                    <p className="mt-[clamp(72px,9vw,120px)] border-t border-line py-8 text-sm text-soft">
                        {site.name}
                    </p>
                </Section>
            </footer>
            <Motion />
        </>
    );
}
