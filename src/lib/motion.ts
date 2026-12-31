import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
// Quick on purpose: motion must never be what a reader is waiting for.
gsap.defaults({ ease: "power3.out", duration: 0.6 });
// Phones resize the viewport as the address bar slides; re-measuring mid-swipe is a visible hitch.
ScrollTrigger.config({ ignoreMobileResize: true });

const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;

/** Headline lines slide up from behind their own baseline. The split is undone afterwards, so text still reflows. */
function riseLines(el: HTMLElement) {
  const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "line" });
  gsap.set(el, { opacity: 1 });
  gsap.from(split.lines, { yPercent: 115, stagger: 0.05, onComplete: () => split.revert() });
}

/**
 * Reveal each element the moment its edge enters the window. What is on the first screen is
 * never hidden, and the rest only just before it arrives, so nothing sits blank. Hiding is by opacity
 * only, which keeps links reachable by keyboard. Observers rather than ScrollTriggers:
 * there are dozens of elements, and these need no measuring up front.
 */
function reveal(els: HTMLElement[], hide: (el: HTMLElement) => void, play: (batch: HTMLElement[]) => void) {
  const onArrive = new IntersectionObserver(
    (entries) => {
      const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      batch.forEach((el) => onArrive.unobserve(el));
      if (batch.length) play(batch);
    },
    // Everything above the window counts as arrived, so a fast jump cannot leave a gap behind.
    { rootMargin: "1000000px 0px 0px 0px" },
  );
  const onApproach = new IntersectionObserver(
    (entries) =>
      entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
        onApproach.unobserve(target);
        hide(target as HTMLElement);
        onArrive.observe(target);
      }),
    { rootMargin: "0px 0px 250px 0px" },
  );
  els.forEach((el) => !inView(el) && onApproach.observe(el));
  return () => {
    onApproach.disconnect();
    onArrive.disconnect();
  };
}

/**
 * The motion every page shares, found by what an element is rather than by per-page code:
 * headings, photographs (.frame) and other plates ([data-open]), list and table rows, and the intro beside a title.
 * Anything inside [data-still] keeps its place.
 */
export function animatePage(root: HTMLElement) {
  const all = (selector: string) => gsap.utils.toArray<HTMLElement>(root.querySelectorAll(selector)).filter((el) => !el.closest("[data-still]"));

  // The first screen paints at once. Only its title moves: a plain slide on phones, which is faster there.
  const phone = window.innerWidth < 768;
  if (phone) gsap.from(all("h1"), { y: 24, clearProps: "all" });
  else all("h1").forEach((el) => riseLines(el));

  const stopHeadings = reveal(
    all("h2.text-heading, h2.text-title, h2[data-rise]"),
    (el) => gsap.set(el, { opacity: 0 }),
    (batch) => batch.forEach((el) => riseLines(el)),
  );

  // Photographs open upwards, and drift inside their frame while they cross the window.
  const frames = all(".frame");
  const stopFrames = reveal(
    [...frames, ...all("[data-open]")],
    (el) => gsap.set(el, { clipPath: "inset(25% 0% 0% 0%)" }),
    (batch) => gsap.fromTo(batch, { clipPath: "inset(25% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, stagger: { amount: 0.1 }, clearProps: "clipPath" }),
  );
  frames.forEach((frame) => {
    gsap.fromTo(frame.querySelector("img"), { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: frame, scrub: true } });
  });

  const stopRows = reveal(
    all("li, dl > div").filter((el) => !el.parentElement?.closest("li")),
    (el) => gsap.set(el, { y: 24, opacity: 0 }),
    (batch) => gsap.fromTo(batch, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: { amount: 0.15 }, clearProps: "all" }),
  );

  // Filters, clips and accordions change the page's height; keep the triggers in the right place.
  const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
  const observer = new ResizeObserver(() => refresh.restart(true));
  observer.observe(root);
  return () => {
    observer.disconnect();
    stopHeadings();
    stopFrames();
    stopRows();
  };
}

export { gsap, ScrollTrigger, useGSAP };
