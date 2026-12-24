import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TopBar from "@/components/paper/TopBar";
import WorkDetails from "@/components/research/WorkDetails";
import { research, site } from "@/lib/content";

type WorkPageProps = { params: { work: string } };

const findWork = (slug: string) =>
    research.works.find((work) => work.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () =>
    research.works.map((work) => ({ work: work.slug }));

export const generateMetadata = ({ params }: WorkPageProps): Metadata => {
    const work = findWork(params.work);
    if (!work) return {};
    return {
        title: `${work.title}, ${site.name}`,
        description: work.summary,
        /* Search engines should wait until the details are in. */
        robots: work.pending ? { index: false } : undefined,
    };
};

export default function WorkPage({ params }: WorkPageProps) {
    const work = findWork(params.work);
    if (!work) notFound();
    return (
        <>
            <TopBar current="Research" />
            <WorkDetails work={work} />
        </>
    );
}
