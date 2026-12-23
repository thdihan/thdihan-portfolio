import Expertise from "@/components/Expertise";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Security from "@/components/Security";
import Skills from "@/components/Skills";
import Work from "@/components/Work";

export default function Home() {
    return (
        <>
            <main>
                <Hero />
                <Expertise />
                <Work />
                <Security />
                <Skills />
            </main>
            <Footer />
        </>
    );
}
