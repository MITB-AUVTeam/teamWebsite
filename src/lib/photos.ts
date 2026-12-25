const files = import.meta.glob<string>("../assets/site/*.webp", { eager: true, import: "default" });

/** Site photographs, keyed by name, with every width that exists: src/assets/site/<name>-<width>.webp */
const photos: Record<string, { width: number; url: string }[]> = {};
for (const [path, url] of Object.entries(files)) {
  const match = path.match(/\/([\w-]+)-(\d+)\.webp$/);
  if (match) (photos[match[1]] ??= []).push({ width: Number(match[2]), url });
}

export function photo(name: string) {
  const sizes = [...(photos[name] ?? [])].sort((a, b) => a.width - b.width);
  if (!sizes.length) throw new Error(`No site photo called "${name}"`);
  return {
    src: sizes[sizes.length - 1].url,
    srcSet: sizes.length > 1 ? sizes.map((s) => `${s.url} ${s.width}w`).join(", ") : undefined,
  };
}
