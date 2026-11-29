import { mainStack, toolGroups } from "@/content/toolbox";

const LABEL = "font-mono text-label text-muted uppercase";

export function Toolbox() {
    return (
        <section id="toolbox" aria-labelledby="toolbox-title" className="flex flex-wrap gap-x-12 gap-y-8 px-6 pt-16 pb-28">
            <h2 id="toolbox-title" className="shrink-0 grow-0 basis-50 font-mono text-accent text-label uppercase">
                03 — Toolbox
            </h2>

            <div className="flex min-w-0 flex-[1_1_35rem] flex-col gap-7">
                <div className="flex flex-col gap-2.5 border-border border-b pb-7">
                    <h3 className={LABEL}>Main stack</h3>
                    <ul className="flex flex-wrap items-baseline gap-y-1 font-display text-stack">
                        {mainStack.map((tool) => (
                            // The dot belongs to the tool before it, so a wrapped line never starts with one
                            <li key={tool} className="group whitespace-nowrap">
                                {tool}
                                <span aria-hidden="true" className="mx-3.5 text-accent group-last:hidden">
                                    ·
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-5">
                    <h3 className={LABEL}>Also work with</h3>
                    {/* Below 720px: full-width rows. From 720px: columns. */}
                    <div className="border-border border-b desktop:grid desktop:grid-cols-[repeat(auto-fit,minmax(9.375rem,1fr))] desktop:gap-y-8 desktop:border-b-0">
                        {toolGroups.map(({ title, tools }) => (
                            <div key={title} className="flex flex-col gap-1.5 border-border border-t py-4 desktop:gap-2.5 desktop:border-text desktop:border-t-0 desktop:border-l desktop:px-5 desktop:py-0">
                                <h4 className="font-sans font-semibold">{title}</h4>
                                <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.8125rem] text-muted desktop:flex-col desktop:gap-2.5">
                                    {tools.map((tool) => (
                                        <li key={tool}>{tool}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
