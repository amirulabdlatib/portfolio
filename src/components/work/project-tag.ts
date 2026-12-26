import type { Project } from "@/types/content";

const LABELS = { pro: "Professional", side: "Side", cloud: "Cloud" };

export function projectTag(project: Project) {
    const parts = [project.industry, !project.nda && project.url && (project.status ?? "Live")].filter(Boolean);
    if (parts.length) return [LABELS[project.category], ...parts].join(" · ");
    return project.category === "side" ? "Side project" : LABELS[project.category];
}
