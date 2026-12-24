import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Security from "@/components/Security";
import Work from "@/components/Work";
import StructuredData from "@/components/seo/StructuredData";
import { site } from "@/lib/content";
import {
    breadcrumbData,
    drawnImage,
    pageMetadata,
    profileData,
} from "@/lib/seo";

const sections = [
    { label: "Expertise", href: "#expertise" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Security", href: "#security" },
    { label: "Contact", href: "#contact", wideOnly: true },
];

const path = "/portfolio";

export const metadata = pageMetadata({
    ...site.search,
    path,
    image: drawnImage("portfolio", site.search.title),
});

export default function PortfolioPage() {
    return (
        <>
            <StructuredData
                items={[
                    profileData(path, site.search.title),
                    breadcrumbData({ name: "Portfolio", path }),
                ]}
            />
            <Navbar items={sections} />
            <main>
                <Hero
                    name={site.name}
                    intro={site.intro}
                    github={site.links.github}
                />
                <Expertise />
                <Experience />
                <Work />
                <Security />
            </main>
            <Footer />
            <Motion />
        </>
    );
}
