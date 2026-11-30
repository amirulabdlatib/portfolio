import Image, { type StaticImageData } from "next/image";
import type { Project } from "@/types/content";

// Shared by every kind of visual, so the NDA screen and the screenshots are always the same size
const THUMB_FRAME = "relative h-25 w-40 shrink-0 overflow-hidden rounded-md border border-border";
const HERO_FRAME = "relative aspect-16/10 min-w-0 max-w-xl flex-[1_1_32.5rem] self-start overflow-hidden rounded-[0.625rem] border border-border";

function Dots({ size }: { size: string }) {
    return [1, 2, 3].map((dot) => <span key={dot} className={`rounded-full bg-border ${size}`} />);
}

// Pieces of the redacted dashboard
const MUTED = "fill-muted opacity-35";
const REDACTED = "fill-text";
const BOX = "fill-none stroke-border";

/** Chart bar heights; the 4th is highlighted */
const BARS = [10, 18, 14, 24, 16, 21, 12, 19];
/** Activity panel rows: [y, redacted] */
const ITEMS = [
    [61, false],
    [69, true],
    [77, false],
] as const;
/** Table rows: [y, redacted] */
const ROWS = [
    [110, true],
    [122, false],
    [134, true],
] as const;

/** A side project's screenshot, filling its (positioned) parent from the top. `sizes` is its rendered width. */
export function Screenshot({ image, sizes, alt = "" }: { image: StaticImageData; sizes: string; alt?: string }) {
    return <Image src={image} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover object-top" />;
}

function NdaScreen() {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 150" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full bg-surface [&_*]:[vector-effect:non-scaling-stroke]">
            {/* Sidebar: logo, then the nav with the active item tinted */}
            <rect width="44" height="150" className="fill-soft" />
            <line x1="44" y1="0" x2="44" y2="150" className="stroke-border" />
            <rect x="10" y="7" width="24" height="6" rx="2" className="fill-text opacity-80" />
            <rect x="6" y="24" width="32" height="8" rx="2" className="fill-accent opacity-20" />
            <rect x="10" y="26.5" width="20" height="3" rx="1.5" className="fill-accent" />
            {[38, 48, 58, 68].map((y) => (
                <rect key={y} x="10" y={y} width="16" height="3" rx="1.5" className={MUTED} />
            ))}

            {/* Top bar: page title, the NDA tag, search. Nothing in the top-right corner, where the modal's close button sits. */}
            <line x1="44" y1="20" x2="240" y2="20" className="stroke-border" />
            <rect x="54" y="7" width="44" height="6" rx="2" className="fill-text opacity-80" />
            <rect x="106" y="4" width="26" height="12" rx="3" className="fill-none stroke-accent" />
            <text x="119" y="12.5" textAnchor="middle" className="fill-accent font-mono text-[7px]">
                NDA
            </text>
            <rect x="166" y="6" width="44" height="8" rx="4" className="fill-soft" />

            {/* Stat cards; the middle value is the only one left readable */}
            {[54, 114, 174].map((x, i) => (
                <g key={x}>
                    <rect x={x} y="26" width="56" height="20" rx="3" className={BOX} />
                    <rect x={x + 6} y="31" width="26" height="3" rx="1.5" className={MUTED} />
                    {i === 1 ? <rect x={x + 6} y="37" width="20" height="5" rx="2" className="fill-text opacity-80" /> : <rect x={x + 6} y="36.5" width="34" height="6" rx="1" className={REDACTED} />}
                </g>
            ))}

            {/* Bar chart */}
            <rect x="54" y="52" width="112" height="34" rx="3" className={BOX} />
            {BARS.map((height, i) => (
                <rect key={height} x={62 + i * 13} y={81 - height} width="7" height={height} rx="1" className={i === 3 ? "fill-accent" : MUTED} />
            ))}

            {/* Activity panel */}
            <rect x="172" y="52" width="58" height="34" rx="3" className={BOX} />
            {ITEMS.map(([y, redacted]) => (
                <g key={y}>
                    <circle cx="180" cy={y} r="2.5" className={MUTED} />
                    {redacted ? <rect x="186" y={y - 3} width="32" height="6" rx="1" className={REDACTED} /> : <rect x="186" y={y - 1.5} width="36" height="3" rx="1.5" className={MUTED} />}
                </g>
            ))}

            {/* Table: header, then rows with some names redacted and a status pill */}
            <rect x="54" y="94" width="176" height="8" rx="2" className="fill-soft" />
            {ROWS.map(([y, redacted]) => (
                <g key={y}>
                    {redacted ? <rect x="60" y={y - 3} width="40" height="6" rx="1" className={REDACTED} /> : <rect x="60" y={y - 1.5} width="36" height="3" rx="1.5" className={MUTED} />}
                    <rect x="112" y={y - 1.5} width="44" height="3" rx="1.5" className={MUTED} />
                    <rect x="198" y={y - 3.5} width="26" height="7" rx="3.5" className="fill-none stroke-accent" />
                    <line x1="54" y1={y + 6} x2="230" y2={y + 6} className="stroke-border" />
                </g>
            ))}
        </svg>
    );
}

/** The NDA screen with a caption along its bottom edge, for the featured project and the project modal */
export function NdaVisual() {
    return (
        <>
            <NdaScreen />
            <p className="absolute inset-x-0 bottom-0 border-border border-t bg-surface px-3 py-2 text-center font-mono text-[0.625rem] text-muted">NDA · client work, details kept private</p>
        </>
    );
}

/** Small visual beside a list row: the NDA screen for pro work, the screenshot if a side project has one, otherwise a browser frame. Decorative. */
export function ProjectThumb({ project }: { project: Project }) {
    if (project.category === "pro") {
        return (
            <div aria-hidden="true" className={THUMB_FRAME}>
                <NdaScreen />
            </div>
        );
    }

    if (project.image) {
        return (
            <div aria-hidden="true" className={`${THUMB_FRAME} bg-soft`}>
                <Screenshot image={project.image} sizes="160px" />
            </div>
        );
    }

    return (
        <div aria-hidden="true" className="flex h-25 w-40 shrink-0 rounded-md border border-border bg-soft p-2.5">
            <div className="flex flex-1 flex-col overflow-hidden rounded border border-border bg-surface">
                <div className="flex gap-0.5 border-border border-b px-1.5 py-1">
                    <Dots size="size-1" />
                </div>
                <div className="grid flex-1 place-items-center font-mono text-[0.625rem] text-muted">{project.domain}</div>
            </div>
        </div>
    );
}

/** Large 16:10 visual for the featured project: the NDA screen for pro work, the screenshot if a side project has one, otherwise a browser frame */
export function ProjectHero({ project }: { project: Project }) {
    if (project.category === "pro") {
        return (
            <div className={HERO_FRAME}>
                <NdaVisual />
            </div>
        );
    }

    if (project.image) {
        return (
            <div aria-hidden="true" className={`${HERO_FRAME} bg-soft`}>
                <Screenshot image={project.image} sizes="(width < 45rem) 100vw, 576px" />
            </div>
        );
    }

    return (
        <div aria-hidden="true" className="flex aspect-16/10 min-h-0 min-w-0 max-w-xl flex-[1_1_32.5rem] self-start overflow-hidden rounded-[0.625rem] border border-border bg-soft p-6">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-surface">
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
        </div>
    );
}
