import type { Project } from "@/types/content";

export function projectTag(project: Project) {
    if (project.category === "pro") return "Professional";
    return project.url ? "Side · Live" : "Side project";
}
