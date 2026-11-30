"use client";

import { type PointerEvent, useEffect, useRef } from "react";
import type { Project } from "@/types/content";
import { projectTag } from "./project-tag";
import { NdaVisual, Screenshot } from "./project-visual";

const LABEL = "mb-1 font-mono text-accent text-xs";

function isOutside({ clientX, clientY, currentTarget }: PointerEvent<HTMLDialogElement>) {
    const box = currentTarget.getBoundingClientRect();
    return clientX < box.left || clientX > box.right || clientY < box.top || clientY > box.bottom;
}

/** Native modal: the browser traps focus, closes on Esc and returns focus to the opener. */
export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const pressedOutside = useRef(false);
    const closing = useRef(false);

    useEffect(() => dialogRef.current?.showModal(), []);

    /** Plays the exit (`.project-modal[data-closing]` in globals.css), then closes, which unmounts. */
    async function requestClose() {
        const dialog = dialogRef.current;
        if (!dialog || closing.current) return;
        closing.current = true;
        dialog.dataset.closing = "";
        const animations = dialog.getAnimations({ subtree: true });
        await Promise.race([Promise.allSettled(animations.map((animation) => animation.finished)), new Promise((resolve) => setTimeout(resolve, 1000))]);
        dialog.close();
    }

    return (
        <dialog
            ref={dialogRef}
            // Closes on a backdrop click. React's types don't list the attribute yet.
            {...{ closedby: "any" }}
            aria-labelledby="project-modal-title"
            onClose={onClose}
            // Esc and backdrop clicks: animate out instead of closing at once
            onCancel={(event) => {
                event.preventDefault();
                requestClose();
            }}
            onPointerDown={(event) => {
                pressedOutside.current = isOutside(event);
            }}
            onPointerUp={(event) => {
                // Fallback for browsers without `closedby` (Safari)
                if ("closedBy" in HTMLDialogElement.prototype) return;
                if (pressedOutside.current && isOutside(event)) requestClose();
            }}
            className="project-modal m-auto max-h-[88dvh] w-[calc(100%-2.5rem)] max-w-160 overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface text-text shadow-[0_24px_64px_rgb(0_0_0/0.25)] backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-[rgb(9_9_11/0.6)] backdrop:backdrop-blur-xs"
        >
            {/* Grows past 16:7 if the NDA page needs it */}
            <div className="relative flex aspect-16/7 items-center justify-center border-border border-b bg-soft p-6">
                {project.category === "pro" ? (
                    <NdaVisual pageClassName="h-28 desktop:h-40" />
                ) : project.image ? (
                    <Screenshot image={project.image} sizes="(width < 45rem) 100vw, 640px" alt={`Screenshot of ${project.name}`} />
                ) : (
                    <p className="font-mono text-muted text-xs">screenshot placeholder</p>
                )}
                <button type="button" onClick={requestClose} aria-label="Close project details" className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-surface">
                    <span aria-hidden="true">✕</span>
                </button>
            </div>

            <div className="flex flex-col gap-5 p-7">
                <div>
                    <p className="font-mono text-muted text-xs uppercase">{projectTag(project)}</p>
                    <h3 id="project-modal-title" className="font-bold text-[1.75rem] tracking-[-0.02em]">
                        {project.name}
                    </h3>
                </div>

                <div className="rounded-[0.625rem] bg-soft px-4 py-3.5">
                    <h4 className={LABEL}>purpose</h4>
                    <p>{project.purpose}</p>
                </div>

                <div className="flex flex-col gap-2 text-muted">
                    <h4 className={LABEL}>about the project</h4>
                    <p>{project.description}</p>
                    {project.details && <p>{project.details}</p>}
                </div>

                <ul aria-label="Built with" className="flex flex-wrap gap-1.5">
                    {project.stack.map((tool) => (
                        <li key={tool} className="rounded-md border border-border px-2.5 py-0.5 font-mono text-muted text-xs">
                            {tool}
                        </li>
                    ))}
                </ul>

                {project.category === "side" && project.url && (
                    <div className="flex flex-wrap gap-3 pt-1">
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-1.5 rounded-lg bg-accent px-5 font-semibold text-on-accent">
                            Visit live site <span aria-hidden="true">↗</span>
                            <span className="sr-only">(opens in a new tab)</span>
                        </a>
                    </div>
                )}
            </div>
        </dialog>
    );
}
