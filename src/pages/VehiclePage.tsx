import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import tdrPdf from "@/assets/tdr/TDR_Team AUV MIT-B_RS2026.pdf";
import tdrCover from "@/assets/tdr/tdr-cover.webp";
import { cn } from "@/lib/utils";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { Clip } from "@/components/Clip";
import { ExplodedVehicle } from "@/components/ExplodedVehicle";
import { SpecTable } from "@/components/SpecTable";
import { VehicleSystems } from "@/components/VehicleSystems";
import { deuterium, disciplines, vehicles } from "@/data/vehicles";
import NotFound from "@/pages/NotFound";

/** The report's own table of contents; each row opens the PDF at that page. */
const contents: { title: string; page: number; part?: boolean }[] = [
  { title: "Competition strategy", page: 1 },
  { title: "Design strategy", page: 1 },
  { title: "Mechanical", page: 2, part: true },
  { title: "Electrical", page: 2, part: true },
  { title: "Software", page: 4, part: true },
  { title: "Controls", page: 5, part: true },
  { title: "Testing strategy", page: 6 },
  { title: "Component specification", page: 8 },
  { title: "Localization with RTAB-Map", page: 10 },
  { title: "Electrical and control architecture", page: 11 },
  { title: "Outreach activities", page: 12 },
];
const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

/** What only Deuterium has: the work of each sub-team, and the design report. */
function Inside() {
  return (
    <section aria-labelledby="inside" className="wrap section">
      <h2 id="inside" className="text-heading">Inside Deuterium</h2>
      <div className="mt-12 space-y-16 md:mt-16 md:space-y-24">
        {disciplines.map((d, i) => (
          <article key={d.slug} id={d.slug} className="grid-12 items-center gap-y-6">
            <Photo
              name={d.photo}
              alt={d.alt}
              ratio="3 / 2"
              sizes="(width >= 48rem) 50vw, 100vw"
              className={cn("col-span-full md:col-span-6", i % 2 === 1 && "md:order-2 md:col-start-7")}
            />
            <div className={cn("col-span-full md:col-span-5", i % 2 === 1 ? "md:col-start-1" : "md:col-start-8")}>
              <h3 className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight tracking-[-0.022em]">{d.name}</h3>
              <p className="mt-4 max-w-[34rem] text-muted">{d.detail}</p>
              <Link to={`/vehicles/deuterium/${d.slug}`} className="link mt-6">
                {d.name} parts in 3D <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Report() {
  return (
    <section id="tdr" aria-labelledby="tdr-title" className="bg-plate">
      <div className="wrap section grid-12 gap-y-12">
        <a href={tdrPdf} {...newTab} aria-label="Open the technical design report (PDF, new tab)" className="col-span-3 self-start md:col-span-5 lg:col-span-4">
          <img src={tdrCover} alt="First page of the Technical Design Report of Deuterium" width={900} height={1165} loading="lazy" className="h-auto w-full border border-line-strong" />
        </a>
        <div className="col-span-full md:col-span-7 lg:col-span-7 lg:col-start-6">
          <h2 id="tdr-title" className="text-heading">Technical design report</h2>
          <p className="mt-5 max-w-xl text-muted">
            The engineering decisions, hardware architecture and autonomy methods behind our competition vehicle, as submitted to RoboSub 2026. PDF, 12 pages.
          </p>
          <ol className="mt-10 border-b border-line-strong">
            {contents.map((c) => (
              <li key={c.title} className={cn("border-t", c.part ? "border-line pl-6" : "border-line-strong")}>
                <a href={`${tdrPdf}#page=${c.page}`} {...newTab} className="flex min-h-11 items-center justify-between gap-6 py-2.5 transition-colors duration-200 hover:text-accent">
                  <span className={c.part ? "text-muted" : undefined}>{c.title}</span>
                  <span className="data text-muted">p. {c.page}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={tdrPdf} {...newTab} className="button">Read the report</a>
            <a href={tdrPdf} download="RoboSub_2026_TDR.pdf" className="button button-quiet">Download PDF</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function VehiclePage() {
  const { slug } = useParams();
  const vehicle = vehicles.find((v) => v.slug === slug);
  if (!vehicle) return <NotFound />;
  const other = vehicles.find((v) => v !== vehicle)!;
  const full = vehicle === deuterium;

  return (
    <>
      {vehicle.parts ? (
        <section aria-label={`${vehicle.name}, part by part`} className="bg-plate pb-[var(--section)]">
          <header className="wrap relative z-10 pt-[calc(var(--nav)+clamp(2.5rem,5vw,4rem))]">
            <h1 className="text-title">{vehicle.name}</h1>
            <p className="mt-3 text-lead">{vehicle.tagline}</p>
            <p className="mt-4 max-w-[23rem] text-muted">{vehicle.description}</p>
            {vehicle.modelNote && <p className="mt-4 max-w-[23rem] text-[0.9375rem] text-muted">{vehicle.modelNote}</p>}
          </header>
          <ExplodedVehicle parts={vehicle.parts} />
        </section>
      ) : (
        <>
          <PageIntro title={vehicle.name}>
            <p className="text-ink">{vehicle.tagline}</p>
            <p className="mt-3 text-body">{vehicle.description}</p>
          </PageIntro>
          <section aria-label={`${vehicle.name} systems`} className="wrap">
            <VehicleSystems vehicle={vehicle} priority />
          </section>
        </>
      )}

      {full && <Inside />}

      <section aria-labelledby="spec" className={cn("wrap grid-12 gap-y-12 pb-[var(--section)]", !full && "pt-[var(--section)]")}>
        <div className="col-span-full lg:col-span-5">
          <h2 id="spec" className="text-heading">Specification</h2>
          <div className="mt-8 space-y-4">
            {full && <Photo name={vehicle.photo} alt={vehicle.photoAlt} ratio="4 / 3" sizes="(width >= 64rem) 42vw, 100vw" />}
            <Clip {...vehicle.clip} />
          </div>
        </div>
        <SpecTable specs={vehicle.specs} className="col-span-full self-start border-b border-line lg:col-span-6 lg:col-start-7" />
      </section>

      {full && <Report />}

      <section aria-label="The other vehicle" className="wrap pb-[calc(var(--section)+2rem)] pt-[clamp(4rem,7vw,7rem)]">
        <Link to={`/vehicles/${other.slug}`} className="group grid-12 items-center gap-y-6">
          <Photo name={other.photo} alt="" ratio="3 / 2" sizes="(width >= 48rem) 33vw, 100vw" className="col-span-full md:col-span-4" />
          <span className="col-span-full md:col-span-7 md:col-start-6">
            <span className="block text-title">{other.name}</span>
            <span className="mt-4 flex items-center gap-2 text-lead text-muted">
              {other.tagline} <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            </span>
          </span>
        </Link>
      </section>
    </>
  );
}
