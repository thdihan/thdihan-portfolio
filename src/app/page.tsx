import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Security from "@/components/Security";
import Work from "@/components/Work";

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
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
