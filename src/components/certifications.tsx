"use client";

import { useState } from "react";
import { certs } from "@/content/certs";

const VISIBLE = 5;
const SORTED = certs.toSorted((a, b) => b.date.localeCompare(a.date));
// A fixed locale and time zone, so the server and every browser print the same text
const MONTH = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function Certifications() {
    const [expanded, setExpanded] = useState(false);

    return (
        <section aria-labelledby="certifications-title" className="px-6 py-14">
            <h2 id="certifications-title" className="flex items-center gap-4 font-mono text-label text-muted uppercase">
                Certifications
                <span aria-hidden="true" className="flex-1 border-border border-t" />
            </h2>

            {/* Below 720px: name over issuer and date | verify. From 720px: one column each. */}
            <ul id="certifications-list" className="mt-4 border-text border-t">
                {SORTED.map(({ name, issuer, date, url }, index) => (
                    <li
                        key={name}
                        hidden={!expanded && index >= VISIBLE}
                        className="grid min-h-18 grid-cols-[minmax(0,1fr)_auto] content-center items-center gap-x-4 gap-y-0.5 border-border py-3.5 not-first:border-t desktop:grid-cols-[minmax(0,1fr)_8.75rem_6.875rem_6rem]"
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
                        aria-expanded={expanded}
                        aria-controls="certifications-list"
                        onClick={() => setExpanded(!expanded)}
                        className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-text px-6 font-medium font-mono text-label uppercase tracking-[0.06em]"
                    >
                        {expanded ? "Show fewer" : `Show all ${certs.length} certifications`}
                        <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
                    </button>
                </div>
            )}
        </section>
    );
}
