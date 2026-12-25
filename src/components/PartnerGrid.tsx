import { partners } from "@/data/partners";

/** Hairline grid of partner logos, each in its own colours. Neighbouring cells share one rule. */
export function PartnerGrid() {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-line md:grid-cols-3">
      {partners.map((p) => (
        <li key={p.name} className="border-b border-r border-line last:odd:col-span-2 md:last:odd:col-span-1">
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.name} (opens in a new tab)`}
            className="flex h-36 items-center justify-center p-8 transition-colors duration-200 hover:bg-plate md:h-44"
          >
            <img src={p.logo} alt="" loading="lazy" className={`${p.logoClass} object-contain`} />
          </a>
        </li>
      ))}
    </ul>
  );
}
