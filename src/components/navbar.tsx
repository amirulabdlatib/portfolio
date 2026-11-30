"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
    { id: "about", number: "01", label: "About" },
    { id: "work", number: "02", label: "Work" },
    { id: "toolbox", number: "03", label: "Toolbox" },
];

/** Id of the section crossing the middle of the screen, if it has a nav link. */
function useActiveSection() {
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const { target, isIntersecting } of entries) {
                    setActive((current) => {
                        if (isIntersecting) return target.id;
                        return current === target.id ? null : current;
                    });
                }
            },
            { rootMargin: "-50% 0px -50% 0px" },
        );

        for (const { id } of LINKS) {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        }

        return () => observer.disconnect();
    }, []);

    return active;
}

function OpenToWork() {
    return (
        <>
            <span aria-hidden="true" className="text-ok">
                ■
            </span>
            Open to work
        </>
    );
}

export function Navbar() {
    const [open, setOpen] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const active = useActiveSection();

    // While the mobile menu is open: Esc, or a tap or focus outside the menu, closes it
    useEffect(() => {
        if (!open) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setOpen(false);
            menuButtonRef.current?.focus();
        };
        const onOutside = (event: Event) => {
            if (!navRef.current?.contains(event.target as Node)) setOpen(false);
        };

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onOutside);
        document.addEventListener("focusin", onOutside);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onOutside);
            document.removeEventListener("focusin", onOutside);
        };
    }, [open]);

    return (
        <header className="sticky top-0 z-50 flex h-14 border-b border-text bg-nav-bg font-mono text-label uppercase backdrop-blur-md">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-1.5 focus:left-6 focus:z-10 focus:bg-text focus:px-4 focus:py-3 focus:text-bg">
                Skip to content
            </a>

            <nav ref={navRef} aria-label="Primary" className="flex">
                <button
                    ref={menuButtonRef}
                    type="button"
                    aria-expanded={open}
                    aria-controls="nav-menu"
                    onClick={() => setOpen(!open)}
                    className="flex min-w-28 cursor-pointer items-center gap-2 px-6 uppercase focus-visible:-outline-offset-2 desktop:hidden"
                >
                    <span aria-hidden="true">{open ? "✕" : "☰"}</span>
                    {open ? "Close" : "Menu"}
                </button>

                {/* A dropdown panel on mobile, an inline row from 720px up */}
                <div
                    id="nav-menu"
                    data-open={open ? "" : undefined}
                    className={`nav-panel max-desktop:absolute max-desktop:inset-x-0 max-desktop:top-full max-desktop:max-h-[calc(100dvh-3.5rem)] max-desktop:overflow-y-auto max-desktop:border-b max-desktop:border-text max-desktop:bg-bg max-desktop:shadow-[0_16px_32px_rgb(0_0_0/0.12)] desktop:flex desktop:pl-2 ${open ? "" : "max-desktop:hidden"}`}
                >
                    <ul className="desktop:flex">
                        {LINKS.map(({ id, number, label }) => (
                            <li key={id} className="border-border max-desktop:not-last:border-b desktop:flex">
                                <a
                                    href={`#${id}`}
                                    aria-current={active === id ? "location" : undefined}
                                    onClick={() => setOpen(false)}
                                    className="group flex items-baseline gap-4 px-6 py-4 text-muted transition-colors hover:text-text focus-visible:-outline-offset-2 aria-[current=location]:text-text aria-[current=location]:shadow-[inset_0_-2px_0_var(--accent)] forced-colors:aria-[current=location]:underline desktop:items-center desktop:gap-2 desktop:px-4 desktop:py-0"
                                >
                                    <span className="group-aria-[current=location]:text-accent">{number}</span>
                                    <span className="max-desktop:font-display max-desktop:font-bold max-desktop:text-[1.75rem] max-desktop:text-text max-desktop:normal-case max-desktop:leading-tight max-desktop:tracking-[-0.02em]">
                                        {label}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="flex items-center gap-2 border-t border-border px-6 py-4 text-muted desktop:hidden">
                        <OpenToWork /> · Kuala Lumpur
                    </p>
                </div>
            </nav>

            <div className="ml-auto flex">
                <p className="flex items-center gap-2 border-l border-border px-4 text-muted max-desktop:hidden">
                    <OpenToWork />
                </p>
                <ThemeToggle />
                <a href="#contact" className="flex items-center gap-2 bg-text px-6 text-bg focus-visible:-outline-offset-4">
                    Contact <span aria-hidden="true">→</span>
                </a>
            </div>
        </header>
    );
}
