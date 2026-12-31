import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { partFile, type Part } from "@/data/subsystems";

type Draw = Awaited<ReturnType<(typeof import("@/lib/part-viewer"))["openPart"]>>;

const STEP = 15; // degrees for each press of an arrow key
const SWEEP = 65; // degrees it turns by itself on the way from the edge of the window to the middle

/**
 * A part that can be turned: by mouse in any direction, by finger from side to side (up and down
 * still scrolls the page), or with the arrow keys. The still render is there first and stays wherever
 * the live model cannot be shown. The model also turns with the scroll, and stands as in the still
 * render when it is in the middle of the window.
 */
export function PartView({ part, className }: { part: Part; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<Draw | null>(null);
  const at = useRef({ turn: 0, tilt: 0 });
  const scroll = useRef({ turn: 0, share: 0 }); // the share grows when the model arrives, so it never jumps
  const drag = useRef<{ x: number; y: number; time: number; speed: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [turned, setTurned] = useState(false);

  const paint = () => {
    const { turn, tilt } = at.current;
    draw.current?.(canvas.current!, turn + scroll.current.turn * scroll.current.share, tilt);
    const degrees = ((Math.round(turn) % 360) + 360) % 360;
    root.current?.setAttribute("aria-valuenow", String(degrees));
    root.current?.setAttribute("aria-valuetext", `${degrees} degrees`);
  };
  const glide = (to: { turn: number; tilt?: number }, duration = 0.5) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(at.current, { ...to, duration: still ? 0 : duration, ease: "power3.out", overwrite: true, onUpdate: paint });
  };

  useEffect(() => {
    const el = root.current!;
    const stop = new AbortController();
    let asked = false;
    const load = async () => {
      if (asked) return;
      asked = true;
      try {
        const { openPart } = await import("@/lib/part-viewer");
        const opened = await openPart(partFile(`${part.slug}.glb`), part.view);
        if (stop.signal.aborted) return;
        draw.current = opened;
        const { top, bottom } = el.getBoundingClientRect();
        if (bottom < 0 || top > window.innerHeight) scroll.current.share = 1;
        else gsap.to(scroll.current, { share: 1, duration: 1, ease: "power2.inOut", onUpdate: paint });
        paint();
        setReady(true);
      } catch {
        // No WebGL, or the file did not arrive: the still render stays.
      }
    };
    // Shortly before it is seen; on a connection set to save data, only once it is touched.
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: "400px 0px" });
    if (!saving) near.observe(el);
    for (const type of ["pointerenter", "pointerdown"]) el.addEventListener(type, load, { signal: stop.signal });
    const size = new ResizeObserver(() => draw.current && paint());
    size.observe(el);
    const motion = [at.current, scroll.current];
    return () => {
      stop.abort();
      near.disconnect();
      size.disconnect();
      gsap.killTweensOf(motion);
    };
  }, [part]);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const follow = (self: ScrollTrigger) => {
        scroll.current.turn = (self.progress * 2 - 1) * SWEEP;
        if (draw.current) paint();
      };
      ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: follow, onRefresh: follow });
      return () => {
        scroll.current.turn = 0;
      };
    });
  });

  const onDown = (e: PointerEvent) => {
    if (!ready || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gsap.killTweensOf(at.current);
    drag.current = { x: e.clientX, y: e.clientY, time: e.timeStamp, speed: 0 };
    e.currentTarget.setAttribute("data-dragging", "");
  };
  const onMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    // Right across the picture is half a turn and a bit, whatever its size.
    const scale = 220 / e.currentTarget.clientWidth;
    const dx = (e.clientX - d.x) * scale;
    const dt = Math.max(e.timeStamp - d.time, 1);
    at.current.turn += dx;
    if (e.pointerType === "mouse") {
      const { el } = part.view;
      at.current.tilt = gsap.utils.clamp(-10 - el, 80 - el, at.current.tilt + (e.clientY - d.y) * scale);
    }
    drag.current = { x: e.clientX, y: e.clientY, time: e.timeStamp, speed: d.speed * 0.6 + (dx / dt) * 0.4 };
    if (dx) setTurned(true);
    paint();
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    e.currentTarget.removeAttribute("data-dragging");
    // It runs on a little when let go mid-movement.
    if (e.type === "pointerup" && e.timeStamp - d.time < 60) glide({ turn: at.current.turn + gsap.utils.clamp(-120, 120, d.speed * 220) }, 0.9);
  };
  const onKey = (e: KeyboardEvent) => {
    const by = { ArrowRight: STEP, ArrowUp: STEP, ArrowLeft: -STEP, ArrowDown: -STEP }[e.key];
    if (!by && e.key !== "Home") return;
    e.preventDefault();
    e.stopPropagation(); // the page would scroll as well
    setTurned(true);
    const next = Math.round(at.current.turn / STEP) * STEP;
    if (by) glide({ turn: next + by });
    else glide({ turn: 0, tilt: 0 });
  };

  return (
    <div
      ref={root}
      data-open
      className={cn("relative aspect-[4/3] select-none overflow-hidden bg-plate", ready && "turns", className)}
      {...(ready && { role: "slider", tabIndex: 0, "aria-label": `Turn the ${part.name.toLowerCase()}`, "aria-valuemin": 0, "aria-valuemax": 359, "aria-valuenow": 0 })}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
    >
      <img
        src={partFile(`${part.slug}.webp`)}
        alt={`${part.name}, rendered from the design model`}
        width={1200}
        height={900}
        loading="lazy"
        draggable={false}
        className={cn("pointer-events-none h-full w-full", ready && "invisible")}
      />
      <canvas ref={canvas} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", !ready && "invisible")} />
      {ready && (
        <span aria-hidden="true" className={cn("data pointer-events-none absolute bottom-4 left-4 text-muted transition-opacity duration-300", turned && "opacity-0")}>
          Drag to turn
        </span>
      )}
    </div>
  );
}
