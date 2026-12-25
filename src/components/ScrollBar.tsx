import { useEffect, useRef, type PointerEvent } from "react";
import { useLenis } from "lenis/react";

/**
 * The page's scrollbar: one black rectangle at the edge of the window. Drag it, or click
 * the edge above or below it. Mouse users only: touch screens keep their own, and the
 * browser's returns if this never loads (see .own-scrollbar in index.css). Hidden from
 * screen readers, since scrolling by keyboard is the browser's own.
 */
export function ScrollBar() {
  const rail = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const size = useRef({ travel: 0, max: 0 }); // pixels the thumb, and the page, can move
  const grab = useRef<number | null>(null); // where on the thumb it was picked up
  const lenis = useLenis();

  useEffect(() => {
    const root = document.documentElement;
    const place = () => {
      const { travel, max } = size.current;
      thumb.current!.style.transform = `translateY(${max ? Math.min(1, Math.max(0, window.scrollY / max)) * travel : 0}px)`;
    };
    const measure = () => {
      const max = root.scrollHeight - window.innerHeight;
      rail.current!.style.visibility = max > 1 ? "" : "hidden";
      size.current = { travel: rail.current!.clientHeight - thumb.current!.offsetHeight, max };
      place();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(rail.current!);
    window.addEventListener("scroll", place, { passive: true });
    root.classList.add("own-scrollbar");
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", place);
      root.classList.remove("own-scrollbar");
    };
  }, []);

  const scrollTo = (thumbTop: number, immediate: boolean) => {
    const { travel, max } = size.current;
    if (travel > 0) lenis?.scrollTo((thumbTop / travel) * max, { immediate });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault(); // no text selection while dragging
    const box = thumb.current!.getBoundingClientRect();
    if (e.clientY >= box.top && e.clientY <= box.bottom) {
      grab.current = e.clientY - box.top;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "";
    } else {
      scrollTo(e.clientY - rail.current!.getBoundingClientRect().top - box.height / 2, false);
    }
  };
  const onPointerMove = (e: PointerEvent) => {
    if (grab.current !== null) scrollTo(e.clientY - rail.current!.getBoundingClientRect().top - grab.current, true);
  };
  const release = (e: PointerEvent<HTMLDivElement>) => {
    grab.current = null;
    delete e.currentTarget.dataset.dragging;
  };

  return (
    <div
      ref={rail}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      className="scroll-rail"
    >
      <div ref={thumb} className="scroll-thumb" />
    </div>
  );
}
