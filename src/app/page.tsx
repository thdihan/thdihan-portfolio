import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Security from "@/components/Security";
import Work from "@/components/Work";
import { site } from "@/lib/content";

export default function Home() {
    return (
        <>
            <Navbar />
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
