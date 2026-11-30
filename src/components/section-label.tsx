/** "02 — Work" followed by a rule that fills the line. `ink` is for the inverted block. */
export function SectionLabel({ children, ink = false }: { children: string; ink?: boolean }) {
    return (
        <p className={`flex items-center gap-4 font-mono text-label uppercase ${ink ? "text-ink-hi" : "text-accent"}`}>
            {children}
            <span aria-hidden="true" className={`flex-1 border-t ${ink ? "border-ink-line" : "border-border"}`} />
        </p>
    );
}
