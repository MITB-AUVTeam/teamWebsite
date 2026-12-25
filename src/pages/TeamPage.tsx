import { Hub, Patch, Terminal, Turntable } from "@lucasmarkes/hairline/react";
import { Link } from "react-router-dom";
import { PageIntro } from "@/components/PageIntro";
import { LineFigure } from "@/components/LineFigure";
import { portraitOf, team, type Member } from "@/data/team";
import { EMAIL } from "@/data/contact";

/**
 * Recruitment status. When applications open, set `open: true`, fill in `window`
 * (e.g. "1 to 20 August 2027") and put the form link in `applyHref`.
 */
const INTAKE: { open: boolean; window: string | null; applyHref: string | null } = {
  open: false,
  window: null,
  applyHref: null,
};

const subteams = [
  { name: "Mechanical", slug: "mechanical", figure: Turntable, work: "Hull and frame design in SolidWorks, Ansys simulation, pressure testing and 3D-printed parts." },
  { name: "Electrical", slug: "electrical", figure: Patch, work: "Power distribution boards, battery systems, sensor integration and in-house hydrophones." },
  { name: "Software", slug: "software", figure: Terminal, work: "ROS 2 autonomy, computer vision on the ZED cameras, localisation and path planning." },
  { name: "Management", slug: "management", figure: Hub, work: "Sponsorships, outreach, events, and keeping the team running." },
];

const initials = (name: string) => name.split(" ").filter((w) => !w.endsWith(".")).map((w) => w[0]).slice(0, 2).join("");

function Person({ member }: { member: Member }) {
  const links = [
    member.linkedin && { label: "LinkedIn", href: member.linkedin },
    member.github && { label: "GitHub", href: member.github },
    member.email && { label: "Email", href: `mailto:${member.email}` },
  ].filter((l) => !!l);

  return (
    <li>
      <div className="aspect-square overflow-hidden bg-plate">
        {member.photo ? (
          <img src={portraitOf(member)} alt={member.name} loading="lazy" decoding="async" width={560} height={560} className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden="true" className="flex h-full items-center justify-center text-heading font-medium text-muted">{initials(member.name)}</span>
        )}
      </div>
      <h3 className="mt-4 text-[1.1875rem] leading-snug tracking-[-0.01em]">{member.name}</h3>
      <p className="mt-0.5 leading-snug">{member.role}</p>
      <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{member.department}</p>
      {links.length > 0 && (
        <p className="mt-1 flex flex-wrap gap-x-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={`${member.name}, ${l.label}`}
              className="link min-h-11 text-[0.9375rem] font-normal"
            >
              {l.label}
            </a>
          ))}
        </p>
      )}
    </li>
  );
}

export default function TeamPage() {
  const applyHref = INTAKE.applyHref ?? `mailto:${EMAIL}?subject=${encodeURIComponent("Joining Team AUV")}`;

  return (
    <>
      <PageIntro title="The people behind the vehicles.">
        <p>A team of talented, and extremely fun, individuals working together to build amazing and sometimes functional robots.</p>
      </PageIntro>

      <div className="wrap">
        {team.map((group) => (
          <section key={group.slug} id={group.slug} aria-labelledby={`${group.slug}-title`} className="grid-12 gap-y-8 border-t border-line pb-16 pt-8 md:pb-24">
            <h2 id={`${group.slug}-title`} className="col-span-full text-sub md:col-span-3">{group.title}</h2>
            {group.members.length ? (
              <ul className="col-span-full grid grid-cols-2 gap-x-[clamp(1rem,2vw,2rem)] gap-y-12 md:col-span-9 lg:grid-cols-3">
                {group.members.map((m) => <Person key={m.name} member={m} />)}
              </ul>
            ) : (
              <p className="col-span-full max-w-xl text-lead text-muted md:col-span-9">
                This group is still forming. If you would like to explore new ideas for underwater robotics, <a href="#join" className="link py-0">there is room for you</a>.
              </p>
            )}
          </section>
        ))}
      </div>

      <section id="join" aria-labelledby="join-title" className="wrap border-t border-line section">
        <div className="grid-12 items-end gap-y-6">
          <h2 id="join-title" className="col-span-full text-heading md:col-span-6">Join the crew</h2>
          <p className="col-span-full max-w-xl text-muted md:col-span-6 lg:col-span-5 lg:col-start-8">
            We build our vehicles in-house, hull to code, across four sub-teams.{" "}
            {INTAKE.open
              ? `Applications are open${INTAKE.window ? `, ${INTAKE.window}` : ""}.`
              : "Applications are closed for now. Register your interest and we will write to you when the next intake is announced."}
          </p>
        </div>

        {/* Each sub-team's work as a line drawing that answers the pointer. Neighbouring tiles share one rule. */}
        <ul className="mt-12 grid border-l border-t border-line sm:grid-cols-2 md:mt-16 xl:grid-cols-4">
          {subteams.map((t) => (
            <li key={t.slug} className="border-b border-r border-line">
              <a href={`#${t.slug}`} className="flex h-full flex-col p-6 transition-colors duration-200 hover:text-accent md:p-8">
                <LineFigure figure={t.figure} label={`${t.name} sub-team`} className="mx-auto mb-6 max-w-[15rem]" />
                <h3 className="text-sub">{t.name}</h3>
                <p className="mt-2 text-muted">{t.work}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={applyHref} className="button">{INTAKE.open ? "Apply now" : "Register your interest"}</a>
          <Link to="/contact#contact-form" className="button button-quiet">Ask a question</Link>
        </div>
      </section>
    </>
  );
}
