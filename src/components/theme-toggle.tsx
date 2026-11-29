"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
    const { resolvedTheme, systemTheme, setTheme } = useTheme();

    const toggle = () => {
        const next = resolvedTheme === "dark" ? "light" : "dark";
        // Choosing what the device already uses goes back to following the device
        setTheme(next === systemTheme ? "system" : next);
    };

    return (
        <button type="button" aria-label="Toggle dark mode" onClick={toggle} className="grid w-14 cursor-pointer place-items-center border-l border-border focus-visible:-outline-offset-2">
            {/* CSS picks the icon, so it is right before React loads */}
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 dark:hidden">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden size-5 dark:block">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
        </button>
    );
}
