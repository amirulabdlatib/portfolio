import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Stats } from "@/components/stats";
import { Toolbox } from "@/components/toolbox";
import { Work } from "@/components/work/work";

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
                {/* Placeholder so the Contact links have somewhere to go; replace with the real section */}
                <section id="contact" className="min-h-dvh px-6 py-14">
                    <h2 className="font-mono text-label text-accent uppercase">04 — Contact</h2>
                </section>
            </main>
        </>
    );
}
