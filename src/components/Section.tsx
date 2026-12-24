import type { ReactNode } from "react";

type SectionProps = {
    id: string;
    title: string;
    intro?: string;
    children: ReactNode;
};

const Section = ({ id, title, intro, children }: SectionProps) => (
    <section id={id} className="gutter scroll-mt-0 pt-[clamp(88px,10vw,144px)]">
        <div className="mx-auto max-w-[1200px]">
            <div className="mb-[clamp(28px,3.4vw,48px)]">
                <h2 className="text-[clamp(28px,3.4vw,44px)] font-mono font-bold leading-[1.15] tracking-[-0.03em]">
                    {title}
                </h2>
                {intro && (
                    <p className="mt-4 max-w-[56ch] text-pretty leading-[1.65] text-soft">
                        {intro}
                    </p>
                )}
            </div>
            {children}
        </div>
    </section>
);

export default Section;
