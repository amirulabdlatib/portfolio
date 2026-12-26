import drevaImage from "@/assets/projects/dreva.png";
import expensoImage from "@/assets/projects/expenso.png";
import kenitPrintingImage from "@/assets/projects/kenit-printing.png";
import splitlahImage from "@/assets/projects/splitlah.png";
import tadabburImage from "@/assets/projects/tadabbur.png";
import type { Project } from "@/types/content";

export const side: Project[] = [
    {
        name: "Dreva",
        createdAt: "2026-12",
        featuredIn: ["side"],
        category: "side",
        nda: false,
        industry: "Mobility",
        domain: "dreva.my",
        url: "https://dreva.my",
        status: "Live demo",
        image: drevaImage,
        purpose: "Help people in Malaysia find a car, van or driver to hire.",
        description:
            "Bilingual mobility marketplace (English and Malay), live as a demo with sample listings. Renters browse by location and contact the host on WhatsApp, hosts manage their own listings, and admins review them before they go live.",
        stack: ["Laravel", "Next.js", "TypeScript", "Tailwind CSS", "Google Analytics", "Cloudflare R2"],
    },
    {
        name: "Printing Management System",
        createdAt: "2026-11",
        category: "side",
        nda: false,
        industry: "Printing",
        domain: "kenitprinting.com",
        url: "https://kenitprinting.com",
        status: "Testing phase",
        image: kenitPrintingImage,
        purpose: "Let a print shop take orders online and run every job from one place.",
        description: "Live ordering system for a printing shop, now in its testing phase. Customers upload PDFs, pay and track orders without an account, and the shop manages orders, payments, stock and prices from an admin panel.",
        stack: ["Laravel", "React", "Inertia", "TypeScript"],
    },
    {
        name: "Buy Now Pay Later (BNPL) Commitment Tracker",
        createdAt: "2026-12",
        category: "side",
        nda: true,
        industry: "Fintech",
        purpose: "Help shoppers think twice before taking on more Buy Now Pay Later debt.",
        description: "Android app that shows a reminder when you pick PayLater at checkout, then tracks each commitment in English or Malay. The client won gold with it in a competition.",
        stack: ["React Native", "Expo", "TypeScript"],
    },
    {
        name: "Splitlah",
        createdAt: "2026-05",
        category: "side",
        nda: false,
        domain: "splitlah",
        image: splitlahImage,
        purpose: "Settle shared bills without chasing friends for payment.",
        description: "Split bills with friends and track who has paid.",
        stack: ["Laravel", "Next.js", "TypeScript", "SQL"],
    },
    {
        name: "Expenso",
        createdAt: "2025-10",
        category: "side",
        nda: false,
        domain: "expenso",
        image: expensoImage,
        purpose: "Help people see where their money goes each month.",
        description: "Personal finance tracker for everyday spending.",
        stack: ["Laravel", "Nuxt.js", "Vue.js", "SQL"],
    },
    {
        name: "Tadabbur App",
        createdAt: "2026-04",
        category: "side",
        nda: false,
        domain: "tadabbur",
        image: tadabburImage,
        purpose: "Make it easier to read and reflect on the Quran every day.",
        description: "Quran reflection app built on the Quran Foundation API.",
        stack: ["Next.js", "React", "JavaScript"],
    },
];
