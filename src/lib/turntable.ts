/**
 * Plays a rendered sequence of the vehicle on a canvas, driven by the scroll. At its ends the
 * canvas makes way for the figure's images, which are the sharper copies of the first and last pose.
 *
 * Frames are kept as downloaded and unpacked off the main thread shortly before they are due, so
 * nothing is decoded while the page scrolls and only a few unpacked frames are held at a time.
 */
interface Sequence {
  /** The frames' addresses, in order; in a separate file so they cost nothing until asked for. */
  frames: () => Promise<string[]>;
  /** The images that show the first and the last pose, where there are any. */
  first?: HTMLElement | null;
  last: HTMLElement;
  /** Fetch once the page is idle instead of at the first scroll: for a figure on the first screen. */
  soon?: boolean;
}

/** How many frames are kept ready on either side of the one on show. */
const AHEAD = 12;

export function turntable(figure: HTMLElement, { frames, first, last, soon }: Sequence) {
  const canvas = figure.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const ready = new Map<number, ImageBitmap>();
  const pending = new Set<number>();
  let files: Blob[] = [];
  let progress = 0;
  let live = false;
  let stopped = false;
  let drawn = -1;

  const show = (what: "canvas" | "first" | "last") => {
    canvas.style.opacity = what === "canvas" ? "1" : "0";
    if (first) first.style.opacity = what === "first" ? "1" : "0";
    last.style.opacity = what === "last" ? "1" : "0";
  };

  const draw = () => {
    const end = files.length - 1;
    // Until the frames are here, the images stand in for the two halves of the movement.
    if (end < 0 || !ctx) return show(first && progress < 0.5 ? "first" : "last");
    if (!live) {
      // The still shows the last pose; swapping it in full view would make the vehicle jump.
      const box = figure.getBoundingClientRect();
      if (!first && progress < 1 && box.top < window.innerHeight && box.bottom > 0) return;
      live = true;
    }
    const due = Math.round(progress * end);
    prepare(due);
    if (due === end) return show("last");
    if (due === 0 && first) return show("first");
    let i = -1;
    for (const k of ready.keys()) if (i < 0 || Math.abs(k - due) < Math.abs(i - due)) i = k;
    if (i < 0) return;
    if (i !== drawn) {
      drawn = i;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(ready.get(i)!, 0, 0);
    }
    show("canvas");
  };

  const prepare = (due: number) => {
    for (const [k, bitmap] of ready) {
      if (Math.abs(k - due) <= AHEAD + 4) continue;
      bitmap.close();
      ready.delete(k);
    }
    for (let step = 0; step <= AHEAD; step++) {
      for (const k of step ? [due + step, due - step] : [due]) {
        if (!files[k] || ready.has(k) || pending.has(k)) continue;
        pending.add(k);
        createImageBitmap(files[k]).then((bitmap) => {
          pending.delete(k);
          if (stopped) return bitmap.close();
          if (!ready.size && drawn < 0) [canvas.width, canvas.height] = [bitmap.width, bitmap.height];
          ready.set(k, bitmap);
          if (drawn !== Math.round(progress * (files.length - 1))) draw();
        }, () => pending.delete(k));
      }
    }
  };

  const load = async () => {
    const urls = await frames();
    const all = await Promise.all(
      urls.map(async (url) => {
        const answer = await fetch(url, { priority: "low" });
        if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
        return answer.blob();
      }),
    );
    if (stopped) return;
    files = all;
    draw();
  };
  // If a frame fails to arrive, the images alone tell the story.
  const start = () => void load().catch(() => {});
  let idle = 0;
  if (saveData) { /* the images are enough */ }
  else if (soon) idle = window.setTimeout(start, 600);
  else window.addEventListener("scroll", start, { once: true, passive: true });

  return {
    /** 0 is the first frame, 1 the last. */
    turn(to: number) {
      progress = to;
      draw();
    },
    stop() {
      stopped = true;
      window.clearTimeout(idle);
      window.removeEventListener("scroll", start);
      ready.forEach((bitmap) => bitmap.close());
      ready.clear();
      canvas.style.opacity = "0";
      if (first) first.style.opacity = "";
      last.style.opacity = "";
    },
  };
}
