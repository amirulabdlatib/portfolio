import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Stats } from "@/components/stats";
import { Toolbox } from "@/components/toolbox";
import { Work } from "@/components/work/work";

// Re-render at most once a day, so the footer year and years of experience roll over without a new deploy
export const revalidate = 86400;

const CAREER_START_YEAR = 2024;

export default function Home() {
    return (
        <>
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
                <Hero />
                <Stats years={new Date().getFullYear() - CAREER_START_YEAR} />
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
