type Options = {
    /** Target height in px; defaults to the element's current height */
    to?: number;
    duration?: number;
    /** "forwards" holds the end height until the caller cancels the animation (for collapsing before rows hide) */
    fill?: FillMode;
};

/**
 * Animate an element from its old height to a new one, so the page doesn't jump.
 * Skipped with reduced motion, when it returns undefined.
 */
export function animateHeight(element: HTMLElement, from: number, { to, duration = 420, fill = "none" }: Options = {}) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // A quick second click starts from wherever the running animation had got to.
    // The current height is read only after cancelling, or it would be the animated one.
    for (const animation of element.getAnimations()) animation.cancel();
    const end = to ?? element.offsetHeight;
    element.style.overflowY = "clip";
    const animation = element.animate([{ height: `${from}px` }, { height: `${end}px` }], {
        duration,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", // --ease-out
        fill,
    });
    // Only the latest animation clears the clip; a cancelled one would otherwise clear it mid-animation
    animation.finished.then(
        () => element.style.removeProperty("overflow-y"),
        () => {},
    );
    return animation;
}
