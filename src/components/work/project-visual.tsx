import Image, { type StaticImageData } from "next/image";
import type { Project } from "@/types/content";

// Shared by every kind of visual, so the NDA page and the screenshots are always the same size
const THUMB_FRAME = "relative h-25 w-40 shrink-0 overflow-hidden rounded-md border border-border";
const HERO_FRAME = "relative aspect-16/10 min-w-0 max-w-xl flex-[1_1_32.5rem] self-start overflow-hidden rounded-[0.625rem] border border-border";

function Dots({ size }: { size: string }) {
    return [1, 2, 3].map((dot) => <span key={dot} className={`rounded-full bg-border ${size}`} />);
}

/** Text lines on the page: [y, x, width, redacted] */
const LINES = [
    [34, 12, 216, false],
    [44, 12, 150, true],
    [54, 12, 190, false],
    [64, 12, 78, false],
    [64, 96, 120, true],
    [76, 12, 216, false],
    [86, 12, 216, true],
    [96, 12, 132, false],
    [108, 12, 204, false],
    [118, 12, 96, true],
    [118, 114, 78, false],
    [130, 12, 162, false],
] as const;

/** A side project's screenshot, filling its (positioned) parent from the top. `sizes` is its rendered width. */
export function Screenshot({ image, sizes, alt = "" }: { image: StaticImageData; sizes: string; alt?: string }) {
    return <Image src={image} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover object-top" />;
}

/** A confidential page with redacted lines, filling its (positioned) parent from the top like a screenshot. Professional work is under NDA, so every pro project shows this instead of screenshots. Decorative. */
function NdaPage() {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 150" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full bg-surface">
            <rect x="12" y="13" width="84" height="7" rx="2" className="fill-text opacity-80" />
            {/* Beside the title, clear of the modal's close button */}
            <rect x="104" y="11" width="26" height="12" rx="3" vectorEffect="non-scaling-stroke" className="fill-none stroke-accent" />
            <text x="117" y="19.5" textAnchor="middle" className="fill-accent font-mono text-[7px]">
                NDA
            </text>
            {LINES.map(([y, x, width, redacted]) =>
                redacted ? <rect key={`${x}-${y}`} x={x} y={y - 1} width={width} height="6" rx="1" className="fill-text" /> : <rect key={`${x}-${y}`} x={x} y={y} width={width} height="4" rx="2" className="fill-muted opacity-35" />,
            )}
        </svg>
    );
}

/** The NDA page with a caption along its bottom edge, for the featured project and the project modal */
export function NdaVisual() {
    return (
        <>
            <NdaPage />
            <p className="absolute inset-x-0 bottom-0 border-border border-t bg-surface px-3 py-2 text-center font-mono text-[0.625rem] text-muted">NDA · client work, details kept private</p>
        </>
    );
}

/** Small visual beside a list row: the NDA page for pro work, the screenshot if a side project has one, otherwise a browser frame. Decorative. */
export function ProjectThumb({ project }: { project: Project }) {
    if (project.category === "pro") {
        return (
            <div aria-hidden="true" className={THUMB_FRAME}>
                <NdaPage />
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

/** Large 16:10 visual for the featured project: the NDA page for pro work, the screenshot if a side project has one, otherwise a browser frame */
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
