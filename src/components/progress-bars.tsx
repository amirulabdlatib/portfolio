// Inactive 12px, active 28px, 6px apart: three bars make a 28 + 12 + 12 + 6 + 6 = 64px track
const BAR_SHORT = 12;
const BAR_LONG = 28;
const BAR_GAP = 6;

/** Left edge of bar `i` when bar `active` is the long one. */
function barOffset(i: number, active: number) {
    return i * (BAR_SHORT + BAR_GAP) + (active < i ? BAR_LONG - BAR_SHORT : 0);
}

// With `cycling`, each of the three bars runs its own CSS animation (globals.css, --animate-load-*), so the
// long one moves along every 600ms without JavaScript. That matters on the loading screen, whose scripts
// don't run until the page itself arrives. With reduced motion the bars jump and only the colour fades.
const CYCLING = [
    "animate-load-bar-1 motion-reduce:[animation-timing-function:step-end] *:animate-load-accent-1",
    "animate-load-bar-2 motion-reduce:[animation-timing-function:step-end] *:animate-load-accent-2",
    "animate-load-bar-3 motion-reduce:[animation-timing-function:step-end] *:animate-load-accent-3",
];

/**
 * The hero's progress bars (section 6.2): the active one is long and in the accent colour.
 * Each bar is a 28px pill that moves with translate and shrinks with scale, and the accent fades in on a layer
 * above it, so only transform and opacity animate (width and background-color can't run on the compositor).
 * With reduced motion the bars jump to their new size and only the colour fades.
 */
export function ProgressBars({ count, active, cycling = false, className = "" }: { count: number; active: number; cycling?: boolean; className?: string }) {
    const bars = Array.from({ length: count }, (_, i) => i);

    return (
        <div aria-hidden="true" className={`relative h-1 ${className}`} style={{ width: (count - 1) * (BAR_SHORT + BAR_GAP) + BAR_LONG }}>
            {bars.map((bar) => (
                <span
                    key={bar}
                    className={`absolute inset-y-0 left-0 w-7 origin-left overflow-hidden rounded-full bg-border ease-out motion-safe:transition-[translate,scale] motion-safe:duration-300 ${cycling ? CYCLING[bar] : ""}`}
                    style={{ translate: `${barOffset(bar, active)}px 0`, scale: bar === active ? "1" : `${BAR_SHORT / BAR_LONG} 1` }}
                >
                    <span className={`block size-full bg-accent transition-opacity duration-300 ease-out ${bar === active ? "" : "opacity-0"}`} />
                </span>
            ))}
        </div>
    );
}
