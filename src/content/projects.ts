import type { Project } from "@/types/content";

// Shown in this order; the first one in the current filter is featured.
// Side projects: add a `url` to show the "Visit live site" link, and an `image` for the screenshot
// (put it in src/assets/projects/, ideally 16:10 and about 1600px wide, and import it here).
export const projects: Project[] = [
    {
        name: "AgroTech Management",
        category: "pro",
        industry: "Agritech",
        purpose: "Run estate operations, attendance and payroll for a plantation group in one system.",
        description: "Plantation estate and payroll system. Rewrote stored procedures in T-SQL (130,000ms → 112ms) and fixed N+1 queries for ~10x faster reports.",
        stack: ["Laravel", "SQL Server", "jQuery", "Linux"],
    },
    {
        name: "Talent Management System",
        category: "pro",
        industry: "Edtech",
        purpose: "Give secondary schools one place to follow each student's activities, results and strengths.",
        description: "Edtech startup platform for secondary schools. Built the co-curriculum and exam result modules, an AI chatbot integration and an MBTI personality test for students.",
        stack: ["Laravel", "MySQL", "jQuery", "Linux"],
    },
    {
        name: "Splitlah",
        category: "side",
        domain: "splitlah",
        purpose: "Settle shared bills without chasing friends for payment.",
        description: "Split bills with friends and track who has paid.",
        stack: ["Laravel", "Next.js", "TypeScript", "SQL"],
    },
    {
        name: "Job Platform",
        category: "pro",
        industry: "HR tech",
        purpose: "Connect employers and job seekers, with payments built in.",
        description: "Job board with payment and currency API integration. 85% SEMrush SEO score.",
        stack: ["Laravel", "Livewire", "Filament", "MySQL"],
    },
    {
        name: "Law Firm System",
        category: "pro",
        industry: "Legal tech",
        purpose: "Cut the manual work of pulling key details out of legal documents.",
        description: "Task management modules plus a proof of concept that extracts data from legal documents with RAG.",
        stack: ["Laravel", "MySQL", "RAG", "LLM"],
    },
    {
        name: "Expenso",
        category: "side",
        domain: "expenso",
        purpose: "Help people see where their money goes each month.",
        description: "Personal finance tracker for everyday spending.",
        stack: ["Laravel", "Nuxt.js", "Vue.js", "SQL"],
    },
    {
        name: "SukarelawanMY",
        category: "side",
        domain: "sukarelawan.my",
        purpose: "Make it easy for Malaysians to find and join volunteering events.",
        description: "Event volunteering platform connecting Malaysians with causes near them.",
        stack: ["Laravel", "Next.js", "TypeScript", "SQL"],
    },
    {
        name: "Tadabbur App",
        category: "side",
        domain: "tadabbur",
        purpose: "Make it easier to read and reflect on the Quran every day.",
        description: "Quran reflection app built on the Quran Foundation API.",
        stack: ["Next.js", "React", "JavaScript"],
    },
];
