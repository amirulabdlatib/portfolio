import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CodeWindow, comment, cursor, keyword, string } from "@/components/code-card";
import { Footer } from "@/components/footer";
import { SectionLabel } from "@/components/section-label";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
    title: "Page not found",
};

const BUTTON = "inline-flex min-h-12 items-center gap-2 rounded-lg border px-6 font-semibold transition-opacity hover:opacity-85";

const LINES: { id: string; code: ReactNode }[] = [
    { id: "intro", code: comment("// looking for the page you asked for") },
    {
        id: "find",
        code: (
            <>
                {keyword("const")}
                {" page = "}
                {keyword("await")}
                {" find(url);"}
            </>
        ),
    },
    {
        id: "if",
        code: (
            <>
                {keyword("if")}
                {" (!page) {"}
            </>
        ),
    },
    { id: "note", code: comment("  // not on the blueprint") },
    {
        id: "return",
        code: (
            <>
                {"  "}
                {keyword("return")}
                {" redirect("}
                {string("'/'")}
                {");"}
            </>
        ),
    },
    { id: "end", code: "}" },
    {
        id: "result",
        code: (
            <>
                <span className="text-code-key">✗ 404 not found</span>
                {cursor}
            </>
        ),
    },
];

/**
 * Root 404: shown for unmatched URLs and for notFound(). Laid out like the hero (grid background, big headline,
 * code card), with a slim bar instead of the navbar, whose section links only work on the home page.
 * Server-only, as Next.js sends this file with every route.
 */
export default function NotFound() {
    return (
        <>
            <header className="sticky top-0 z-50 flex h-14 border-b border-text bg-nav-bg font-mono text-label uppercase backdrop-blur-md">
                <div className="ml-auto flex">
                    <ThemeToggle />
                    <Link href="/#contact" className="flex items-center gap-2 bg-text px-6 text-bg focus-visible:-outline-offset-4">
                        Contact <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </header>

            <main id="main" tabIndex={-1} className="@container relative isolate flex flex-col justify-center px-6 py-14 outline-none">
                <div aria-hidden="true" className="blueprint-grid enter absolute inset-0 -z-10 [--enter-duration:800ms]" />

                <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-12 @max-[61.75rem]:max-w-xl">
                    <div className="min-w-0 flex-[1_1_35rem]">
                        <div className="enter [--enter-duration:320ms]">
                            <SectionLabel>404 — Page not found</SectionLabel>
                        </div>

                        <h1 className="enter mt-6 text-hero [--enter-delay:80ms] [--enter-duration:560ms] [--enter-y:16px]">
                            <span className="block">Not on the</span>
                            <span className="block text-accent">blueprint.</span>
                        </h1>

                        <p className="enter mt-8 max-w-[33.75rem] text-muted text-xl [--enter-delay:200ms] [--enter-y:12px]">The link may be broken, or the page has moved. Everything I've built is on the home page.</p>

                        <div className="enter mt-8 flex flex-wrap gap-3 [--enter-delay:280ms] [--enter-y:12px]">
                            <Link href="/" className={`${BUTTON} border-accent bg-accent text-on-accent`}>
                                Back to home <span aria-hidden="true">→</span>
                            </Link>
                            <Link href="/#work" className={`${BUTTON} border-text`}>
                                View projects
                            </Link>
                        </div>
                    </div>

                    <div className="enter min-w-0 max-w-xl flex-[1_1_23.75rem] [--enter-delay:240ms] [--enter-duration:640ms] [--enter-scale:0.98] [--enter-y:20px]">
                        <CodeWindow file="route.ts" label="Code: look for the page you asked for; it isn't found, so go back to the home page">
                            {LINES.map(({ id, code }, i) => (
                                <span key={id} style={{ "--line": i } as CSSProperties} className="code-line block px-5.5">
                                    {code}
                                </span>
                            ))}
                        </CodeWindow>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
