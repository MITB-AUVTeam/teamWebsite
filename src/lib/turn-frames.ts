const files = import.meta.glob<string>("../assets/deuterium-turn/*.webp", { eager: true, import: "default" });

/** One turn of Deuterium in order, rendered from the team's CAD model. The last frame is the pose of the still. */
export const frames = Object.keys(files).sort().map((path) => files[path]);
