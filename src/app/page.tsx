import Experience from "@/components/Experience";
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
                <Work />
                <Experience />
                <Security />
                <Skills />
            </main>
            <Footer />
        </>
    );
}
