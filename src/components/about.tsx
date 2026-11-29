export function About() {
    return (
        <section id="about" aria-labelledby="about-title" className="px-6 py-14">
            <p className="flex items-center gap-4 font-mono text-accent text-label uppercase">
                01 — About
                <span aria-hidden="true" className="flex-1 border-border border-t" />
            </p>

            <div className="mt-8 flex flex-col gap-8 desktop:flex-row desktop:items-center desktop:gap-12">
                {/* Placeholder until there is a profile photo */}
                <div aria-hidden="true" className="aspect-4/5 w-full max-w-70 shrink-0 rounded-xl bg-soft" />

                <div className="max-w-2xl">
                    <h2 id="about-title" className="text-section">
                        I start with your problem, not with code.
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
