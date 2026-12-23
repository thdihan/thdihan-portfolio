import type { ReactNode } from "react";

type SectionProps = {
    id: string;
    title: string;
    intro?: string;
    children: ReactNode;
};

const Section = ({ id, title, intro, children }: SectionProps) => (
    <section id={id} className="gutter pt-[clamp(96px,12vw,176px)]">
        <div className="mx-auto max-w-[1200px]">
            <div className="reveal mx-auto mb-[clamp(36px,4.4vw,64px)] max-w-[760px] text-center">
                <h2 className="text-balance font-display text-[clamp(36px,5.2vw,72px)] font-semibold leading-[1.06] tracking-[-0.035em]">
                    {title}
                </h2>
                {intro && (
                    <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-lg leading-[1.6] text-soft">
                        {intro}
                    </p>
                )}
            </div>
            {children}
        </div>
    </section>
);

export default Section;
