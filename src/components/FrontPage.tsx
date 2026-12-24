import type { ReactNode } from "react";
import {
    BriefcaseBusiness,
    FileText,
    FlaskConical,
    Linkedin,
    type LucideIcon,
    PenLine,
    UserRound,
} from "lucide-react";
import Image from "next/image";
import DotGrid from "@/components/Hero/DotGrid";
import { cvLink, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const styles = {
    portfolio: "textured-button",
    linkedin: "textured-button textured-button-blue",
    plain: "border-line bg-ground text-ink hover:border-signal hover:text-signal",
    soon: "border-dashed border-line bg-ground text-soft",
};

type DestinationProps = {
    /** Without a link, the button is shown as coming soon. */
    href?: string;
    Icon: LucideIcon;
    look?: "portfolio" | "linkedin" | "plain";
    className?: string;
    children: ReactNode;
};

const Destination = ({
    href,
    Icon,
    look = "plain",
    className,
    children,
}: DestinationProps) => {
    const style = cn(
        "flex min-h-14 items-center gap-3 rounded-sm border px-5 font-mono font-bold uppercase transition-colors duration-200",
        styles[href ? look : "soon"],
        className
    );
    const icon = (
        <Icon
            aria-hidden="true"
            className="size-5 shrink-0"
            strokeWidth={1.75}
        />
    );

    if (!href)
        return (
            <p className={style}>
                {icon}
                {children}
                <span className="ml-auto text-xs font-normal normal-case">
                    Soon
                </span>
            </p>
        );

    const external = !href.startsWith("/") || href.startsWith("/files/");
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={style}
        >
            {icon}
            {children}
        </a>
    );
};

/** The first page: a photo, a name, and the way to everything else. */
const FrontPage = () => (
    <main className="gutter relative grid min-h-svh items-center overflow-clip py-12">
        <DotGrid />
        <div className="relative mx-auto grid w-full max-w-[1000px] items-center gap-8 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
            <div className="rise w-40 border border-line bg-panel p-2 md:w-full">
                {site.home.photo ? (
                    <Image
                        src={site.home.photo}
                        alt={`Portrait of ${site.name}`}
                        width={320}
                        height={400}
                        priority
                        sizes="(max-width: 768px) 160px, 320px"
                        className="aspect-[4/5] w-full object-cover"
                    />
                ) : (
                    <div
                        aria-hidden="true"
                        className="grid aspect-[4/5] place-items-center bg-ground text-line"
                    >
                        <UserRound className="size-1/2" strokeWidth={1} />
                    </div>
                )}
            </div>
            <div className="flex h-full flex-col justify-between gap-8">
                <h1 className="text-balance text-[clamp(34px,5vw,60px)] font-mono font-bold leading-[1.1] tracking-[-0.03em]">
                    {site.name}
                </h1>
                <nav
                    aria-label="Main"
                    className="rise rise-late grid gap-3 sm:max-md:grid-cols-2 lg:grid-cols-2"
                >
                    <Destination
                        href={site.home.portfolio}
                        Icon={BriefcaseBusiness}
                        look="portfolio"
                        className="sm:max-md:col-span-2 lg:col-span-2 lg:min-h-16"
                    >
                        Professional Portfolio
                    </Destination>
                    <Destination href={site.home.research} Icon={FlaskConical}>
                        Research Profile
                    </Destination>
                    <Destination href={site.home.blog} Icon={PenLine}>
                        Blog
                    </Destination>
                    <Destination
                        href={site.links.linkedin}
                        Icon={Linkedin}
                        look="linkedin"
                    >
                        LinkedIn
                    </Destination>
                    {cvLink && (
                        <Destination href={cvLink} Icon={FileText}>
                            CV
                        </Destination>
                    )}
                </nav>
            </div>
        </div>
    </main>
);

export default FrontPage;
