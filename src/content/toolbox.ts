import type { ToolGroup } from "@/types/content";

export const mainStack = ["Laravel", "Next.js", "React Native", "AWS", "Linux"];

// "Also work with": never repeat a tool that is in the main stack
export const toolGroups: ToolGroup[] = [
    { title: "Programming Languages", tools: ["PHP", "JavaScript", "SQL", "Go"] },
    { title: "App Development", tools: ["Livewire", "Filament", "Django", "FastAPI"] },
    { title: "Fast, SEO-friendly frontends", tools: ["React", "Nuxt.js", "Vue.js", "Tailwind", "Bootstrap"] },
    { title: "AI & data", tools: ["Python", "RAG", "AWS Glue"] },
    { title: "Data & infrastructure", tools: ["MySQL", "SQL Server", "PostgreSQL", "Nginx", "DigitalOcean"] },
];
