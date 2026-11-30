"use client";

import { type CSSProperties, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { certs } from "@/content/certs";
import { animateHeight } from "@/lib/animate-height";

const VISIBLE = 5;
const SORTED = certs.toSorted((a, b) => b.date.localeCompare(a.date));
// A fixed locale and time zone, so the server and every browser print the same text
const MONTH = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function Certifications() {
    const [expanded, setExpanded] = useState(false);
    /** True while "Show fewer" shrinks the list, before the extra rows hide; the button shows the new state straight away */
    const [closing, setClosing] = useState(false);
    const listRef = useRef<HTMLUListElement>(null);
    /** Counts clicks, so only the latest one hides the rows when the shrink ends */
    const toggleRef = useRef(0);
    const open = expanded && !closing;

    async function toggle() {
        const list = listRef.current;
        if (!list) return;
        const token = ++toggleRef.current;
        const extra = [...list.children].slice(VISIBLE) as HTMLElement[];

        // Clicked "Show all" while the list was still shrinking: grow it back from where it got to
        if (closing) {
            const from = list.offsetHeight;
            for (const row of extra) {
                const opacity = getComputedStyle(row).opacity;
                for (const animation of row.getAnimations()) animation.cancel();
                row.animate([{ opacity }, { opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }); // --dur-fast, --ease-out
            }
            setClosing(false);
            animateHeight(list, from);
            return;
        }

        // Show all: grow the list open; the rows fade in via .row-reveal
        if (!expanded) {
            const from = list.offsetHeight;
            flushSync(() => setExpanded(true));
            animateHeight(list, from);
            return;
        }

        // Show fewer: the extra rows fade out as the list shrinks to the first rows, then they hide
        setClosing(true);
        const to = (extra[0]?.getBoundingClientRect().top ?? 0) - list.getBoundingClientRect().top;
        const shrink = animateHeight(list, list.offsetHeight, { to, fill: "forwards" });
        const fades = extra.map((row) => row.animate([{ opacity: 0 }], { duration: 200, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" }).finished); // --ease-in
        await Promise.allSettled([shrink?.finished, ...fades]);
        if (token !== toggleRef.current) return; // A later click took over

        flushSync(() => {
            setExpanded(false);
            setClosing(false);
        });
        // The rows are hidden now, so the held end states can go
        shrink?.cancel();
        for (const row of extra) for (const animation of row.getAnimations()) animation.cancel();
    }

    return (
        <section aria-labelledby="certifications-title" className="px-6 py-14">
            <h2 id="certifications-title" className="flex items-center gap-4 font-mono text-label text-muted uppercase">
                Certifications
                <span aria-hidden="true" className="flex-1 border-border border-t" />
            </h2>

            {/* Below 720px: name over issuer and date | verify. From 720px: one column each. */}
            <ul id="certifications-list" ref={listRef} className="mt-4 border-text border-t">
                {SORTED.map(({ name, issuer, date, url }, index) => (
                    <li
                        key={name}
                        hidden={!expanded && index >= VISIBLE}
                        style={{ "--reveal-i": index - VISIBLE } as CSSProperties}
                        className={`${index >= VISIBLE ? "row-reveal" : ""} grid min-h-18 grid-cols-[minmax(0,1fr)_auto] content-center items-center gap-x-4 gap-y-0.5 border-border py-3.5 not-first:border-t desktop:grid-cols-[minmax(0,1fr)_8.75rem_6.875rem_6rem]`}
                    >
                        <h3 className="col-start-1 row-start-1 font-sans font-semibold leading-[1.35]">{name}</h3>
                        <div className="col-start-1 row-start-2 flex flex-wrap gap-x-1.5 font-mono text-[0.6875rem] text-muted uppercase tracking-[0.04em] desktop:contents desktop:text-xs">
                            <p className="desktop:col-start-2 desktop:row-start-1">{issuer}</p>
                            <span aria-hidden="true" className="desktop:hidden">
                                ·
                            </span>
                            <time dateTime={date} className="desktop:col-start-3 desktop:row-start-1 desktop:normal-case">
                                {MONTH.format(new Date(date))}
                            </time>
                        </div>
                        {url && (
                            <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Verify ${name} (opens in a new tab)`}
                                className="col-start-2 row-span-2 row-start-1 flex min-h-11 min-w-11 items-center justify-end gap-1 justify-self-end font-mono text-label uppercase tracking-[0.04em] hover:underline desktop:col-start-4 desktop:row-span-1"
                            >
                                Verify <span aria-hidden="true">↗</span>
                            </a>
                        )}
                    </li>
                ))}
            </ul>

            {certs.length > VISIBLE && (
                <div className="flex justify-center pt-6">
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls="certifications-list"
                        onClick={toggle}
                        className="group flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-text px-6 font-medium font-mono text-label uppercase tracking-[0.06em] transition-[background-color,scale] duration-(--dur-fast) ease-out hover:bg-surface motion-safe:active:scale-97"
                    >
                        {open ? "Show fewer" : `Show all ${certs.length} certifications`}
                        {/* Nudges the way the list will move: down to open, up to close */}
                        <span aria-hidden="true" className={`transition-transform duration-(--dur-fast) ease-out ${open ? "motion-safe:group-hover:-translate-y-0.5" : "motion-safe:group-hover:translate-y-0.5"}`}>
                            {open ? "↑" : "↓"}
                        </span>
                    </button>
                </div>
            )}
        </section>
    );
}
