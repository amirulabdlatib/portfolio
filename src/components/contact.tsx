import { contact } from "@/content/contact";
import { SectionLabel } from "./section-label";

const BUTTON = "inline-flex min-h-14 items-center gap-2.5 rounded-lg border px-7 font-semibold transition-opacity hover:opacity-85";

export function Contact() {
    // wa.me accepts digits only
    const whatsapp = contact.whatsapp.replace(/\D/g, "");

    return (
        // The accent focus ring is too dim on the ink background, so this block uses the highlight colour
        <section id="contact" aria-labelledby="contact-title" className="flex flex-col gap-8 bg-ink-bg px-6 py-26 text-ink-fg [&_:focus-visible]:outline-ink-hi">
            <SectionLabel ink>04 — Contact</SectionLabel>

            <h2 id="contact-title" className="text-contact">
                Let's build something <span className="block text-ink-hi">that works.</span>
            </h2>

            {/* shortcut: a button without its value only points back here; fill contact.ts before publishing */}
            <div className="flex flex-wrap gap-3">
                <a href={contact.email ? `mailto:${contact.email}` : "#contact"} className={`${BUTTON} border-ink-btn-bg bg-ink-btn-bg text-ink-btn-fg`}>
                    Send me a message <span aria-hidden="true">→</span>
                </a>
                <a href={whatsapp ? `https://wa.me/${whatsapp}` : "#contact"} target={whatsapp ? "_blank" : undefined} rel="noopener noreferrer" className={`${BUTTON} border-ink-line`}>
                    Chat on WhatsApp {whatsapp && <span className="sr-only">(opens in a new tab)</span>}
                </a>
            </div>

            <p className="font-mono text-[0.8125rem] text-ink-muted">Usually replies within 24 hours · Kuala Lumpur, GMT+8</p>
        </section>
    );
}
