"use client";

import { type CSSProperties, useEffect, useRef } from "react";

const STATS = [
    { label: "Building production software" },
    { value: "10+", label: "Tools in my day-to-day stack" },
    // TODO: later, swap the line above for this one, with the real project count in place of [X]
    // { value: "[X]+", label: "Professional & freelance projects delivered" },
    { value: "6", label: "Industries served" },
    { value: "4", label: "Professional certifications" },
];

// From 720px: three go 3 across; four go 2 x 2, then 4 across once each has about 220px
const COLUMNS = STATS.length === 4 ? "desktop:grid-cols-2 min-[58rem]:grid-cols-4" : "desktop:grid-cols-3";

// Below 720px: 2 columns with rules only between cells. A last stat on its own takes the full row.
const MOBILE_CELL = "max-desktop:odd:border-r max-desktop:odd:pl-0 max-desktop:nth-[-n+2]:border-b max-desktop:odd:last:col-span-2 max-desktop:odd:last:border-r-0";

// `years` comes from the server, so the server and browser render the same number
export function Stats({ years }: { years: number }) {
    const ref = useRef<HTMLElement>(null);

    // Plays the rise (.stats-rise in globals.css) once, the first time the strip is well into view
    useEffect(() => {
        const section = ref.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                section.dataset.inView = "";
                observer.disconnect();
            },
            { rootMargin: "0px 0px -15% 0px" },
        );
        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={ref} aria-label="Highlights" className="stats-rise border-text border-y px-6">
            <dl className={`grid grid-cols-2 ${COLUMNS}`}>
                {STATS.map(({ value, label }, index) => (
                    // The label comes first for screen readers; the value is shown on top
                    <div key={label} style={{ "--stat-i": index } as CSSProperties} className={`flex flex-col-reverse justify-end gap-2 border-border px-4 py-6 desktop:border-l desktop:px-6 desktop:py-8 ${MOBILE_CELL}`}>
                        <dt className="font-mono text-label text-muted uppercase tracking-[0.06em] max-desktop:text-[0.6875rem]">{label}</dt>
                        <dd className="stat-mask font-display text-stat max-desktop:text-[2.5rem]">
                            <span className="stat-value block">{value ?? `${years}+ yrs`}</span>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
