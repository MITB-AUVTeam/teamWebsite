import { cn } from "@/lib/utils";

interface FilterBarProps {
  label: string;
  options: { value: string; label: string; count: number }[];
  value: string;
  onChange: (value: string) => void;
}

/** Text filters on a shared hairline; the chosen one is underlined. Scrolls sideways on small screens. */
export function FilterBar({ label, options, value, onChange }: FilterBarProps) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar flex gap-7 overflow-x-auto border-b border-line">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn(
            "draw flex min-h-12 shrink-0 items-center gap-2 -outline-offset-2 [--line:2px]",
            o.value !== value && "text-muted hover:text-ink",
          )}
        >
          {o.label} <span className="data text-muted">{o.count}</span>
        </button>
      ))}
    </div>
  );
}
