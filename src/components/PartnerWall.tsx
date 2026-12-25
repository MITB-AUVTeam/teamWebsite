import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { partners } from "@/data/partners";

/**
 * The partners' logos as one wall, with a place left open for the next one. Pointing at a tile, or
 * focusing it, fills it with the site's five steps and says what that partner does; a click visits
 * them. By touch, the first tap opens a tile and the second visits. Tile sizes live in index.css (.wall).
 */
export function PartnerWall({ openHref }: { openHref: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const touch = useRef(false);
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("li", { clipPath: "inset(100% 0% 0% 0%)", duration: 0.7, stagger: 0.05, clearProps: "clipPath" });
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root} data-still className="wall">
      {partners.map((p) => (
        <li key={p.name}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            data-open={open === p.name || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(p.name)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
            onPointerDown={(e) => (touch.current = e.pointerType !== "mouse")}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOpen(p.name)}
            onBlur={() => setOpen(null)}
            onKeyDown={() => (touch.current = false)}
            onClick={(e) => {
              if (!touch.current || open === p.name) return;
              e.preventDefault();
              setOpen(p.name);
            }}
            className="wall-tile"
          >
            <span className="wall-logo">
              <img src={p.logo} alt="" className={cn(p.logoClass, "object-contain")} />
            </span>
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties} />
            ))}
            <span className="wall-text">
              <span className="block">
                <span className="block text-[1.1875rem] font-medium leading-snug tracking-[-0.01em]">{p.name}</span>
                <span className="block text-[0.875rem] text-deep-muted max-sm:hidden">{p.role}</span>
              </span>
              <span className="mt-2 block max-w-[26rem] text-[0.875rem] leading-[1.45] sm:text-[0.9375rem]">{p.description}</span>
              <ArrowUpRight aria-label="(opens in a new tab)" className="absolute right-4 top-4 h-4 w-4 max-sm:hidden" />
            </span>
          </a>
        </li>
      ))}
      <li>
        <a href={openHref} className="wall-tile wall-open">
          <span className="text-sub font-medium">Your logo here</span>
          <ArrowUpRight aria-hidden="true" className="absolute right-4 top-4 h-4 w-4" />
        </a>
      </li>
    </ul>
  );
}
