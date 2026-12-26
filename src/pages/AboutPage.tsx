import { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP } from "@/lib/motion";
import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import { NEXT_MISSION } from "@/lib/mission";

/** The opening staircase, in the order the work happens: from the whiteboard to the water. */
const steps = [
  { name: "whiteboard", alt: "Two members planning at a whiteboard", at: "object-[82%_50%]", phone: false },
  { name: "hotel-electronics", alt: "Four members rewiring the vehicle on a hotel room floor", at: "object-[50%_50%]", phone: true },
  { name: "camera-check", alt: "A laptop showing the depth camera’s view, wired to the open hull", at: "object-[50%_100%]", phone: false },
  { name: "robosub-laptops", alt: "Members working on laptops under a canopy at RoboSub", at: "object-[42%_50%]", phone: true },
  { name: "in-the-water", alt: "A team member holding Deuterium at the surface of the RoboSub pool", at: "object-[42%_50%]", phone: true },
];

/** `month` counts from January 2025 and places the event on the ruler. */
const timeline: { date: string; month?: number; title: string; text: string; photo?: string; alt?: string }[] = [
  { date: "January 2025", month: 0, title: "Team formed", text: "Founded Team AUV MIT-B with students from the mechanical, electrical and software domains." },
  { date: "February 2025", month: 1, title: "First prototype design", text: "Completed initial CAD modelling and acoustic simulation for our baseline vehicle." },
  { date: "April 2025", month: 3, title: "Electronics and sensors", text: "Assembled power distribution boards, thrusters and hydrophone array test rigs.", photo: "hydrophone-pcb", alt: "The team’s green hydrophone circuit board, before its parts are soldered on" },
  { date: "August 2025", month: 7, title: "First pool trials", text: "Demonstrated autonomous depth hold and buoy detection in the pool.", photo: "hydrogen", alt: "Hydrogen, the team’s tube-framed test vehicle, at the edge of a pool" },
  { date: "January 2026", month: 12, title: "Hull fabrication and assembly", text: "Manufactured the primary watertight hull for our competition vehicle.", photo: "deuterium", alt: "Deuterium’s aluminium hull with its clear lid clamped shut" },
  { date: "March 2026", month: 14, title: "Full-system hardware testing", text: "Integrated power distribution, sensors and computers for full-system dry tests." },
  { date: "1 April 2026", month: 15, title: "RoboSub registration", text: "Registered for the international RoboSub competition in California." },
  { date: "June 2026", month: 17, title: "Vehicle completed", text: "Finalised the navigation algorithms, object detection and path planning pipelines.", photo: "mapping", alt: "A screen showing the pool floor mapped in 3D by the vehicle’s cameras" },
  { date: "11–17 July 2026", month: 18, title: "RoboSub 2026", text: "Competed at the international RoboSub arena, demonstrating autonomous tasks under water.", photo: "robosub-run", alt: "Team members on the pool deck during RoboSub 2026, two of them lying at the water’s edge" },
  { date: "Next", title: NEXT_MISSION.name, text: `${NEXT_MISSION.place}.` },
];
const MONTHS = 18;

