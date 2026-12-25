import type { ComponentType, CSSProperties } from "react";
import type { HairlineProps } from "@lucasmarkes/hairline/react";
import { cn } from "@/lib/utils";

interface LineFigureProps {
  /** A Hairline figure, e.g. `Patch` or `Terminal` from "@lucasmarkes/hairline/react". */
  figure: ComponentType<HairlineProps>;
  label: string;
  className?: string;
}

// Drawn in the page's own ink; plates are filled, so they must match the paper they sit on.
const ink = {
  "--hairline-plate": "var(--color-paper)",
  "--hairline-hi": "var(--color-accent)",
  "--hairline-edge": "#3c4347",
  "--hairline-mid": "#8b9396",
  "--hairline-lo": "#c9cecb",
  "--hairline-stroke": "1",
} as CSSProperties;

/** An isometric line drawing that answers the pointer. It holds still until someone reaches for it. */
export function LineFigure({ figure: Figure, label, className }: LineFigureProps) {
  return (
    <div style={ink} className={cn("w-full", className)}>
      <Figure theme="light" intensity={0.6} label={label} />
    </div>
  );
}
