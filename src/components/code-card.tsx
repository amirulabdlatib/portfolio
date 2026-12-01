import type { CSSProperties, ReactNode } from "react";

export const comment = (text: string) => <span className="text-code-comment">{text}</span>;
export const keyword = (text: string) => <span className="text-code-key">{text}</span>;
export const string = (text: string) => <span className="text-code-string">{text}</span>;

/** Blinking block cursor; hidden until the typing ends (`.code-cursor` in globals.css). */
export const cursor = <span aria-hidden="true" className="code-cursor ml-1 inline-block h-[1.1em] w-[0.55em] bg-code-key align-[-0.2em]" />;

/** `phrase` is the rotating headline phrase that highlights the line. */
const LINES: { id: string; code: ReactNode; phrase?: number }[] = [
    { id: "intro", code: comment("// how I approach every project") },
    {
        id: "need",
        code: (
            <>
                {keyword("const")}
                {" need  = "}
                {keyword("await")}
                {" listen(business);"}
            </>
        ),
    },
    {
        id: "plan",
        phrase: 0,
        code: (
            <>
                {keyword("const")}
                {" plan  = architect(need);"}
            </>
        ),
    },
    {
        id: "app",
        phrase: 1,
        code: (
            <>
                {keyword("const")}
                {" app   = build(plan, {"}
            </>
        ),
    },
    {
        id: "stack",
        phrase: 1,
        code: (
            <>
                {"  stack: "}
                {string("'right tool'")},
            </>
        ),
    },
    { id: "end", phrase: 1, code: "});" },
    {
        id: "ship",
        phrase: 2,
        code: (
            <>
                {keyword("await")}
                {" ship(app, { with: "}
                {string("'AI'")}
                {" });"}
            </>
        ),
    },
    {
        id: "deployed",
        code: (
            <>
                <span className="code-typed inline-block text-code-string">✓ deployed</span>
                {cursor}
            </>
        ),
    },
];

/** The dark editor window: title bar with `file`, then the code. `label` sums up the code for screen readers. */
export function CodeWindow({ file, label, children }: { file: string; label: string; children: ReactNode }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-code-border bg-code-bg text-code-fg shadow-[0_24px_48px_rgb(0_0_0/0.12)]">
            <div className="flex items-center gap-1.5 border-b border-code-line px-4 py-3">
                <span className="size-2.5 rounded-full bg-code-dot" />
                <span className="size-2.5 rounded-full bg-code-dot" />
                <span className="size-2.5 rounded-full bg-code-dot" />
                <span className="ml-2.5 font-mono text-code-muted text-xs">{file}</span>
            </div>
            <pre role="img" aria-label={label} className="whitespace-pre-wrap py-5.5 font-mono text-[clamp(0.75rem,1.05vw,0.875rem)] leading-[1.9]">
                {children}
            </pre>
        </div>
    );
}

/** Always dark, in both themes. `active` is the index of the headline phrase. */
export function CodeCard({ active }: { active: number }) {
    return (
        <CodeWindow file="solution.ts" label="Code: listen to the business, architect a plan, build it with the right tool, ship it with AI">
            {LINES.map(({ id, code, phrase }, i) => (
                <span key={id} style={{ "--line": i } as CSSProperties} className={`code-line block px-5.5 transition-colors duration-300 ${phrase === active ? "bg-code-key/12" : ""}`}>
                    {code}
                </span>
            ))}
        </CodeWindow>
    );
}
