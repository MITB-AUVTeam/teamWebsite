import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { afterIntro, pageReady } from "@/lib/intro";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { turntable } from "@/lib/turntable";
import { Leader, type Target } from "@/components/Leader";
import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import { PhotoRows } from "@/components/PhotoRows";
import { PartnerGrid } from "@/components/PartnerGrid";
import { portraitOf, team } from "@/data/team";
import { deuterium, disciplines } from "@/data/vehicles";

const areas = [
  ...disciplines.map((d) => ({ ...d, to: `/vehicles/deuterium#${d.slug}` })),
  {
    slug: "management",
    name: "Management and design",
    summary: "Sponsorships, outreach, events, branding and media.",
    photo: "robosub-talk",
    alt: "A team member talking with people from other teams at RoboSub",
    to: "/team#management",
  },
];

/** Parts named on the vehicle itself: the anchor point on the still, in percent, and which margin the label sits in. */
// From top to bottom, a left one and a right one in turn: each pair shares a row.
const callouts: (Target & { label: string })[] = [
  { label: "Ten toggle clamps", x: 23.6, y: 18 },
  { label: "Clear acrylic lid", x: 70, y: 27.8, knee: 77 },
  { label: "Four angled thrusters", x: 8.2, y: 37 },
  { label: "Thruster mounts", x: 83.5, y: 44, knee: 93 },
  { label: "Four upright thrusters", x: 18.2, y: 48, knee: 11 },
  { label: "Forward camera window", x: 83.4, y: 58 },
  { label: "Laser-welded aluminium hull", x: 43.5, y: 65.5, knee: 38 },
  { label: "Four feet", x: 77.8, y: 75 },
];
const rows = [18, 37, 58, 75];

const headline = ["Dimensions", "Mass", "Propulsion", "Vision"].map((l) => deuterium.specs.find((s) => s.label === l)!);
const short: Record<string, string> = { Propulsion: "8 × T200 thrusters" };

const leads = team.find((g) => g.slug === "current-leadership")?.members ?? [];

const record = [
  { event: "RoboSub 2026", result: "Competed with Deuterium, our first autonomous vehicle", where: "Irvine, California", when: "July 2026" },
  { event: "IEEE RAS competition", result: "First place", where: "Vidyashilp University", when: null },
];

