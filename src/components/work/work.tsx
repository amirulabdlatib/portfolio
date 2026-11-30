"use client";

import { type CSSProperties, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { projects } from "@/content/projects";
import type { Project } from "@/types/content";
import { SectionLabel } from "../section-label";
import { ProjectModal } from "./project-modal";
import { projectTag } from "./project-tag";
import { ProjectHero, ProjectThumb } from "./project-visual";

const FILTERS = [
    { id: "all", label: "All" },
    { id: "pro", label: "Professional" },
    { id: "side", label: "Side projects" },
] as const;

/** Rows under the featured project at first, and added by each "Load more" */
const STEP = 3;

function NameButton({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
    return (
        <button type="button" aria-haspopup="dialog" onClick={() => onOpen(project)} className="min-h-11 cursor-pointer text-left hover:underline">
            {project.name}{" "}
            <span aria-hidden="true" className="text-accent">
                ↗
            </span>
        </button>
    );
}

function Stack({ tools, className = "" }: { tools: string[]; className?: string }) {
    return (
        <ul aria-label="Built with" className={`flex flex-wrap gap-x-4 gap-y-1 font-mono text-muted text-xs ${className}`}>
            {tools.map((tool) => (
                <li key={tool}>{tool}</li>
            ))}
        </ul>
    );
}

export function Work() {
    const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
    const [shown, setShown] = useState(STEP);
    const [active, setActive] = useState<Project | null>(null);
    const listRef = useRef<HTMLOListElement>(null);

    const visible = projects.filter((project) => filter === "all" || project.category === filter);
    const remaining = Math.max(0, visible.length - 1 - shown);

    function loadMore() {
        const list = listRef.current;
        const firstNew = shown + 1;
        const from = list?.offsetHeight ?? 0;
        flushSync(() => setShown(shown + STEP));

        // Grow the list from its old height to the new one, so the page doesn't jump (rows fade in via .work-reveal)
        if (list && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            list.style.overflowY = "clip";
            list.animate([{ height: `${from}px` }, { height: `${list.offsetHeight}px` }], {
                duration: 420,
                easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", // --ease-out
            }).finished.then(
                () => list.style.removeProperty("overflow-y"),
                () => list.style.removeProperty("overflow-y"),
            );
        }

        // The button disappears with the last batch, so hand focus to the first project it revealed
        if (remaining <= STEP) list?.children[firstNew]?.querySelector("button")?.focus();
    }

    return (
        <section id="work" aria-labelledby="work-title" className="px-6 py-14">
            <SectionLabel>02 — Work</SectionLabel>

            <div className="mt-4 mb-6 flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
                <h2 id="work-title" className="text-section">
                    Built for real businesses
                </h2>
                <fieldset className="flex flex-wrap gap-x-4.5">
                    <legend className="sr-only">Filter projects</legend>
                    {FILTERS.map(({ id, label }) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={filter === id}
                            onClick={() => {
                                setFilter(id);
                                setShown(STEP);
                            }}
                            className="min-h-11 min-w-11 cursor-pointer font-medium font-mono text-label text-muted uppercase tracking-[0.06em] transition-colors hover:text-text aria-pressed:text-text aria-pressed:shadow-[inset_0_-2px_0_var(--accent)] forced-colors:aria-pressed:underline"
                        >
                            {label}
                        </button>
                    ))}
                </fieldset>
            </div>

            {/* Every project in the filter is in the page; the ones past the limit are only hidden */}
            <ol ref={listRef} className="border-text border-t">
                {visible.map((project, index) => {
                    const number = String(index + 1).padStart(2, "0");

                    if (index === 0) {
                        return (
                            <li key={project.name} className="flex flex-wrap gap-x-10 gap-y-8 border-text border-b py-8">
                                <ProjectHero project={project} />
                                <div className="flex min-w-0 max-w-2xl flex-[1_1_21.25rem] flex-col items-start gap-4">
                                    <p className="flex flex-wrap gap-x-3.5 gap-y-1.5 font-mono text-label uppercase tracking-[0.06em]">
                                        <span className="text-accent">{number} · Featured</span>
                                        <span className="text-muted">{projectTag(project)}</span>
                                    </p>
                                    <h3 className="text-featured">
                                        <NameButton project={project} onOpen={setActive} />
                                    </h3>
                                    <p className="text-pretty font-medium text-lg">{project.purpose}</p>
                                    <p className="text-pretty text-muted">{project.description}</p>
                                    <Stack tools={project.stack} />
                                </div>
                            </li>
                        );
                    }

                    // Rows past the first batch animate in when "Load more" reveals them; --reveal-i staggers each batch
                    const revealed = index > STEP;

                    return (
                        <li
                            key={project.name}
                            hidden={index > shown}
                            style={revealed ? ({ "--reveal-i": (index - 1) % STEP } as CSSProperties) : undefined}
                            className={`flex flex-wrap items-center gap-x-6 gap-y-4 border-border border-b py-5 ${revealed ? "work-reveal" : ""}`}
                        >
                            <span className="w-7 shrink-0 font-mono text-[0.8125rem] text-accent">{number}</span>
                            <ProjectThumb project={project} />
                            <div className="min-w-0 flex-[1_1_17.5rem]">
                                <div className="flex flex-wrap items-center gap-x-3">
                                    <h3 className="text-project">
                                        <NameButton project={project} onOpen={setActive} />
                                    </h3>
                                    <p className="font-mono text-[0.6875rem] text-muted uppercase tracking-[0.04em]">{projectTag(project)}</p>
                                </div>
                                <p className="text-pretty text-muted">{project.purpose}</p>
                            </div>
                            <Stack tools={project.stack} className="flex-[0_1_12.5rem]" />
                        </li>
                    );
                })}
            </ol>

            {remaining > 0 && (
                <div className="flex justify-center pt-8">
                    <button
                        type="button"
                        onClick={loadMore}
                        className="group flex min-h-12 cursor-pointer flex-wrap items-center justify-center gap-x-2.5 rounded-lg border border-text px-6 font-medium font-mono text-label uppercase tracking-[0.06em] transition-[background-color,scale] duration-(--dur-fast) ease-out hover:bg-surface motion-safe:active:scale-97"
                    >
                        Load more projects <span className="text-accent">· {remaining} more</span>{" "}
                        <span aria-hidden="true" className="transition-transform duration-(--dur-fast) ease-out motion-safe:group-hover:translate-y-0.5">
                            ↓
                        </span>
                    </button>
                </div>
            )}

            {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
        </section>
    );
}
