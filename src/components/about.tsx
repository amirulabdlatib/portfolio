import { SectionLabel } from "./section-label";

const STEPS = [
    { title: "Needs", note: "How your business works" },
    { title: "Plan", note: "Architecture and scope" },
    { title: "Build", note: "Full-stack, tested" },
    { title: "Ship", note: "Live, supported and maintained" },
];

/** 4:5 blueprint tile in place of a photo: how I work, as accent-bordered steps joined by dashed lines */
function Process() {
    return (
        // No overflow clip, so the tile grows past 4:5 if the user's text size needs it
        <div className="relative flex aspect-4/5 w-full max-w-70 shrink-0 flex-col rounded-xl border border-border bg-soft p-6">
            <div aria-hidden="true" className="blueprint-grid absolute inset-0 rounded-[inherit]" />

            <p id="process-title" className="relative font-mono text-[0.625rem] text-muted uppercase tracking-[0.06em]">
                How I work
            </p>

            <ol aria-labelledby="process-title" className="relative mt-4 flex flex-1 flex-col font-mono">
                {STEPS.map(({ title, note }, index) => {
                    // The first step is filled: it's where the heading says to start
                    const first = index === 0;
                    return (
                        <li key={title} className={`flex flex-col ${first ? "" : "flex-1"}`}>
                            {!first && <span aria-hidden="true" className="mx-auto min-h-3 flex-1 border-accent border-l border-dashed" />}
                            <div className={`rounded-lg border border-accent px-3 py-2.5 ${first ? "bg-accent text-on-accent" : "bg-surface"}`}>
                                <p className="text-[0.6875rem] uppercase tracking-[0.06em]">
                                    <span className={first ? "" : "text-accent"}>{String(index + 1).padStart(2, "0")}</span> {title}
                                </p>
                                <p className={`text-[0.625rem] ${first ? "" : "text-muted"}`}>{note}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

export function About() {
    return (
        <section id="about" aria-labelledby="about-title" className="px-6 py-14">
            <SectionLabel>01 — About</SectionLabel>

            <div className="mt-8 flex flex-col gap-8 desktop:flex-row desktop:items-center desktop:gap-12">
                <Process />

                <div className="max-w-2xl">
                    <h2 id="about-title" className="text-section">
                        Start with your needs, not with code.
                    </h2>
                    <p className="mt-6 text-pretty text-[1.0625rem]">
                        Full-stack developer and AWS Certified Solutions Architect based in Kuala Lumpur. Before I write any code, I take the time to understand how your business works, where it gets stuck, and what a good result looks like
                        for you.
                    </p>
                </div>
            </div>
        </section>
    );
}
