import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Photo } from "@/components/Photo";
import { PartnerWall } from "@/components/PartnerWall";
import { PhotoRows, type PhotoRow } from "@/components/PhotoRows";
import { EMAIL } from "@/data/contact";

/** The kinds of support a season needs. Not all of it ends up on the vehicle. */
const support: PhotoRow[] = [
  { slug: "hardware", name: "Hardware and fabrication", summary: "Components, circuit boards, machining and finished parts for the vehicle.", photo: "hull-inside", alt: "Looking down into Deuterium's open aluminium hull" },
  { slug: "software", name: "Software and tools", summary: "Licences for design, simulation and analysis.", photo: "robosub-laptops", alt: "Team members working on laptops under a canopy at RoboSub" },
  { slug: "travel", name: "Travel and shipping", summary: "Flights for the team, freight for the vehicle, and a place to stay near the competition.", photo: "departure", alt: "Seven team members at the airport with the vehicle’s luggage" },
  { slug: "funding", name: "Funding and mentorship", summary: "Entry fees, critical parts, workshop space and advice from people who have done it before.", photo: "robosub-talk", alt: "A team member talking with people from other teams at RoboSub" },
].map((s) => ({ ...s, to: "/contact#contact-form" }));

const reasons = [
  { title: "Meet engineers early", body: "Our members design and build complete vehicles in-house, across mechanics, electronics and software." },
  { title: "See your product proven underwater", body: "Partner hardware and software runs on the vehicle itself, from simulation and CAD to the microcontroller and pressure hull." },
  { title: "Join us on the international stage", body: "We competed at the international RoboSub competition in California in July 2026, and RoboSub 2027 is next." },
];

// ---------------------------------------------------------------------------
// PARTNERSHIP TIERS: edit freely. These benefits are a starting draft; the team
// should confirm each one (and add/remove tiers) before pitching. Keep this
// free of prices; amounts are discussed on a call / in the sponsorship deck.
// ---------------------------------------------------------------------------
const tiers = [
  {
    name: "Surface",
    depth: "0–200 m",
    tagline: "For companies supporting us with components, tools or services in kind.",
    benefits: ["Logo on the Sponsors page of this website", "Thank-you on our social channels", "Mention in our technical report acknowledgements"],
  },
  {
    name: "Midwater",
    depth: "200–1000 m",
    tagline: "For partners backing a subsystem, from electronics to fabrication.",
    includes: "Surface",
    benefits: ["Logo on the team jerseys", "Dedicated spotlight post on social media", "Progress updates on the subsystem you support"],
  },
  {
    name: "Abyssal",
    depth: "1000–6000 m",
    tagline: "For partners invested in the full vehicle and our competition season.",
    includes: "Midwater",
    benefits: ["Logo on the vehicle hull", "Featured logo on the home page", "A workshop or tech talk with the team on campus"],
  },
  {
    name: "Hadal",
    depth: "6000 m +",
    tagline: "Our principal partners, with the closest working relationship.",
    includes: "Abyssal",
    benefits: ["Primary logo on vehicle, jerseys and website", "Recruiting access: résumé book and hiring sessions", "A co-hosted hackathon or event with the team"],
  },
];

// Sponsorship deck: there is no PDF yet, so the request goes out by email.
// When a deck exists, drop it in /public and point DECK_HREF at it.
const DECK_HREF = `mailto:${EMAIL}?subject=Sponsorship%20deck%20request`;

export default function SponsorsPage() {
  return (
    <>
      <section className="pt-[var(--nav)]">
        <div className="wrap grid-12 items-end gap-y-6 pb-10 pt-[clamp(2.5rem,4.5vw,4rem)]">
          <h1 className="col-span-full text-title md:col-span-7">The partners behind every dive.</h1>
          <div className="col-span-full max-w-md md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p className="text-lead text-muted">These companies, and our institute, help a student team design, build and compete.</p>
          </div>
        </div>
        <PartnerWall openHref="#support" />
      </section>

      <section id="support" aria-labelledby="support-title" className="wrap section">
        <h2 id="support-title" className="max-w-[18ch] text-heading">Not every sponsor ends up on the robot</h2>
        <PhotoRows rows={support} />
      </section>

      <section aria-labelledby="why" className="on-dark bg-deep text-paper">
        <div className="wrap section grid-12 items-end gap-y-14">
          <Photo
            name="robosub-poolside"
            alt="Team members at the edge of the RoboSub pool, sponsor logos on the backs of their jerseys"
            ratio="4 / 3"
            sizes="(width >= 64rem) 58vw, 100vw"
            className="col-span-full bg-deep-line lg:col-span-7"
          />
          <div className="col-span-full lg:col-span-4 lg:col-start-9">
            <h2 id="why" className="text-heading">A young team, already in the water</h2>
            <ul className="mt-10">
              {reasons.map((r) => (
                <li key={r.title} className="border-t border-deep-line py-5">
                  <h3 className="text-sub">{r.title}</h3>
                  <p className="mt-1 text-deep-muted">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="tiers" className="wrap pb-[calc(var(--section)+2rem)] pt-[var(--section)]">
        <div className="grid-12 items-end gap-y-6">
          <h2 id="tiers" className="col-span-full text-heading md:col-span-6">Choose how deep you dive in</h2>
          <p className="col-span-full max-w-xl text-muted md:col-span-6 lg:col-span-5 lg:col-start-8">
            Every partnership is shaped together. These tiers are a starting point; tell us what matters to you.
          </p>
        </div>
        <ul className="mt-12 grid border-l border-t border-line sm:grid-cols-2 md:mt-16 xl:grid-cols-4">
          {tiers.map((t) => (
            <li key={t.name} className="border-b border-r border-line p-6 md:p-8">
              <p className="data text-muted">{t.depth}</p>
              <h3 className="mt-2 text-sub">{t.name}</h3>
              <p className="mt-2 text-muted xl:min-h-[5.25rem]">{t.tagline}</p>
              <ul className="mt-6 space-y-3 text-[0.9375rem] leading-normal">
                {t.includes && <li>Everything in {t.includes}, plus:</li>}
                {t.benefits.map((b) => (
                  <li key={b} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={DECK_HREF} className="button">Request the sponsorship deck</a>
          <Link to="/contact#contact-form" className="button button-quiet">Talk to us</Link>
        </div>
      </section>
    </>
  );
}
