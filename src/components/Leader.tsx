export interface Target {
  /** The point on the picture, in percent of its width and height. */
  x: number;
  y: number;
  /** Where the line leaves its row to reach the point, in percent of the width. Without it the line runs straight. */
  knee?: number;
}

/** The last stretch of a label's line: from its row, at the knee, to the part. Sits inside the picture. */
export function Leader({ x, y, knee, row, ratio }: Target & { row: number; ratio: number }) {
  if (knee === undefined) return null;
  const [dx, dy] = [x - knee, (y - row) * ratio]; // both in percent of the width
  return (
    <i
      data-leader
      aria-hidden="true"
      className="absolute hidden h-px origin-left bg-ink xl:block"
      style={{ left: `${knee}%`, top: `${row}%`, width: `${Math.hypot(dx, dy)}%`, transform: `rotate(${Math.atan2(dy, dx)}rad)` }}
    />
  );
}
