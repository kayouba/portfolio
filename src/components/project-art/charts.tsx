/**
 * Native, theme-aware SVG charts. Every chart also renders its values as a
 * visually hidden table so the numbers are available to screen readers.
 * Colours come from the project identity tokens (--color-p, --color-p2...).
 */

export type Bar = {
  label: string;
  value: number;
  display: string;
  /** muted bars read as "context", the rest in the project colour */
  muted?: boolean;
};

function DataTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: [string, string];
  rows: Bar[];
}) {
  return (
    <div className="sr-only">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{head[0]}</th>
            <th scope="col">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.display}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Vertical bars with value labels and an optional reference line. */
export function ColumnChart({
  bars,
  max,
  caption,
  head,
  threshold,
  height = 260,
}: {
  bars: Bar[];
  max: number;
  caption: string;
  head: [string, string];
  threshold?: { value: number; label: string };
  height?: number;
}) {
  const W = 640;
  const top = 28;
  const bottom = 34;
  const plotH = height - top - bottom;
  const gap = 18;
  const bw = (W - gap * (bars.length - 1)) / bars.length;
  const y = (v: number) => top + plotH - (v / max) * plotH;

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={caption}
      >
        <line
          x1="0"
          x2={W}
          y1={top + plotH}
          y2={top + plotH}
          className="stroke-rule"
          strokeWidth="1"
        />
        {bars.map((b, i) => {
          const x = i * (bw + gap);
          const h = Math.max((b.value / max) * plotH, b.value > 0 ? 2 : 0);
          return (
            <g key={b.label}>
              <rect
                x={x}
                y={top + plotH - h}
                width={bw}
                height={h}
                rx="3"
                className={b.muted ? "fill-p-line" : "fill-p"}
              />
              <text
                x={x + bw / 2}
                y={top + plotH - h - 9}
                textAnchor="middle"
                className="fill-ink stroke-bg font-mono text-[13px] font-medium tabular-nums"
                strokeWidth="5"
                paintOrder="stroke"
              >
                {b.display}
              </text>
              <text
                x={x + bw / 2}
                y={height - 10}
                textAnchor="middle"
                className="fill-sub font-mono text-[12px]"
              >
                {b.label}
              </text>
            </g>
          );
        })}
        {threshold && (
          <g>
            <line
              x1="0"
              x2={W}
              y1={y(threshold.value)}
              y2={y(threshold.value)}
              className="stroke-p2"
              strokeWidth="1.25"
              strokeDasharray="5 5"
            />
            <text
              x={4}
              y={y(threshold.value) - 8}
              textAnchor="start"
              className="fill-p2 stroke-bg font-mono text-[12px]"
              strokeWidth="5"
              paintOrder="stroke"
            >
              {threshold.label}
            </text>
          </g>
        )}
      </svg>
      <DataTable caption={caption} head={head} rows={bars} />
    </div>
  );
}

/** Horizontal comparison bars, used for "A vs B" rates. */
export function CompareBars({
  bars,
  max,
  caption,
  head,
}: {
  bars: Bar[];
  max: number;
  caption: string;
  head: [string, string];
}) {
  return (
    <div>
      <ul className="flex flex-col gap-5" aria-hidden="true">
        {bars.map((b) => (
          <li key={b.label}>
            <div className="flex items-baseline justify-between gap-4 text-[0.92rem]">
              <span className="text-ink">{b.label}</span>
              <span
                className={`font-mono font-semibold tabular-nums ${b.muted ? "text-sub" : "text-p"}`}
              >
                {b.display}
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-p-tint">
              <div
                className={`h-full rounded-full ${b.muted ? "bg-p-line" : "bg-p"}`}
                style={{ width: `${(b.value / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <DataTable caption={caption} head={head} rows={bars} />
    </div>
  );
}

/** One horizontal bar split into proportional segments (e.g. win / draw / loss). */
export function SplitBar({
  parts,
  caption,
  head,
}: {
  parts: Bar[];
  caption: string;
  head: [string, string];
}) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  return (
    <div>
      <div className="flex h-12 overflow-hidden rounded-lg" aria-hidden="true">
        {parts.map((p, i) => (
          <div
            key={p.label}
            className={`flex items-center justify-center font-mono text-[0.8rem] font-semibold ${
              i === 1 ? "bg-p-line text-ink" : "bg-p text-p-ink"
            } ${i > 0 ? "border-l-2 border-bg" : ""}`}
            style={{ width: `${(p.value / total) * 100}%` }}
          >
            {p.display}
          </div>
        ))}
      </div>
      <div className="mt-2 flex text-[0.82rem] text-sub" aria-hidden="true">
        {parts.map((p) => (
          <span
            key={p.label}
            className="text-center"
            style={{ width: `${(p.value / total) * 100}%` }}
          >
            {p.label}
          </span>
        ))}
      </div>
      <DataTable caption={caption} head={head} rows={parts} />
    </div>
  );
}
