import type { ReactNode } from "react";

/** Page gutter and vertical rhythm shared by every section below the hero. */
const Section = ({ id, children }: { id: string; children: ReactNode }) => (
    <section
        id={id}
        className="px-[clamp(20px,4.5vw,64px)] pt-[clamp(54px,9vw,136px)]"
    >
        <div className="mx-auto flex max-w-[1312px] flex-col gap-[clamp(30px,3.4vw,48px)]">
            {children}
        </div>
    </section>
);

export const SectionTitle = ({ children }: { children: ReactNode }) => (
    <h2 className="reveal max-w-[860px] text-balance font-display text-[clamp(32px,4.2vw,58px)] font-bold leading-[1.08] tracking-[-0.035em]">
        {children}
    </h2>
);

export default Section;
