import type { Project } from "@/types/content";

function Dots({ size }: { size: string }) {
    return [1, 2, 3].map((dot) => <span key={dot} className={`rounded-full bg-border ${size}`} />);
}

/** Small placeholder beside a list row, until there are screenshots. Decorative. */
export function ProjectThumb({ project }: { project: Project }) {
    return (
        <div aria-hidden="true" className="flex h-25 w-40 shrink-0 rounded-md border border-border bg-soft p-2.5">
            {project.category === "side" ? (
                <div className="flex flex-1 flex-col overflow-hidden rounded border border-border bg-surface">
                    <div className="flex gap-0.5 border-border border-b px-1.5 py-1">
                        <Dots size="size-1" />
                    </div>
                    <div className="grid flex-1 place-items-center font-mono text-[0.625rem] text-muted">{project.domain}</div>
                </div>
            ) : (
                <div className="flex flex-1 items-center justify-center gap-1 font-mono text-[0.5625rem]">
                    <span className="rounded border border-accent bg-surface p-1.5">{project.flow[0]}</span>
                    <span className="text-accent">→</span>
                    <span className="rounded border border-accent bg-surface p-1.5">{project.flow[1]}</span>
                </div>
            )}
        </div>
    );
}

/** Large 16:10 placeholder for the featured project */
export function ProjectHero({ project }: { project: Project }) {
    return (
        <div className="flex aspect-16/10 min-h-0 min-w-0 max-w-xl flex-[1_1_32.5rem] self-start overflow-hidden rounded-[0.625rem] border border-border bg-soft p-6">
            {project.category === "side" ? (
                <div aria-hidden="true" className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-surface">
                    <div className="flex items-center gap-1.5 border-border border-b px-2.5 py-1.5">
                        <Dots size="size-1.5" />
                        <span className="ml-2 font-mono text-[0.6875rem] text-muted">{project.domain}</span>
                    </div>
                    <svg aria-hidden="true" viewBox="0 0 300 140" preserveAspectRatio="none" className="min-h-0 w-full flex-1">
                        <rect x="20" y="22" width="140" height="14" rx="4" className="fill-text opacity-80" />
                        <rect x="20" y="44" width="100" height="8" rx="4" className="fill-muted opacity-50" />
                        <rect x="20" y="64" width="56" height="18" rx="5" className="fill-accent" />
                        <rect x="190" y="18" width="90" height="70" rx="8" strokeDasharray="4 4" className="fill-soft stroke-accent" />
                        {[20, 110, 200].map((x) => (
                            <rect key={x} x={x} y="102" width="80" height="26" rx="6" className="fill-soft" />
                        ))}
                    </svg>
                </div>
            ) : (
                <div role="img" aria-label={`Architecture diagram: ${project.flow.join(", then ")}`} className="flex min-w-0 flex-1 flex-col items-center justify-center gap-6 font-mono">
                    <div className="flex w-full max-w-lg items-center">
                        {project.flow.map((step, i) => (
                            <div key={step} className="contents">
                                {i > 0 && <span className="w-5 shrink-0 border-accent border-t border-dashed" />}
                                <span className="flex-1 rounded-lg border border-accent bg-surface px-1 py-3 text-center text-[0.6875rem]">{step}</span>
                            </div>
                        ))}
                    </div>
                    <span className="text-[0.625rem] text-muted">NDA · architecture diagram</span>
                </div>
            )}
        </div>
    );
}
