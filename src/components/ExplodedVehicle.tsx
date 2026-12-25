import { useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { photo } from "@/lib/photos";
import { turntable } from "@/lib/turntable";
import type { VehiclePart } from "@/data/vehicles";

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
          first: stage.querySelector<HTMLElement>(".parts-whole"),
          last: stage.querySelector<HTMLElement>(".parts-apart")!,
          soon: wide,
        });
        const names = gsap
          .timeline({ paused: true })
          .from("[data-line]", { scaleX: 0, duration: 0.5, stagger: 0.05 })
          .from("[data-part]", { opacity: 0, y: 12, duration: 0.4, stagger: 0.05 }, 0.1);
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
        <img src={photo("deuterium-whole").src} alt="" width={900} height={1320} loading="lazy" className="parts-whole" />
        <canvas aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
        <img
          {...photo("deuterium-apart")}
          sizes="(width >= 48rem) 38rem, 100vw"
          alt="Deuterium taken apart, rendered from its design model: ten clamps, clear lid, batteries and computers, perforated floor, aluminium hull, eight thrusters, two camera windows and feet"
          width={1386}
          height={2033}
          className="parts-apart"
        />
      </div>
      <ul>
        {parts.map((p) => (
          <li key={p.name} data-side={p.side} style={{ "--x": p.x, "--y": p.y } as CSSProperties}>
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
