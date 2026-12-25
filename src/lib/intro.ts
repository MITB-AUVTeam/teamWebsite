/**
 * The opening curtain: its markup, styles and timing live in index.html, so it shows before
 * any of this code has loaded. These two functions are how the app talks to it.
 */
const playing = () => document.documentElement.classList.contains("intro");

/** Run once the curtain starts to lift, or right away when there is none. Returns a cancel function. */
export function afterIntro(run: () => void) {
  if (!playing() || document.documentElement.classList.contains("intro-lift")) {
    run();
    return () => {};
  }
  window.addEventListener("intro:lift", run, { once: true });
  return () => window.removeEventListener("intro:lift", run);
}

/** Tell the curtain that the page behind it is ready to be seen. */
export const pageReady = () => window.dispatchEvent(new Event("intro:ready"));
