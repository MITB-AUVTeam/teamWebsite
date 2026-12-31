import { useEffect, useLayoutEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { useLocation, useNavigate } from "react-router-dom";
import { ScrollTrigger } from "@/lib/motion";

// Anchors kept working from the previous site and from links shared elsewhere.
const ALIASES: Record<string, string> = { design: "tdr" };

/** New pages open at the top; a #hash opens at its section, once the page has loaded it. Links within a page glide. */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const navigate = useNavigate();
  const instance = useLenis();
  // A ref, so Lenis starting up a moment after the page does not scroll it a second time.
  const lenis = useRef(instance);
  useLayoutEffect(() => void (lenis.current = instance), [instance]);
  const settled = useRef<string | null>(null); // the page already on screen

  // Route in-page links through the router, so the browser doesn't jump before Lenis can glide.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]:not(.skip-link)');
      if (!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      navigate({ hash: link.hash });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  useLayoutEffect(() => {
    if (hash) return;
    settled.current = pathname;
    // Through Lenis when it runs: it would otherwise finish its glide on the new page.
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return;
    const raw = decodeURIComponent(hash.slice(1)).toLowerCase();
    const id = ALIASES[raw] ?? raw;
    const show = () => {
      const el = document.getElementById(id);
      if (!el) return false;
      if (lenis.current) {
        lenis.current.resize(); // the page may have just arrived; measure it before aiming
        lenis.current.scrollTo(el, { immediate: settled.current !== pathname, force: true });
      } else el.scrollIntoView({ block: "start" });
      settled.current = pathname;
      return true;
    };
    const stop = new AbortController();
    const arriving = settled.current !== pathname;
    for (const type of ["wheel", "touchmove", "keydown", "pointerdown"]) {
      window.addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true });
    }
    // Sections held during the scroll make a new page longer once it has been measured, a moment after
    // it appears. Aim again then, unless the visitor has started scrolling.
    const again = () => {
      settled.current = null;
      show();
    };
    const found = () => {
      if (!show()) return false;
      if (!arriving) return true;
      ScrollTrigger.addEventListener("refresh", again);
      stop.signal.addEventListener("abort", () => ScrollTrigger.removeEventListener("refresh", again));
      window.setTimeout(() => stop.abort(), 3000);
      return true;
    };
    if (!found()) {
      // Pages load on demand, so on a slow connection the section can take seconds to exist.
      const observer = new MutationObserver(() => found() && observer.disconnect());
      stop.signal.addEventListener("abort", () => observer.disconnect());
      observer.observe(document.body, { childList: true, subtree: true });
    }
    return () => stop.abort();
  }, [pathname, hash, key]);

  return null;
}
