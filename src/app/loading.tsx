import { ProgressBars } from "@/components/progress-bars";

/** Shown while the page streams in: the hero's progress bars, with the long one moving along every 600ms. */
export default function Loading() {
    return (
        <main id="main" tabIndex={-1} aria-busy="true" className="outline-none">
            {/* Fills the first screen like the hero. Fades in after 150ms, so a quick load never flashes it. */}
            <div className="enter grid min-h-[calc(100dvh-3.5rem)] place-content-center justify-items-center gap-4 [--enter-delay:150ms] [--enter-duration:320ms]">
                <ProgressBars count={3} active={0} cycling />
                <output className="font-mono text-label text-muted uppercase">Loading</output>
            </div>
        </main>
    );
}
