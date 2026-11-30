"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/contact";
import { CodeCard } from "./code-card";
import { ProgressBars } from "./progress-bars";

const PHRASES = [
    { head: "Think like", tail: "an architect." },
    { head: "Build like", tail: "an engineer." },
    { head: "Ship with", tail: "AI." },
];
const HEADLINE = PHRASES.map(({ head, tail }) => `${head} ${tail}`).join(" ");

// Rotating phrase states. With reduced motion this is a plain 200ms crossfade.
const PHRASE_IN = "transition-[opacity,translate] duration-200 ease-out motion-safe:duration-320";
const PHRASE_OUT = "opacity-0 transition-[opacity,translate] duration-200 ease-in motion-safe:-translate-y-2.5";
const PHRASE_WAITING = "opacity-0 motion-safe:translate-y-3.5";

const BUTTON = "inline-flex min-h-12 items-center gap-2 rounded-lg border px-6 font-semibold transition-opacity hover:opacity-85";

/** Phrase index that advances on a timer while the tab is visible. */
function useRotation() {
    const [index, setIndex] = useState(0);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const onChange = () => setHidden(document.hidden);
        onChange();
        document.addEventListener("visibilitychange", onChange);
        return () => document.removeEventListener("visibilitychange", onChange);
    }, []);

    useEffect(() => {
        if (hidden) return;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const timer = setInterval(() => setIndex((current) => (current + 1) % PHRASES.length), reduceMotion ? 4000 : 2600);
        return () => clearInterval(timer);
    }, [hidden]);

    return index;
}

/** Moves the hero spotlight (`.hero-spotlight` in globals.css) to the mouse. */
function useSpotlight() {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = ref.current;
        if (!section) return;
        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            // Read each time: the section's position changes as the page scrolls
            const rect = section.getBoundingClientRect();
            section.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
            section.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
        };
        section.addEventListener("pointermove", onMove);
        return () => section.removeEventListener("pointermove", onMove);
    }, []);

    return ref;
}

export function Hero() {
    const index = useRotation();
    const previous = (index + PHRASES.length - 1) % PHRASES.length;
    const spotlight = useSpotlight();

    return (
        // Fills the first screen (minus the 56px navbar) on landscape screens only; on tall portrait tablets it would leave a big gap
        <section ref={spotlight} className="@container relative isolate px-6 py-14 desktop:landscape:flex desktop:landscape:min-h-[calc(100dvh-3.5rem)] desktop:landscape:flex-col desktop:landscape:justify-center">
            <div aria-hidden="true" className="blueprint-grid enter absolute inset-0 -z-10 [--enter-duration:800ms]" />
            <div aria-hidden="true" className="hero-spotlight absolute inset-0 -z-10" />

            {/* The grid spans the screen; the content stops at 1280px so the columns stay close.
                Below 988px (35rem + 3rem gap + 23.75rem) the columns stack, so the content narrows to the card's 576px and centres. */}
            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-12 @max-[61.75rem]:max-w-xl">
                <div className="min-w-0 flex-[1_1_35rem]">
                    <h1 aria-label={HEADLINE} className="enter grid min-h-[2em] text-hero [--enter-delay:80ms] [--enter-duration:560ms] [--enter-y:16px]">
                        {/* All phrases share one grid cell, so the tallest one sets the height */}
                        {PHRASES.map(({ head, tail }, i) => {
                            const state = i === index ? PHRASE_IN : i === previous ? PHRASE_OUT : PHRASE_WAITING;
                            return (
                                <span key={tail} aria-hidden="true" className="[grid-area:1/1]">
                                    {/* Head and tail always take a line each, so no phrase leaves a gap */}
                                    <span className={`block w-fit ${state} ${i === index ? "motion-safe:delay-200" : ""}`}>{head}</span>
                                    <span className={`block w-fit text-accent ${state} ${i === index ? "motion-safe:delay-260" : ""}`}>{tail}</span>
                                </span>
                            );
                        })}
                    </h1>

                    <ProgressBars count={PHRASES.length} active={index} className="enter mt-5 [--enter-delay:240ms] [--enter-duration:320ms]" />

                    <p className="enter mt-8 max-w-[33.75rem] text-muted text-xl [--enter-delay:200ms] [--enter-y:12px]">Software solutions built around your business, so you don't have to worry about the tech.</p>

                    <div className="enter mt-8 flex flex-wrap gap-3 [--enter-delay:280ms] [--enter-y:12px]">
                        {/* Opens the WhatsApp chat; scrolls to Contact instead while no number is set */}
                        <a href={contact.whatsapp || "#contact"} target={contact.whatsapp ? "_blank" : undefined} rel="noopener noreferrer" className={`${BUTTON} border-accent bg-accent text-on-accent`}>
                            Get in touch <span aria-hidden="true">{contact.whatsapp ? "↗" : "→"}</span>
                            {contact.whatsapp && <span className="sr-only">(opens WhatsApp in a new tab)</span>}
                        </a>
                        <a href="#work" className={`${BUTTON} border-text`}>
                            View projects
                        </a>
                    </div>

                    <p className="enter mt-8 flex flex-wrap items-center gap-x-2 font-mono text-[0.8125rem] text-muted uppercase tracking-[0.06em] [--enter-delay:360ms] [--enter-duration:320ms]">
                        Kuala Lumpur, Malaysia <span aria-hidden="true">·</span>
                        <span className="flex items-center gap-2">
                            <span aria-hidden="true" className="text-ok">
                                ●
                            </span>
                            Open to work
                        </span>
                    </p>
                </div>

                <div className="enter min-w-0 max-w-xl flex-[1_1_23.75rem] [--enter-delay:240ms] [--enter-duration:640ms] [--enter-scale:0.98] [--enter-y:20px]">
                    <CodeCard active={index} />
                </div>
            </div>
        </section>
    );
}
