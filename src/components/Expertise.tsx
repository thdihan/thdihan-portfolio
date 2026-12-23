import {
    BrainCircuit,
    Cloud,
    Database,
    type LucideIcon,
    MonitorSmartphone,
    Server,
    ShieldCheck,
    SquareCode,
} from "lucide-react";
import { type AreaIcon, expertise } from "@/lib/content";
import Section from "./Section";

const icons: Record<AreaIcon, LucideIcon> = {
    web: SquareCode,
    mobile: MonitorSmartphone,
    security: ShieldCheck,
    server: Server,
    cloud: Cloud,
    data: Database,
    ai: BrainCircuit,
};

const Expertise = () => (
    <Section id="expertise" title="Expertise">
        <div className="grid gap-3 md:grid-cols-3">
            {expertise.areas.map(({ icon, title, tools, description }) => {
                const Icon = icons[icon];
                return (
                    <div
                        key={title}
                        data-reveal
                        className="rounded-sm border border-line bg-panel p-6"
                    >
                        <Icon
                            aria-hidden="true"
                            className="size-8 text-signal"
                            strokeWidth={1.25}
                        />
                        <h3 className="mt-6 text-xl font-bold leading-[1.3] tracking-[-0.02em]">
                            {title}
                        </h3>
                        <p className="mt-1 text-sm leading-normal text-signal">
                            {tools}
                        </p>
                        <p className="mt-4 text-pretty leading-[1.65] text-soft">
                            {description}
                        </p>
                    </div>
                );
            })}
        </div>
        <dl
            data-reveal
            className="mt-3 rounded-sm border border-line bg-panel px-6"
        >
            {expertise.skills.map((skill) => (
                <div
                    key={skill.title}
                    className="grid gap-x-8 gap-y-1 border-b border-line py-4 last:border-b-0 md:grid-cols-[180px_1fr]"
                >
                    <dt className="leading-[1.65] text-signal">
                        {skill.title}
                    </dt>
                    <dd className="text-pretty leading-[1.65]">
                        {skill.items}
                    </dd>
                </div>
            ))}
        </dl>
    </Section>
);

export default Expertise;
