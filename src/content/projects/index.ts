import { cloud } from "./cloud";
import { professional } from "./professional";
import { side } from "./side";

// Newest first, undated last. `featuredIn` then moves a project to the top of a tab (see work.tsx).
export const projects = [...professional, ...side, ...cloud].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
