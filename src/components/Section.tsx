import type { ReactNode } from "react";

type SectionProps = {
    id: string;
    title: string;
    intro?: string;
    children: ReactNode;
};

const Section = ({ id, title, intro, children }: SectionProps) => (
    <section id={id} className="gutter pt-[clamp(72px,9vw,128px)]">
        <div className="mx-auto max-w-[1120px]">
            <div className="reveal mb-[clamp(28px,3.4vw,44px)]">
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-semibold leading-[1.15] tracking-[-0.025em]">
                    {title}
                </h2>
                {intro && (
                    <p className="mt-3 max-w-[60ch] text-lg leading-[1.6] text-soft">
                        {intro}
                    </p>
                )}
            </div>
            {children}
        </div>
    </section>
);

export default Section;
