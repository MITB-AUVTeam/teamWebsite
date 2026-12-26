import { useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { photo } from "@/lib/photos";
import { turntable } from "@/lib/turntable";
import { Leader } from "@/components/Leader";
import type { VehiclePart } from "@/data/vehicles";

/** The height of a pair of labels, in percent of the picture. */
const rowOf = (i: number) => 8 + 16 * Math.floor(i / 2);

/** Deuterium taken apart, rendered from the team's CAD model, with a line to each part that is explained. */
export function ExplodedVehicle({ parts }: { parts: VehiclePart[] }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // The vehicle arrives whole and the scroll takes it apart: it starts to open at once, is held in
      // place while the rest lifts off, and then its parts are named. Scrolling back closes it again.
      // With reduced motion, or a window too low to hold it, the page shows it already apart. The
      // query is the one in index.css.
      mm.add({ opens: "(prefers-reduced-motion: no-preference) and (min-height: 30rem)", wide: "(min-width: 64rem)" }, (context) => {
        if (!context.conditions?.opens) return;
        const wide = context.conditions.wide;
        const stage = root.current!;
        const figure = stage.querySelector<HTMLElement>("[data-sequence]")!;
        const table = turntable(figure, {
          frames: () => import("@/lib/part-frames").then((m) => (wide ? m.frames : m.frames.filter((_, i) => i % 2 === 0))),
          first: stage.querySelector<HTMLElement>(".parts-whole")!,
          last: stage.querySelector<HTMLElement>(".parts-apart")!,
        });
        const names = gsap
          .timeline({ paused: true })
          .from("[data-leader]", { scaleX: 0, duration: 0.3, stagger: 0.03 })
          .from("[data-line]", { scaleX: 0, duration: 0.5, stagger: 0.03 }, 0.15)
          .from("[data-part]", { opacity: 0, y: 12, duration: 0.4, stagger: 0.03 }, 0.25);
        // Held once the whole figure stands between the navigation and the foot of the window.
        const hold = ScrollTrigger.create({ trigger: figure, start: "center center+=32", end: wide ? "+=900" : "+=700", pin: stage });
        const at = { k: 0 };
        table.turn(0);
        gsap.to(at, {
          k: 1,
          ease: "none",
          onUpdate: () => {
            table.turn(at.k);
            if (at.k > 0.9) names.play();
            else names.reverse();
          },
          scrollTrigger: { start: 0, end: () => hold.start + (wide ? 650 : 550), scrub: true },
        });
        return table.stop;
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-still className="parts wrap">
      <div data-sequence className="parts-figure">
        <img src={photo("deuterium-whole").src} alt="" width={900} height={1320} className="parts-whole" />
        <canvas aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
        <img
          {...photo("deuterium-apart")}
          sizes="(width >= 48rem) 38rem, 100vw"
          alt="Deuterium taken apart, rendered from its design model: ten clamps, clear lid, batteries and computers, perforated floor, aluminium hull, eight thrusters, two camera windows and feet"
          width={1386}
          height={2033}
          className="parts-apart"
        />
        {parts.map((p, i) => (
          <Leader key={p.name} {...p} row={rowOf(i)} ratio={2033 / 1386} />
        ))}
      </div>
      <ul>
        {parts.map((p, i) => (
          <li key={p.name} data-side={i % 2 ? "right" : "left"} style={{ "--x": p.knee ?? p.x, "--y": rowOf(i) } as CSSProperties}>
            <i data-line aria-hidden="true" />
            <div data-part>
              <h2 className="text-[1.1875rem] leading-snug tracking-[-0.01em] xl:pb-2">{p.name}</h2>
              <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted xl:mt-0 xl:pt-3">{p.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
