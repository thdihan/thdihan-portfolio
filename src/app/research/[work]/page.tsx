import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TopBar from "@/components/paper/TopBar";
import { researchPath, workPath } from "@/components/research/paths";
import WorkDetails from "@/components/research/WorkDetails";
import StructuredData from "@/components/seo/StructuredData";
import { research, site } from "@/lib/content";
import {
    breadcrumbData,
    drawnImage,
    pageMetadata,
    scholarTags,
    workData,
} from "@/lib/seo";

type WorkPageProps = { params: { work: string } };

const findWork = (slug: string) =>
    research.works.find((work) => work.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () =>
    research.works.map((work) => ({ work: work.slug }));

export const generateMetadata = ({ params }: WorkPageProps): Metadata => {
    const work = findWork(params.work);
    if (!work) return {};
    return pageMetadata({
        path: workPath(work.slug),
        title: `${work.title}, ${site.name}`,
        description: work.summary,
        image: drawnImage(`research-${work.slug}`, work.title),
        /* Search engines should wait until the details are in. */
        hidden: work.pending,
        other: scholarTags(work),
    });
};

export default function WorkPage({ params }: WorkPageProps) {
    const work = findWork(params.work);
    if (!work) notFound();
    const path = workPath(work.slug);
    return (
        <>
            <StructuredData
                items={[
                    workData(work, path),
                    breadcrumbData(
                        { name: "Research", path: researchPath },
                        { name: work.title, path }
                    ),
                ]}
            />
            <TopBar current="Research" />
            <WorkDetails work={work} />
        </>
    );
}
