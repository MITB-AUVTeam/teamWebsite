/**
 * Plays a rendered sequence of the vehicle on a canvas, driven by the scroll. At its ends the
 * canvas makes way for two images, the sharper copies of the first and last pose.
 *
 * Frames are fetched as soon as the page has loaded, a few spread over the whole movement first and
 * the rest in between, so it can move from the first scroll and only gets smoother. They are kept
 * as downloaded and unpacked off the main thread shortly before they are due, so nothing is decoded
 * while the page scrolls and only a few unpacked frames are held at a time.
 */
interface Sequence {
  /** The frames' addresses, in order; in a separate file so they cost nothing until asked for. */
  frames: () => Promise<string[]>;
  /** The images that show the first and the last pose. */
  first: HTMLElement;
  last: HTMLElement;
}

/** How many frames are kept ready on either side of the one on show. */
const AHEAD = 12;

/** 0, 16, 32 … then 8, 24 … then 4, 12 … until every frame has had its turn. */
function coarseToFine(count: number) {
  const order = new Set<number>();
  for (let step = 16; step >= 1; step /= 2) for (let i = 0; i < count; i += step) order.add(i);
  return [...order];
}

export function turntable(figure: HTMLElement, { frames, first, last }: Sequence) {
  const canvas = figure.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const files = new Map<number, Blob>();
  const ready = new Map<number, ImageBitmap>();
  const pending = new Set<number>();
  const stop = new AbortController();
  let count = 0;
  let progress = 0;
  let drawn = -1;

  const show = (what: HTMLElement) => {
    for (const el of [canvas, first, last]) el.style.opacity = el === what ? "1" : "0";
  };
  const nearest = (keys: Iterable<number>, due: number) => {
    let best = -1;
    for (const k of keys) if (best < 0 || Math.abs(k - due) < Math.abs(best - due)) best = k;
    return best;
  };

  const draw = () => {
    if (progress <= 0) return show(first);
    if (progress >= 1) return show(last);
    const due = Math.round(progress * (count - 1));
    if (files.size) prepare(due);
    const i = nearest(ready.keys(), due);
    // Until a frame is here, the images stand in for the two halves of the movement.
    if (i < 0 || !ctx) return show(progress < 0.5 ? first : last);
    if (i !== drawn) {
      drawn = i;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(ready.get(i)!, 0, 0);
    }
    show(canvas);
  };

  const prepare = (due: number) => {
    const closest = nearest(files.keys(), due);
    for (const [k, bitmap] of ready) {
      if (Math.abs(k - due) <= AHEAD + 4 || k === closest || k === drawn) continue;
      bitmap.close();
      ready.delete(k);
    }
    const wanted = [closest];
    for (let step = 0; step <= AHEAD; step++) wanted.push(due + step, due - step);
    for (const k of wanted) {
      const file = files.get(k);
      if (!file || ready.has(k) || pending.has(k)) continue;
      pending.add(k);
      createImageBitmap(file).then(
        (bitmap) => {
          pending.delete(k);
          if (stop.signal.aborted) return bitmap.close();
          if (canvas.width !== bitmap.width) [canvas.width, canvas.height, drawn] = [bitmap.width, bitmap.height, -1];
          ready.set(k, bitmap);
          draw();
        },
        () => {
          pending.delete(k);
          files.delete(k);
        },
      );
    }
  };

  const load = async () => {
    const urls = await frames();
    count = urls.length;
    const queue = coarseToFine(count);
    // Eight at a time, so the order holds. A frame that fails is skipped: its neighbour is shown.
    const worker = async () => {
      for (let k = queue.shift(); k !== undefined && !stop.signal.aborted; k = queue.shift()) {
        try {
          const answer = await fetch(urls[k], { signal: stop.signal });
          if (!answer.ok) continue;
          files.set(k, await answer.blob());
          if (Math.abs(k - progress * (count - 1)) <= AHEAD || files.size === 1) prepare(Math.round(progress * (count - 1)));
        } catch {
          // Offline, or the page was left.
        }
      }
    };
    await Promise.all(Array.from({ length: 8 }, worker));
  };
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    load().catch(() => {});
  };
  if (!saveData) {
    if (document.readyState === "complete") start();
    else {
      window.addEventListener("load", start, { once: true, signal: stop.signal });
      // A visitor who scrolls before the page has finished loading should not wait for it.
      window.addEventListener("scroll", start, { once: true, passive: true, signal: stop.signal });
    }
  }

  return {
    /** 0 is the first pose, 1 the last. */
    turn(to: number) {
      progress = to;
      draw();
    },
    stop() {
      stop.abort();
      ready.forEach((bitmap) => bitmap.close());
      ready.clear();
      for (const el of [canvas, first, last]) el.style.opacity = "";
    },
  };
}
