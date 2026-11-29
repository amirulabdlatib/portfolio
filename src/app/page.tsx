import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Stats } from "@/components/stats";

// Placeholders so the navbar links have somewhere to go; replace with the real sections
const SECTIONS = [
    { id: "work", label: "02 — Work" },
    { id: "toolbox", label: "03 — Toolbox" },
    { id: "contact", label: "04 — Contact" },
];

export default function Home() {
    return (
        <>
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
                {/* Fills the first screen only on wide screens; on tall portrait tablets it would leave a big gap */}
                <div className="desktop:landscape:flex desktop:landscape:min-h-[calc(100dvh-3.5rem)] desktop:landscape:flex-col">
                    <Hero />
                    <Stats />
                </div>
                <About />
                <Certifications />
                {SECTIONS.map(({ id, label }) => (
                    <section key={id} id={id} className="min-h-dvh px-6 py-14">
                        <h2 className="font-mono text-label text-accent uppercase">{label}</h2>
                    </section>
                ))}
            </main>
        </>
    );
}
