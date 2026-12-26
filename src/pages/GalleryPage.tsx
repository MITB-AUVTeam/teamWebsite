import { useEffect, useMemo, useState } from "react";
import { PageIntro } from "@/components/PageIntro";
import { Clip } from "@/components/Clip";
import { FilterBar } from "@/components/FilterBar";
import { Lightbox } from "@/components/Lightbox";
import { archiveImages, filterCounts, filters, isVideo, thumbOf, type GalleryItem } from "@/data/gallery";
import { deuterium, hydrogen } from "@/data/vehicles";

const PAGE = 24;
const posters: Record<string, string> = Object.fromEntries([deuterium.clip, hydrogen.clip].map((c) => [c.src, c.poster]));

function useColumnCount() {
  const get = () => (window.innerWidth >= 1200 ? 4 : window.innerWidth >= 768 ? 3 : 2);
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return count;
}

export default function GalleryPage() {
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const count = useColumnCount();

  const matching = useMemo(() => (filter === "all" ? archiveImages : archiveImages.filter((i) => i.category === filter)), [filter]);
  const visible = useMemo(() => matching.slice(0, limit), [matching, limit]);
  // The viewer browses the stills in the current filter; clips play where they are.
  const stills = useMemo(() => matching.filter((i) => !isVideo(i.src)), [matching]);

  // Each photo goes to the shortest column so far, so the wall ends evenly.
  const columns = useMemo(() => {
    const cols: GalleryItem[][] = Array.from({ length: count }, () => []);
    const heights = new Array<number>(count).fill(0);
    visible.forEach((item) => {
      const c = heights.indexOf(Math.min(...heights));
      cols[c].push(item);
      heights[c] += item.ratio + 0.05;
    });
    return cols;
  }, [visible, count]);

  return (
    <>
      <PageIntro title="Life in and around the water.">
        <p>From late nights in the workshop to pool tests and RoboSub 2026 in California.</p>
      </PageIntro>

      <section id="archive" aria-label="Photographs" className="wrap pb-[var(--section)]">
        <FilterBar
          label="Filter photographs"
          options={filters.map((f) => ({ ...f, count: filterCounts[f.value] }))}
          value={filter}
          onChange={(v) => {
            setFilter(v);
            setLimit(PAGE);
          }}
        />
        <div className="mt-8 flex items-start gap-2 md:gap-4">
          {columns.map((col, c) => (
            <div key={c} className="flex min-w-0 flex-1 flex-col gap-2 md:gap-4">
              {col.map((item) =>
                isVideo(item.src) ? (
                  <Clip key={item.src} title={item.alt} src={item.src} poster={posters[item.src] ?? thumbOf(item.src)} />
                ) : (
                  <button key={item.src} type="button" onClick={() => setOpen(stills.indexOf(item))} aria-label={`Open photograph: ${item.alt}`} className="block w-full bg-plate">
                    <img src={thumbOf(item.src)} alt={item.alt} loading="lazy" decoding="async" style={{ aspectRatio: `1 / ${item.ratio}` }} className="w-full object-cover" />
                  </button>
                ),
              )}
            </div>
          ))}
        </div>
        {matching.length > limit && (
          <div className="mt-14 text-center">
            <button type="button" onClick={() => setLimit(matching.length)} className="button button-quiet">
              Show all {matching.length}
            </button>
          </div>
        )}
      </section>

      <Lightbox images={stills} index={open} onChange={setOpen} />
    </>
  );
}
