import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    display: "swap",
});

const interTight = Inter_Tight({
    variable: "--font-inter-tight",
    subsets: ["latin"],
    display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin"],
    display: "swap",
});

const title = "Amirul Abd Latib · Full-stack Developer";
const description = "Software solutions built around your business, so you don't have to worry about the tech.";

export const metadata: Metadata = {
    metadataBase: new URL("https://amirul.app"),
    title: { default: title, template: "%s · Amirul Abd Latib" },
    description,
    openGraph: {
        type: "website",
        url: "https://amirul.app",
        siteName: "amirul.app",
        title,
        description,
        images: [{ url: "/og/og-image-light-mode.png", width: 1200, height: 630, alt: "Think like an architect. Build like an engineer. Ship with AI." }],
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
};

export const viewport: Viewport = {
    colorScheme: "light dark",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
        { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        // next-themes sets the theme class on <html> before React hydrates
        <html lang="en" className={`${inter.variable} ${interTight.variable} ${jetBrainsMono.variable} antialiased`} suppressHydrationWarning>
            <body className="flex min-h-dvh flex-col">
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
