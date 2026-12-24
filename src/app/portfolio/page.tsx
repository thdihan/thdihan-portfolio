import type { Metadata } from "next";
import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Security from "@/components/Security";
import Work from "@/components/Work";
import { site } from "@/lib/content";

const sections = [
    { label: "Expertise", href: "#expertise" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Security", href: "#security" },
    { label: "Contact", href: "#contact", wideOnly: true },
];

export const metadata: Metadata = site.search;

export default function PortfolioPage() {
    return (
        <>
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
