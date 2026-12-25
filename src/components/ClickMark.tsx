import { useEffect } from "react";
import arrow from "@/assets/cursor/web/arrow-down.png?no-inline";
import arrow2x from "@/assets/cursor/web/arrow-down-2x.png?no-inline";
import point from "@/assets/cursor/web/point-down.png?no-inline";
import point2x from "@/assets/cursor/web/point-down-2x.png?no-inline";
import closed from "@/assets/cursor/web/closed.png?no-inline";
import closed2x from "@/assets/cursor/web/closed-2x.png?no-inline";

/**
 * The mouse click: five ticks at the point pressed. The cursor's own dip is CSS (html:active).
 * Mouse only, and only where the arrow or the pointing hand is showing, so typing, selecting
 * text and dragging the scrollbar stay quiet.
 */
export function ClickMark() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)").matches) return;

    // Fetched ahead of the first press, which would otherwise flash the system's cursor.
    const pressed = (window.devicePixelRatio > 1 ? [arrow2x, point2x, closed2x] : [arrow, point, closed]).map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || still.matches || !(e.target instanceof Element)) return;
      if (!/(default|pointer)$/.test(getComputedStyle(e.target).cursor)) return;
      const mark = document.createElement("div");
      mark.className = e.target.closest(".on-dark, .button, .steps") ? "click-mark light" : "click-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.style.left = `${e.clientX}px`;
      mark.style.top = `${e.clientY}px`;
      for (let i = 0; i < 5; i++) mark.appendChild(document.createElement("i")).style.setProperty("--i", String(i));
      // An open dialog covers everything outside it, so there the mark goes inside.
      (e.target.closest("dialog") ?? document.body).append(mark);
      window.setTimeout(() => mark.remove(), 450);
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      pressed.length = 0;
    };
  }, []);
  return null;
}
