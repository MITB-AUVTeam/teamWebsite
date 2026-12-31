import { useEffect, useRef, useState } from "react";
import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/motion";

function Sync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

// Touches that stay with the browser: dialogs and the menu, form fields, rows that scroll sideways and parts that turn.
const OWN_SCROLL = "dialog, [role='dialog'], input, textarea, select, pre, .no-scrollbar, .turns";
// How quickly a flick settles, as a share of the way per 60th of a second.
const SETTLE = 0.05;

/**
 * Decides, once per touch, who scrolls: Lenis, or the browser. A gesture never changes hands
 * halfway, which would move the page twice. Pinching and pulling down to refresh are the browser's.
 */
function touchRules(lenis: () => Lenis | undefined) {
  let native = false;
  let trail: { at: number; y: number }[] = [];
  return ({ event, deltaY }: VirtualScrollData) => {
    if (!("touches" in event)) return true;
    if (event.type === "touchstart") {
      native = !!(event.target as Element).closest?.(OWN_SCROLL);
      trail = [];
    }
    if (event.touches.length > 1) native = true;
    if (event.type === "touchmove") {
      if (!event.cancelable || (window.scrollY <= 0 && deltaY < 0)) native = true;
      trail = [...trail.filter((p) => event.timeStamp - p.at < 100), { at: event.timeStamp, y: event.touches[0].clientY }];
    }
    const page = lenis();
    if (event.type === "touchend" && page && !native) {
      // Lenis takes a flick's speed per frame, so fast screens would barely glide. This is the
      // finger's own speed, and the distance at which the glide sets off at exactly that speed.
      const [first, last] = [trail[0], trail[trail.length - 1]];
      const time = last ? last.at - first.at : 0;
      const resting = !last || event.timeStamp - last.at > 80;
      page.velocity = time && !resting ? (Math.abs(last.y - first.y) / time) * (1000 / (60 * SETTLE)) : 0;
    }
    return !native;
  };
}

/**
 * Lenis smooths the wheel, touch and keys alike; GSAP's ticker drives it, so scroll and animation share
 * a frame on every device. autoToggle pauses it while a dialog holds the page still. Lenis turns
 * its own smoothing off for visitors who ask for reduced motion.
 */
export function SmoothScroll() {
  const ref = useRef<LenisRef>(null);
  const [options] = useState(() => ({
    autoRaf: false,
    autoToggle: true,
    lerp: 0.07, // soft enough that separate clicks of a mouse wheel join into one movement
    smoothKeyboard: true,
    syncTouch: true,
    syncTouchLerp: SETTLE,
    touchInertiaExponent: 1,
    virtualScroll: touchRules(() => ref.current?.lenis),
  }));
  useEffect(() => {
    const tick = (time: number) => ref.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, []);
  return (
    <ReactLenis root ref={ref} options={options}>
      <Sync />
    </ReactLenis>
  );
}
