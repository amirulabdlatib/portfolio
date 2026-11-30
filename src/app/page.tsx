import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Stats } from "@/components/stats";
import { Toolbox } from "@/components/toolbox";
import { Work } from "@/components/work/work";

// Re-render at most once a day, so the footer year rolls over without a new deploy
export const revalidate = 86400;

export default function Home() {
    return (
        <>
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
                <Hero />
                <Stats />
                <About />
                <Certifications />
                <Work />
                <Toolbox />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
