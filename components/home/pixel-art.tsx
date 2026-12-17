// Draws character-per-pixel art as SVG: one path per tone, runs merged, edges kept hard.
const TONES: Record<string, string> = {
  "#": "var(--p-ink)",
  "%": "var(--p-fold)",
  "+": "var(--p-tone)",
  "-": "var(--p-shade)",
  ".": "var(--p-light)",
};

function toPath(rows: string[], tone: string) {
  let d = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== tone) continue;
      const start = x;
      while (row[x + 1] === tone) x++;
      d += `M${start} ${y}h${x - start + 1}v1H${start}z`;
    }
  });
  return d;
}

/** The empty pixels that touch the figure: a thin rim, so dark hair and cloth still show on a dark page. */
export function outlineOf(rows: string[]) {
  const at = (x: number, y: number) => (rows[y]?.[x] ?? " ") !== " ";
  const width = Math.max(...rows.map((r) => r.length));
  let d = "";
  for (let y = -1; y < rows.length; y++)
    for (let x = -1; x <= width; x++)
      if (!at(x, y) && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)))
        d += `M${x} ${y}h1v1h-1z`;
  return d;
}

export function PixelArt({
  rows,
  outline,
  className,
  children,
}: {
  rows: string[];
  outline?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const width = Math.max(...rows.map((r) => r.length));
  return (
    <svg
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden
    >
      {outline ? <path d={outlineOf(rows)} fill="var(--p-rim)" /> : null}
      {Object.entries(TONES).map(([tone, fill]) => (
        <path key={tone} d={toPath(rows, tone)} fill={fill} />
      ))}
      {children}
    </svg>
  );
}
