import { Link, Navigate, useLocation } from "react-router-dom";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { cn } from "@/lib/utils";
import { deuterium, hydrogen, vehicles } from "@/data/vehicles";

/** The specifications both vehicles share, side by side. */
const compared = ["Mass", "Dimensions", "Power", "Compute", "Navigation"].map((label) => ({
  label,
  values: [deuterium, hydrogen].map((v) => v.specs.find((s) => s.label === label)!.value),
}));

export default function VehiclesPage() {
  const { hash } = useLocation();
  // Each vehicle was once a section of this page; links to those sections still arrive.
  if (hash === "#hydrogen") return <Navigate to="/vehicles/hydrogen" replace />;
  if (hash === "#deuterium") return <Navigate to="/vehicles/deuterium" replace />;
  if (hash) return <Navigate to={`/vehicles/deuterium${hash}`} replace />;

  return (
    <>
      <PageIntro title="Two vehicles, each built on the last.">
        <p>Hydrogen taught us how to build for water. Deuterium took those lessons and dropped the tether.</p>
      </PageIntro>

      <ul className="wrap grid-12 gap-y-14">
        {vehicles.map((v, i) => (
          <li key={v.slug} data-still className={cn("col-span-full", i === 0 ? "md:col-span-7" : "md:col-span-5 md:self-end")}>
            <Link to={`/vehicles/${v.slug}`} className="group block">
              <Photo name={v.photo} alt={v.photoAlt} ratio="4 / 3" sizes={i === 0 ? "(width >= 48rem) 58vw, 100vw" : "(width >= 48rem) 42vw, 100vw"} priority={i === 0} />
              <h2 className="mt-5 text-heading group-hover:text-accent">{v.name}</h2>
              <p className="mt-1 text-muted">{v.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="compare" className="wrap section pb-[calc(var(--section)+2rem)]">
        <h2 id="compare" className="text-heading">What changed</h2>
        <table className="mt-10 w-full max-md:block border-b border-line text-left md:mt-14">
          <thead className="max-md:block">
            <tr className="max-md:grid max-md:grid-cols-2">
              <td className="hidden md:table-cell" />
              {vehicles.map((v) => <th key={v.slug} scope="col" className="pb-4 pr-4 text-sub font-medium md:w-[37.5%]">{v.name}</th>)}
            </tr>
          </thead>
          <tbody className="max-md:block">
            {compared.map((row) => (
              <tr key={row.label} className="border-t border-line align-top max-md:grid max-md:grid-cols-2 max-md:py-4 md:table-row">
                <th scope="row" className="font-normal text-muted max-md:col-span-2 max-md:pb-1 md:py-4">{row.label}</th>
                {row.values.map((value, i) => <td key={i} className="data pr-4 md:py-4">{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