export default function AboutPage() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-step]", { clipPath: "inset(45% 0% 0% 0%)", duration: 0.7, stagger: 0.05, clearProps: "clipPath" });
        // The statement darkens word by word as it is read. It starts at a readable grey, never invisible.
        const words = SplitText.create("[data-statement]", { type: "words", tag: "span", aria: "none" }).words;
        gsap.from(words, { color: "#83898d", duration: 0.3, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 50%", scrub: true } });
      });
      // With room for it, the timeline runs sideways as the page scrolls. The same query lays it out in index.css (.film).
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem) and (min-height: 40rem)", () => {
        const film = root.current!.querySelector<HTMLElement>("[data-film]")!;
        const track = film.querySelector<HTMLElement>("ol")!;
        const events = gsap.utils.toArray<HTMLElement>(track.children);
        const distance = () => track.scrollWidth - film.clientWidth;
        const fill = gsap.quickSetter("[data-fill]", "scaleX");
        let starts: number[] = [];
        // The ruler keeps real time: it reads the month of whatever has reached the reading point.
        const read = (p: number) => {
          const x = p * (starts[starts.length - 2] ?? 0) * 1.08;
          const i = Math.max(0, starts.filter((s) => s <= x).length - 1);
          const [a, b] = [timeline[i].month ?? MONTHS, timeline[i + 1]?.month ?? MONTHS];
          const between = starts[i + 1] ? (x - starts[i]) / (starts[i + 1] - starts[i]) : 1;
          fill((a + (b - a) * Math.min(1, between)) / MONTHS);
        };
        const measure = () => (starts = events.map((e) => e.offsetLeft - events[0].offsetLeft));
        measure();
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: film, start: "top top", end: () => `+=${distance() * 0.75}`, pin: true, scrub: 0.3, invalidateOnRefresh: true, onRefresh: measure },
          onUpdate() {
            read(this.progress());
          },
        });
        read(0);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <header className="stairs">
        <div className="wrap relative z-10 pt-[calc(var(--nav)+clamp(2.5rem,5vw,4rem))]">
          <h1 className="max-w-[17ch] text-title lg:max-w-[62vw]">From founding to RoboSub in eighteen months.</h1>
          <p className="mt-6 max-w-[25rem] text-lead text-muted lg:max-w-[min(25rem,34vw)]">Team AUV MIT-B is led by students at MIT Bengaluru. We plan our vehicles, wire them, seal them and put them in the water ourselves.</p>
        </div>
        <div className="stairs-photos">
          {steps.map((s, i) => (
            <img
              key={s.name}
              data-step
              {...photo(s.name)}
              sizes="(width >= 64rem) 60vw, 45vw"
              alt={s.alt}
              loading={s.phone ? "eager" : "lazy"} // so phones never fetch the two they hide
              fetchPriority={i === 4 ? "high" : "auto"}
              className={`${s.at} ${s.phone ? "" : "max-sm:hidden"}`}
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </div>
      </header>

      <section aria-label="What we make" className="wrap section">
        <p data-statement className="max-w-[24ch] text-[clamp(2rem,5vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.032em]">
          An autonomous underwater vehicle: designed, built, broken, rebuilt and tested almost entirely in-house.
        </p>
      </section>

      <section id="timeline" data-film aria-labelledby="timeline-title" className="film on-dark bg-deep text-paper">
        <h2 id="timeline-title" className="wrap text-heading">Eighteen months, start to finish</h2>
        <ol>
          {timeline.map((e) => (
            <li key={e.title} className={e.photo ? "film-photo" : undefined}>
              {e.photo && <Photo name={e.photo} alt={e.alt!} ratio="3 / 2" sizes="(width >= 64rem) 44rem, 100vw" className="film-frame bg-deep-line" />}
              <div>
                <p className="data text-deep-muted">{e.date}</p>
                <h3 className="mt-2 text-sub font-medium">{e.title}</h3>
                <p className="mt-2 max-w-[26rem] text-deep-muted">{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="film-ruler wrap">
          <div className="relative h-4">
            {Array.from({ length: MONTHS + 1 }, (_, m) => (
              <i key={m} className={timeline.some((e) => e.month === m) ? "h-4 bg-paper" : "h-2 bg-deep-muted"} style={{ left: `${(m / MONTHS) * 100}%` }} />
            ))}
            <span data-fill className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-paper" />
          </div>
          <div className="data relative mt-3 h-5 text-deep-muted">
            <span className="absolute left-0">Jan 2025</span>
            <span className="absolute left-2/3 -translate-x-1/2">Jan 2026</span>
            <span className="absolute right-0">Jul 2026</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="why" className="wrap section grid-12 gap-y-12">
        <Photo name="hull-packed" alt="Deuterium’s aluminium hull and feet packed into a suitcase" ratio="4 / 5" sizes="(width >= 48rem) 42vw, 100vw" className="col-span-full md:col-span-5" />
        <div className="col-span-full flex flex-col justify-between gap-16 md:col-span-6 md:col-start-7">
          <div>
            <h2 id="why" className="text-heading">Real problems, on a real budget</h2>
            <p className="mt-6 max-w-[36rem] text-lead text-muted">
              We want a place where students learn engineering through real systems, real teamwork and real responsibility, under budget and time constraints, while
              developing cost-effective AUVs in India, for the world.
            </p>
          </div>
          <div>
            <h2 className="text-heading">Late nights, then later ones</h2>
            <p className="mt-6 max-w-[36rem] text-lead text-muted">
              Mechanical, electrical and software students work side by side: rapid prototyping, frequent fixes, and more time than we’d like to admit with our heads in our
              hands, until the bot comes to life.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="who" className="bg-plate">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-8 pb-12 pt-[clamp(4rem,8vw,7rem)]">
          <h2 id="who" className="max-w-[16ch] text-heading">The people behind it</h2>
          <Link to="/team" className="link">
            Meet the team <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <Photo name="robosub-group" alt="Seven team members in purple jerseys at the William Woollett Jr. Aquatics Center, the RoboSub venue" ratio="1920 / 835" className="max-sm:!aspect-[4/3]" />
      </section>
    </div>
  );
}
