import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { EMAIL, EMAIL_ALT, PHONES, SOCIALS, WORKSHOP } from "@/data/contact";

const PAGES = [
  ["Home", "/"],
  ["About", "/about"],
  ["Vehicles", "/vehicles"],
  ["Team", "/team"],
  ["Gallery", "/gallery"],
  ["Media", "/media"],
  ["Sponsors", "/sponsors"],
  ["Contact", "/contact"],
];

const link = "draw inline-block py-1.5";
const label = "mb-3 text-deep-muted";

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // The loader's five steps climb over the end of the page as the footer arrives; at its foot the
  // team's name rises the same way, letter by letter.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-up", e.isIntersecting || e.boundingClientRect.top < 0)),
      { rootMargin: "0px 0px -5% 0px" },
    );
    root.current!.querySelectorAll(".footer-steps, .footer-name").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={root} className="on-dark relative bg-deep text-paper">
      <div aria-hidden="true" className="footer-steps">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ "--i": i } as CSSProperties} />
        ))}
      </div>

      <div className="wrap grid-12 gap-y-12 pt-[clamp(4rem,7vw,7rem)]">
        <div className="col-span-full sm:col-span-2 md:col-span-6 lg:col-span-4">
          <h2 className={label}>Write to us</h2>
          <ul>
            {[EMAIL, EMAIL_ALT].map((e) => (
              <li key={e}><a href={`mailto:${e}`} className={link}>{e}</a></li>
            ))}
            {PHONES.map((p) => (
              <li key={p.href} className="[&:nth-child(3)]:mt-3">
                <a href={p.href} className={link}>{p.display}</a> <span className="ml-2 text-deep-muted">{p.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-full sm:col-span-2 md:col-span-6 lg:col-span-3">
          <h2 className={label}>Visit</h2>
          <a href={WORKSHOP.map} target="_blank" rel="noopener noreferrer" className="draw inline-block py-1.5 leading-[1.75]">
            {WORKSHOP.lines.map((l) => <span key={l} className="block">{l}</span>)}
          </a>
        </div>

        <nav aria-label="Footer" className="col-span-full sm:col-span-2 md:col-span-6 lg:col-span-3">
          <h2 className={label}>Pages</h2>
          <ul className="grid grid-cols-2 gap-x-6">
            {PAGES.map(([text, to]) => (
              <li key={to}><Link to={to} className={link}>{text}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="col-span-full sm:col-span-2 md:col-span-6 lg:col-span-2">
          <h2 className={label}>Follow</h2>
          <ul className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6">
            {SOCIALS.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-[clamp(4rem,8vw,8rem)]">
        <div aria-hidden="true" className="footer-name">
          <p>
            {[..."AUV·MITB"].map((c, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>{c}</span>
            ))}
          </p>
        </div>
      </div>

      <div className="border-t border-deep-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-2 py-6 text-[0.9375rem]">
          <p className="text-deep-muted">© {new Date().getFullYear()} Team AUV, MIT Bengaluru</p>
          <button type="button" onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo(0, 0))} className="link">
            Back to top <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
