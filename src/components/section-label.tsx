/** "02 — Work" followed by a rule that fills the line */
export function SectionLabel({ children }: { children: string }) {
    return (
        <p className="flex items-center gap-4 font-mono text-accent text-label uppercase">
            {children}
            <span aria-hidden="true" className="flex-1 border-border border-t" />
        </p>
    );
}
