import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import tdrPdf from "@/assets/tdr/TDR_Team AUV MIT-B_RS2026.pdf";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/motion";
import { photo } from "@/lib/photos";
import { PartView } from "@/components/PartView";
import { Photo } from "@/components/Photo";
import { SpecTable } from "@/components/SpecTable";
import { posts } from "@/data/posts";
import { partFile, subsystems, type Part, type Subsystem } from "@/data/subsystems";
import NotFound from "@/pages/NotFound";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;
/** Every picture of the whole vehicle is taken by the same camera, so they lie exactly on top of each other. */
const layer = "absolute inset-0 h-full w-full";

function Ghost() {
  return <img {...photo("deuterium-render")} sizes="(width >= 64rem) 50vw, 100vw" alt="" className={cn(layer, "opacity-[0.16] grayscale")} />;
}

/**
 * The subsystem inside a faint vehicle. The page is held while the scroll lifts its parts out, and
 * scrolling back puts them in again; where the opening is taller than the window it is not held. Pointing at a name leaves only that part lit; pressing it
 * goes there.
 */
function Opening({ subsystem }: { subsystem: Subsystem }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ moves: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 64rem)" }, (context) => {
        if (!context.conditions?.moves) return;
        const hold = context.conditions.wide && stage.current!.offsetHeight <= window.innerHeight + 40;
        gsap.to("[data-lift]", {
          yPercent: (_, el: HTMLElement) => Number(el.dataset.lift),
          ease: "none",
          scrollTrigger: {
            trigger: hold ? stage.current : figure.current,
            start: hold ? 0 : "clamp(center 65%)",
            end: hold ? "+=600" : "center 15%",
            pin: hold ? stage.current : false,
            scrub: true,
            onUpdate: (self) => setOpen(self.progress > 0.01),
          },
        });
        return () => setOpen(false);
      });
    },
    { scope: stage },
  );
  return (
    <header className="bg-plate">
      <div ref={stage} className="wrap grid-12 items-center gap-y-8 pb-14 pt-[calc(var(--nav)+clamp(2rem,4vw,3.5rem))] md:pb-20">
        <div className="col-span-full lg:col-span-5">
          <Link to="/vehicles/deuterium" className="link">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Deuterium
          </Link>
          <h1 className="mt-8 text-title md:mt-12">{subsystem.name}</h1>
          <p className="mt-5 max-w-[30rem] text-lead text-muted">{subsystem.summary}</p>
          <ul className="mt-9 grid grid-cols-2 gap-x-6 border-b border-line-strong" onPointerLeave={() => setActive(null)}>
            {subsystem.parts.map((p) => (
              <li key={p.slug} className="border-t border-line-strong">
                <a
                  href={`#${p.slug}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(p.slug)}
                  onFocus={() => setActive(p.slug)}
                  onBlur={() => setActive(null)}
                  className="flex min-h-11 items-center py-2 leading-snug transition-colors duration-200 hover:text-accent"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div ref={figure} className="relative col-span-full mx-auto aspect-[1000/876] w-full max-w-[44rem] lg:order-none lg:col-span-7">
          <Ghost />
          <img
            src={partFile(`at-${subsystem.slug}.webp`)}
            alt={`The ${subsystem.name.toLowerCase()} parts inside a faint picture of Deuterium: ${subsystem.parts.map((p) => p.name.toLowerCase()).join(", ")}`}
            fetchPriority="high"
            className={cn(layer, "transition-opacity duration-300", (active || open) && "opacity-0")}
          />
          {subsystem.opens.map((o) => (
            <img key={o.file} data-lift={o.lift} src={partFile(`${o.file}.webp`)} alt="" className={cn(layer, "transition-opacity duration-300", (active || !open) && "opacity-0")} />
          ))}
          {subsystem.parts.map((p) => (
            <img key={p.slug} src={partFile(`at-${p.slug}.webp`)} alt="" className={cn(layer, "transition-opacity duration-300", active !== p.slug && "opacity-0")} />
          ))}
        </div>
      </div>
    </header>
  );
}

function PartRow({ part, flip }: { part: Part; flip: boolean }) {
  return (
    <article id={part.slug} aria-labelledby={`${part.slug}-name`} className="grid-12 items-center gap-y-7">
      <PartView part={part} className={cn("col-span-full lg:col-span-7", flip && "lg:order-2 lg:col-start-6")} />
      <div className={cn("col-span-full lg:col-span-4", flip ? "lg:col-start-1" : "lg:col-start-9")}>
        <div className="flex items-center justify-between gap-6">
          <h2 data-rise id={`${part.slug}-name`} className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight tracking-[-0.022em]">{part.name}</h2>
          <div className="relative aspect-[1000/876] w-28 shrink-0 md:w-32">
            <Ghost />
            <img src={partFile(`at-${part.slug}.webp`)} alt="Where it sits on the vehicle" loading="lazy" data-settle className={layer} />
          </div>
        </div>
        <p className="mt-4 max-w-[34rem] text-muted">{part.detail}</p>
        <SpecTable specs={part.specs} className="mt-7 border-b border-line" />
      </div>
    </article>
  );
}

function Extras({ subsystem }: { subsystem: Subsystem }) {
  const pictured = subsystem.extras.filter((e) => e.photo);
  const plain = subsystem.extras.filter((e) => !e.photo);
  return (
    <section aria-labelledby="extras" className="wrap pb-[var(--section)]">
      <h2 id="extras" className="text-heading">{subsystem.extrasTitle}</h2>
      <div className="mt-12 grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-14 md:mt-16 md:grid-cols-2">
        {pictured.map((e) => (
          <article key={e.name}>
            <Photo
              name={e.photo!}
              alt={e.alt!}
              ratio={subsystem.extrasRatio}
              sizes="(width >= 48rem) 50vw, 100vw"
              imgClassName={e.drawing ? "object-contain mix-blend-multiply" : undefined}
            />
            <h3 className="mt-6 text-sub">{e.name}</h3>
            <p className="mt-2 max-w-[36rem] text-muted">{e.detail}</p>
          </article>
        ))}
      </div>
      {plain.length > 0 && (
        <ul className="mt-16 grid gap-x-[clamp(1.5rem,4vw,4rem)] md:grid-cols-2">
          {plain.map((e) => (
            <li key={e.name} className={cn("border-t border-line py-7", plain.length === 1 && "md:col-span-2")}>
              <h3 className="text-sub">{e.name}</h3>
              <p className="mt-2 max-w-[36rem] text-muted">{e.detail}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Diagrams({ subsystem }: { subsystem: Subsystem }) {
  return subsystem.diagrams.map((d) => {
    const { src, srcSet } = photo(d.photo);
    return (
      <section key={d.photo} aria-label={d.title} className="wrap grid-12 items-start gap-y-7 pb-[var(--section)]">
        <div className="col-span-full lg:col-span-4">
          <h2 className="text-heading">{d.title}</h2>
          <p className="mt-4 max-w-[24rem] text-muted">{d.note}</p>
        </div>
        {/* Small print on a phone: it opens on its own, where it can be enlarged. */}
        <a data-open href={src} {...newTab} aria-label={`${d.title}: open the diagram at full size (new tab)`} className="col-span-full border border-line bg-white p-3 md:p-8 lg:col-span-8">
          <img src={src} srcSet={srcSet} sizes="(width >= 64rem) 62vw, 100vw" alt={d.alt} loading="lazy" className="w-full" style={{ aspectRatio: d.ratio }} />
        </a>
      </section>
    );
  });
}

/** Small pictures of the vehicle: the part comes down into its place as the picture arrives. */
function useSettle() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-settle]").forEach((el) => {
          gsap.from(el, { yPercent: -28, opacity: 0, duration: 0.9, scrollTrigger: { trigger: el.parentElement, start: "top 85%" } });
        });
      });
    },
    { scope: root },
  );
  return root;
}

export default function SubsystemPage() {
  const root = useSettle();
  const { subsystem: slug } = useParams();
  const index = subsystems.findIndex((s) => s.slug === slug);
  if (index < 0) return <NotFound />;
  const subsystem = subsystems[index];
  const others = [1, 2].map((i) => subsystems[(index + i) % subsystems.length]);
  const articles = subsystem.articles.map((a) => posts.find((p) => p.slug === a)!);

  return (
    <div ref={root}>
      <Opening key={subsystem.slug} subsystem={subsystem} />
      <div className="wrap section space-y-20 md:space-y-32">
        {subsystem.parts.map((p, i) => (
          <PartRow key={p.slug} part={p} flip={i % 2 === 1} />
        ))}
      </div>
      <Extras subsystem={subsystem} />
      <Diagrams subsystem={subsystem} />

      <section aria-labelledby="reading" className="wrap grid-12 gap-y-8 pb-[var(--section)]">
        <h2 id="reading" className="col-span-full text-heading lg:col-span-4">Read more</h2>
        <ul className="col-span-full border-b border-line lg:col-span-8">
          {articles.map((a) => (
            <li key={a.slug} className="border-t border-line">
              <Link to={`/media/${a.slug}`} className="block py-5 transition-colors duration-200 hover:text-accent">
                <span className="block text-sub font-medium">{a.title}</span>
                <span className="mt-1 block text-muted">{a.author}</span>
              </Link>
            </li>
          ))}
          <li className="border-t border-line">
            <a href={tdrPdf} {...newTab} className="block py-5 transition-colors duration-200 hover:text-accent">
              <span className="block text-sub font-medium">Technical design report</span>
              <span className="mt-1 block text-muted">As submitted to RoboSub 2026, PDF</span>
            </a>
          </li>
        </ul>
      </section>

      <nav aria-label="Other subsystems" className="wrap grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-12 pb-[calc(var(--section)+2rem)] md:grid-cols-2">
        {others.map((s) => (
          <Link key={s.slug} to={`/vehicles/deuterium/${s.slug}`} className="group block">
            <span data-open className="relative block aspect-[1000/876] bg-plate">
              <Ghost />
              <img src={partFile(`at-${s.slug}.webp`)} alt="" loading="lazy" data-settle className={layer} />
            </span>
            <span className="mt-5 flex items-center gap-3 text-heading font-medium">
              {s.name} <ArrowRight aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