export function Home() {
  const root = useRef<HTMLDivElement>(null);
  // The opening curtain waits for the hero photograph, so it never lifts on a blank frame.
  useEffect(() => {
    root.current?.querySelector<HTMLImageElement>("[data-hero] img")?.decode().then(pageReady, pageReady);
  }, []);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The photograph starts inside the page's margins and opens to the full width.
        const img = "[data-hero] img";
        const settle = gsap.from(img, { scale: 1.15, duration: 1.2, paused: true });
        const cancel = afterIntro(() => settle.play());
        gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top bottom", scrub: true } });
        gsap.fromTo(
          "[data-hero]",
          { clipPath: () => `inset(0px ${gsap.getProperty("[data-margin]", "paddingLeft")}px)` },
          { clipPath: "inset(0px 0px)", ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "clamp(top 60%)", end: "top 10%", scrub: true, invalidateOnRefresh: true } },
        );
        return cancel;
      });
      // Deuterium turns and grows with the scroll, with half the frames on smaller screens. Where there is room for the labels it is also
      // held in place: it finishes its turn, then each part is pointed out.
      const motion = "(prefers-reduced-motion: no-preference)";
      const labels = "(prefers-reduced-motion: no-preference) and (min-width: 80rem) and (min-height: 45rem)";
      mm.add({ motion, labels }, (context) => {
        if (!context.conditions?.motion) return;
        const figure = root.current!.querySelector<HTMLElement>("[data-turn]")!;
        const table = turntable(figure, { frames: () => import("@/lib/turn-frames").then((m) => (context.conditions?.labels ? m.frames : m.frames.filter((_, i) => i % 2 === 0))), first: figure.querySelector<HTMLElement>(".turn-start")!, last: figure.querySelector<HTMLElement>(".turn-end")! });
        table.turn(0);
        const at = { turn: 0 };
        // Turning and growing are one movement: they start and finish together.
        const turn = (end: string | (() => number)) =>
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-figure]", start: "top bottom", end, scrub: true } })
            .to(at, { turn: 1, onUpdate: () => table.turn(at.turn) }, 0)
            .from(figure, { scale: 0.7 }, 0);
        if (!context.conditions.labels) {
          turn("center 35%");
          return table.stop;
        }
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "labels", trigger: "[data-figure]", start: "center 54%", end: "+=950", pin: true, scrub: true } });
        turn(() => ScrollTrigger.getById("labels")!.start + 300);
        tl.to({}, { duration: 3 }); // the rest of the turn
        // Each pair is pointed out together.
        const pairs = gsap.utils.toArray<HTMLElement>("[data-callout]");
        rows.forEach((_, r) => {
          const pair = pairs.slice(r * 2, r * 2 + 2);
          const find = (what: string) => pair.flatMap((c) => [...c.querySelectorAll(what)]);
          const from = (_: number, el: Element) => (el.closest("[data-callout='left']") ? "right" : "left");
          tl.from(find("[data-line]"), { scaleX: 0, transformOrigin: from, duration: 1 }).from(find("[data-label]"), { autoAlpha: 0, duration: 0.5 }, "-=0.25");
          const tips = find("[data-leader]");
          if (tips.length) tl.from(tips, { scaleX: 0, duration: 0.4 }, "<-0.95");
        });
        tl.to({}, { duration: 0.8 });
        return table.stop;
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section className="pt-[var(--nav)]">
        <div data-margin className="wrap grid-12 items-end gap-y-8 pb-10 pt-[clamp(3rem,6vw,5.5rem)] md:pb-14">
          <h1 className="col-span-full text-display lg:col-span-9">Engineering autonomy beneath the surface.</h1>
          <div className="col-span-full max-w-md md:col-span-8 lg:col-span-3">
            <p className="text-muted">We are a student team at MIT Bengaluru. We design, build and dive our own autonomous underwater vehicles.</p>
            <Link to="/vehicles" className="button mt-6">
              See the vehicles
            </Link>
          </div>
        </div>
        <div data-hero className="overflow-hidden">
          <img
            {...photo("deuterium-pool")}
            sizes="100vw"
            width={1920}
            height={1440}
            alt="Deuterium afloat in the test pool, its electronics visible through the clear lid"
            fetchPriority="high"
            className="scale-[1.12] h-[62vh] min-h-[22rem] w-full object-cover object-[46%_52%] md:h-[min(56vw,86vh)]"
          />
        </div>
      </section>

      <section className="wrap grid-12 section gap-y-14">
        <div className="col-span-full lg:col-span-7">
          <h2 className="text-heading">A vehicle built from scratch, by the students who dive it.</h2>
          <div className="mt-8 max-w-[38rem] space-y-5 text-lead text-muted">
            <p>
              Mechanical, electrical and software students work on one machine, in one room, on campus. The goal is effective, affordable autonomous vehicles that
              can do complex work in harsh water, from environmental monitoring to underwater inspection.
            </p>
          </div>
          <Link to="/about" className="link mt-8">
            About the team <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <Photo
          name="swimming-out"
          alt="A team member swimming out to Deuterium in the RoboSub competition pool"
          ratio="4 / 5"
          sizes="(width >= 64rem) 32vw, 100vw"
          className="col-span-full sm:col-span-3 md:col-span-7 lg:col-span-4 lg:col-start-9"
        />
      </section>

      <section aria-labelledby="deuterium" className="bg-plate">
        <div className="wrap section">
          <div className="grid-12 items-end gap-y-6">
            <h2 id="deuterium" className="col-span-full text-title md:col-span-7">Deuterium</h2>
            <p className="col-span-full text-lead text-muted md:col-span-5 lg:col-span-4 lg:col-start-9">
              Our first autonomous vehicle. It sees, decides and moves on its own, with everything it needs sealed inside one aluminium hull.
            </p>
          </div>

          <div data-figure className="relative mx-auto mt-12 max-w-[min(46rem,92vh)] md:mt-16">
            <div data-turn className="relative will-change-transform">
              <img
                {...photo("deuterium-render")}
                sizes="(width >= 48rem) 46rem, 100vw"
                alt="Deuterium, rendered from its design model: an aluminium hull on four feet, its clear lid held by ten yellow-handled clamps, with eight black thrusters around it and a camera window at the front"
                width={1560}
                height={1368}
                loading="lazy"
                className="turn-end h-auto w-full"
              />
              <img src={photo("deuterium-start").src} alt="" width={1000} height={876} className="turn-start" />
              <canvas aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
            </div>
            {callouts.map((c, i) => {
              const row = rows[Math.floor(i / 2)];
              const end = c.knee ?? c.x;
              const left = i % 2 === 0;
              return (
                <div key={c.label} data-callout={left ? "left" : "right"} aria-hidden="true" className="pointer-events-none">
                  <div
                    className={`absolute hidden h-0 items-center xl:flex ${left ? "" : "flex-row-reverse"}`}
                    style={left ? { left: "-34%", right: `${100 - end}%`, top: `${row}%` } : { left: `${end}%`, right: "-34%", top: `${row}%` }}
                  >
                    <span data-label className={`shrink-0 text-[0.9375rem] ${left ? "pr-4" : "pl-4"}`}>
                      {c.label}
                    </span>
                    <span data-line className="h-px flex-1 bg-ink" />
                  </div>
                  <Leader {...c} row={row} ratio={1368 / 1560} />
                </div>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-[34rem] text-center text-[0.9375rem] text-muted">{deuterium.modelNote}</p>

          <dl className="mt-14 grid grid-cols-2 gap-x-[clamp(1rem,2vw,2rem)] gap-y-8 md:mt-20 lg:grid-cols-4">
            {headline.map((s) => (
              <div key={s.label} className="border-t border-line-strong pt-4">
                <dt className="text-[0.9375rem] text-muted">{s.label}</dt>
                <dd className="mt-1 text-sub font-medium">{short[s.label] ?? s.value}</dd>
              </div>
            ))}
          </dl>
          <Link to="/vehicles/deuterium" className="button mt-12">
            Full specification
          </Link>
        </div>
      </section>

      <section aria-labelledby="disciplines" className="wrap section">
        <h2 id="disciplines" className="max-w-[18ch] text-heading">Four disciplines, one machine</h2>
        <PhotoRows rows={areas} />
      </section>

      <section aria-labelledby="record" className="on-dark bg-deep text-paper">
        <div className="wrap section grid-12 items-end gap-y-14">
          <Photo
            name="robosub-table"
            alt="The team in purple jerseys and event crew in blue, standing behind Deuterium at RoboSub 2026"
            ratio="4 / 3"
            sizes="(width >= 64rem) 58vw, 100vw"
            className="col-span-full bg-deep-line lg:col-span-7"
          />
          <div className="col-span-full lg:col-span-4 lg:col-start-9">
            <h2 id="record" className="text-heading">From a campus workshop to RoboSub</h2>
            <ul className="mt-10">
              {record.map((r) => (
                <li key={r.event} className="border-t border-deep-line py-5">
                  <h3 className="text-sub">{r.event}</h3>
                  <p className="mt-1">{r.result}</p>
                  <p className="mt-1 text-deep-muted">{[r.where, r.when].filter(Boolean).join(", ")}</p>
                </li>
              ))}
            </ul>
            <Link to="/about#timeline" className="link mt-4">
              Full timeline <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="people" className="wrap section grid-12 items-start gap-y-12">
        <div className="col-span-full lg:col-span-4">
          <h2 id="people" className="text-heading">The people who build it</h2>
          <p className="mt-6 max-w-sm text-muted">Students from computer science and electronics, with faculty advisors and the founders who started it all.</p>
          <Link to="/team" className="link mt-4">
            Meet the team <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <ul className="col-span-full grid grid-cols-2 gap-x-[clamp(1rem,2vw,2rem)] gap-y-10 sm:grid-cols-3 lg:col-span-8">
          {leads.map((m) => (
            <li key={m.name}>
              <img src={portraitOf(m)} alt={m.name} width={560} height={560} loading="lazy" decoding="async" className="aspect-[4/5] w-full bg-plate object-cover" />
              <h3 className="mt-4 text-[1.1875rem] leading-snug tracking-[-0.01em]">{m.name}</h3>
              <p className="mt-0.5 leading-snug text-muted">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="partners" className="wrap pb-[var(--section)]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 id="partners" className="text-heading">Made possible by our partners</h2>
          <Link to="/sponsors" className="link">
            Become a partner <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <PartnerGrid />
      </section>
    </div>
  );
}
