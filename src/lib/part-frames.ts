const files = import.meta.glob<string>("../assets/deuterium-parts/*.webp", { eager: true, import: "default" });

/** Deuterium coming apart, in order, rendered from the team's CAD model. */
export const frames = Object.keys(files).sort().map((path) => files[path]);
