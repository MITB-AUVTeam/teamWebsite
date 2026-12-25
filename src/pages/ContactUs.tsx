import { useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { EMAIL, EMAIL_ALT, PHONES, SOCIALS, WORKSHOP } from "@/data/contact";

const link = "inline-block py-1 transition-colors duration-200 hover:text-accent";

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
      <dt className="py-1 text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function ContactPage() {
  // Google's map, and its trackers, load only for visitors who ask for it.
  const [map, setMap] = useState(false);

  return (
    <>
      <PageIntro title="Let's talk.">
        <p>About sponsoring our work, collaborating, or hosting an outreach session at your school or organisation.</p>
      </PageIntro>

      <section className="wrap grid-12 gap-y-20 pb-[var(--section)] pt-4">
        <div id="contact-form" className="col-span-full lg:col-span-6">
          <ContactForm />
        </div>

        <div className="col-span-full lg:col-span-5 lg:col-start-8">
          <h2 className="text-heading">Reach us directly</h2>
          <dl className="mt-10 border-b border-line">
            <Detail label="Email">
              <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a>
              <br />
              <a href={`mailto:${EMAIL_ALT}`} className={link}>{EMAIL_ALT}</a>
            </Detail>
            <Detail label="Phone">
              {PHONES.map((p) => (
                <p key={p.href}>
                  <a href={p.href} className={link}>{p.display}</a> <span className="text-muted">{p.name}</span>
                </p>
              ))}
            </Detail>
            <Detail label="Workshop">
              <address className="py-1 not-italic">{WORKSHOP.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              <a href={WORKSHOP.map} target="_blank" rel="noopener noreferrer" className="link">
                Open in Maps <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </Detail>
            <Detail label="Follow">
              <ul className="flex flex-wrap gap-x-6">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </Detail>
          </dl>
          {map ? (
            <iframe
              title="Team AUV workshop location"
              src="https://www.google.com/maps?q=13.1251035,77.5906235&z=17&output=embed"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-8 aspect-[4/3] w-full border-0 bg-plate"
            />
          ) : (
            <button type="button" onClick={() => setMap(true)} className="button button-quiet mt-8">Show the map here</button>
          )}
        </div>
      </section>
    </>
  );
}
