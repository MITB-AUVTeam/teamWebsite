import { useRef, type ReactNode } from "react";
import { afterIntro } from "@/lib/intro";
import { animatePage, gsap, useGSAP } from "@/lib/motion";

/** Wraps a routed page and gives it the site's shared motion. Reduced motion gets the finished page. */
export function MotionPage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP((_, contextSafe) =>
    afterIntro(contextSafe!(() => gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => animatePage(root.current!)))),
  );
  return <div ref={root} className="page">{children}</div>;
}
