import { socials } from "@/content/contact";

const LINK = "flex min-h-11 min-w-11 items-center gap-1 hover:underline";

export function Footer() {
    return (
        // Continues the ink block under Contact, with the same brighter focus ring
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-ink-line border-t bg-ink-bg px-6 pt-5 pb-8 font-mono text-ink-muted text-label uppercase tracking-[0.06em] [&_:focus-visible]:outline-ink-hi">
            <p className="py-3">© {new Date().getFullYear()} Amirul Abd Latib · Kuala Lumpur</p>

            <nav aria-label="Footer">
                <ul className="flex flex-wrap gap-x-6 text-ink-fg">
                    {socials
                        .filter(({ url }) => url)
                        .map(({ label, url }) => (
                            <li key={label}>
                                <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>
                                    {label} <span aria-hidden="true">↗</span>
                                    <span className="sr-only">(opens in a new tab)</span>
                                </a>
                            </li>
                        ))}
                    <li>
                        <a href="#main" className={`${LINK} text-ink-hi`}>
                            Back to top <span aria-hidden="true">↑</span>
                        </a>
                    </li>
                </ul>
            </nav>
        </footer>
    );
}
