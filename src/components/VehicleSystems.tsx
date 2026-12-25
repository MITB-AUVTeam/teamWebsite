import { useState } from "react";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/Photo";
import type { Vehicle } from "@/data/vehicles";

/** The vehicle with its systems marked. Choosing a row, or a marker, names that part and explains it. */
export function VehicleSystems({ vehicle, priority }: { vehicle: Vehicle; priority?: boolean }) {
  const [active, setActive] = useState(0);
  const points = vehicle.points ?? [];
  const id = (i: number) => `${vehicle.name}-system-${i}`.toLowerCase();

  return (
    <div className="grid-12 items-start gap-y-8">
      <div data-still className="relative col-span-full lg:col-span-7">
        <Photo name={vehicle.photo} alt={vehicle.photoAlt} ratio={vehicle.aspect} sizes="(width >= 64rem) 58vw, 100vw" priority={priority} />
        {points.map((p, i) => (
          <button
            key={p.system}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setActive(i)}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          >
            <span
              className={cn(
                "flex items-center justify-center rounded-full border border-white transition-[width,height,background-color] duration-300 ease-out",
                i === active ? "h-7 w-7 bg-accent" : "h-3.5 w-3.5 bg-ink/70 group-hover:h-5 group-hover:w-5",
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-200", i === active ? "opacity-100" : "opacity-0")} />
            </span>
          </button>
        ))}
      </div>

      <ul className="col-span-full border-b border-line lg:col-span-5">
        {points.map((p, i) => (
          <li key={p.system} className="border-t border-line">
            <h2>
              <button
                type="button"
                aria-expanded={i === active}
                aria-controls={id(i)}
                onClick={() => setActive(i)}
                className="grid w-full grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-4 py-4 text-left"
              >
                <span className={cn("transition-colors duration-200", i === active ? "text-accent" : "text-muted")}>{p.system}</span>
                <span className="text-[1.1875rem] font-medium leading-snug tracking-[-0.01em]">{p.label}</span>
              </button>
            </h2>
            <div
              id={id(i)}
              inert={i !== active}
              className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none", i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}
            >
              <p className="overflow-hidden pl-[7.5rem] text-muted">
                <span className="block max-w-md pb-5">{p.detail}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
