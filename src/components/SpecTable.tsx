import { cn } from "@/lib/utils";

export interface Spec {
  label: string;
  value: string;
}

/** Hairline-ruled specification list. Values are measurements and part names, so they are set in mono. */
export function SpecTable({ specs, columns = 1, className }: { specs: Spec[]; columns?: 1 | 2; className?: string }) {
  return (
    <dl className={cn("grid gap-x-[clamp(1rem,4vw,4rem)]", columns === 2 && "lg:grid-cols-2", className)}>
      {specs.map((s) => (
        <div key={s.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-t border-line py-4">
          <dt className="text-[0.9375rem] leading-normal text-muted">{s.label}</dt>
          <dd className="data">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
