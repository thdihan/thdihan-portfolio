import { experience } from "@/lib/content";
import Section from "./Section";

const Experience = () => (
    <Section id="experience" title="Experience and education">
        <div className="relative pl-8 md:pl-12">
            <span
                aria-hidden="true"
                className="absolute inset-y-2 left-[5px] w-px bg-line"
            />
            <span
                aria-hidden="true"
                data-draw
                className="absolute inset-y-2 left-[5px] w-px bg-signal"
            />
            <ol className="grid gap-3">
                {experience.map((entry) => (
                    <li
                        key={`${entry.role} ${entry.period}`}
                        className="relative"
                    >
                        <span
                            aria-hidden="true"
                            className="absolute -left-8 top-8 size-[11px] border border-signal bg-ground md:-left-12"
                        />
                        <div
                            data-reveal
                            className="grid gap-x-8 gap-y-4 rounded-sm border border-line bg-panel p-6 md:grid-cols-[1fr_1.35fr]"
                        >
                            <div>
                                <p className="text-sm leading-normal text-signal">
                                    {entry.period}
                                </p>
                                <h3 className="mt-2 text-xl font-bold leading-[1.35] tracking-[-0.02em]">
                                    {entry.role}
                                </h3>
                                <p className="mt-1 leading-normal text-soft">
                                    {entry.place}
                                </p>
                            </div>
                            <div className="leading-[1.65] text-soft">
                                <p className="max-w-[64ch] text-pretty">
                                    {entry.description}
                                </p>
                                {entry.link && (
                                    <a
                                        href={entry.link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2 inline-flex min-h-11 items-center font-bold text-signal underline-offset-4 hover:underline"
                                    >
                                        {entry.link.label}
                                    </a>
                                )}
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    </Section>
);

export default Experience;
