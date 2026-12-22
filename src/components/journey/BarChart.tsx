export interface Bar {
  key: string;
  label: string;
  sub?: string;
  value: number;
  warm?: boolean;
  showValue?: boolean;
  tip: string;
  callout?: string;
}

export interface Span {
  label: string;
  from: number; // bar index, inclusive
  to: number; // bar index, inclusive
  openEnd?: boolean;
}

interface BarChartProps {
  title: string;
  desc: string;
  bars: Bar[];
  ticks: number[];
  width?: number;
  height?: number;
  barWidth: number;
  spans?: Span[];
}

const fmt = (n: number) => n.toLocaleString("en-US");

/** Rounded top corners only; square at the baseline. */
function barPath(x: number, y: number, w: number, h: number, r = 4) {
  const radius = Math.min(r, h, w / 2);
  const base = y + h;
  return `M${x},${base}V${y + radius}Q${x},${y} ${x + radius},${y}H${x + w - radius}Q${x + w},${y} ${x + w},${y + radius}V${base}Z`;
}

/**
 * Single-series vertical bar chart in pure SVG. Every bar is focusable and shows
 * a CSS-only tooltip; values also appear as direct labels where asked.
 */
export default function BarChart({
  title,
  desc,
  bars,
  ticks,
  width = 720,
  height = 320,
  barWidth,
  spans = [],
}: BarChartProps) {
  const pad = { top: spans.length ? 40 + spans.length * 22 : 40, right: 12, bottom: 50, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = ticks[ticks.length - 1];
  const colW = plotW / bars.length;
  const y = (v: number) => pad.top + plotH - (v / max) * plotH;
  const baseline = pad.top + plotH;
  const titleId = `chart-${bars[0]?.key}-title`;
  const descId = `chart-${bars[0]?.key}-desc`;

  return (
    <svg
      className="chart"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>{desc}</desc>

      {ticks.map((tick) => (
        <g key={tick}>
          <line
            className={tick === 0 ? "baseline" : "grid-line"}
            x1={pad.left}
            x2={width - pad.right}
            y1={y(tick)}
            y2={y(tick)}
          />
          <text className="axis-label" x={pad.left - 10} y={y(tick) + 4} textAnchor="end">
            {tick >= 1000 ? `${tick / 1000}k` : tick}
          </text>
        </g>
      ))}

      {spans.map((span, i) => {
        const x1 = pad.left + span.from * colW + 4;
        const x2 = pad.left + (span.to + 1) * colW - 4;
        const ly = 18 + i * 22;
        return (
          <g key={span.label} aria-hidden="true">
            <text className="span-label" x={x1} y={ly - 5}>
              {span.label}
            </text>
            <line className="span-rule" x1={x1} x2={x2} y1={ly} y2={ly} />
            <line className="span-rule" x1={x1} x2={x1} y1={ly - 3} y2={ly + 3} />
            {span.openEnd ? (
              <path className="span-rule" d={`M${x2 - 5},${ly - 3}L${x2},${ly}L${x2 - 5},${ly + 3}`} fill="none" />
            ) : (
              <line className="span-rule" x1={x2} x2={x2} y1={ly - 3} y2={ly + 3} />
            )}
          </g>
        );
      })}

      {bars.map((bar, i) => {
        const cx = pad.left + colW * i + colW / 2;
        const top = y(bar.value);
        const h = Math.max(1, baseline - top);
        const tipW = Math.min(width - 8, bar.tip.length * 6.6 + 24);
        const tipX = Math.min(Math.max(4, cx - tipW / 2), width - tipW - 4);
        const tipY = Math.max(4, top - (bar.callout ? 76 : 58));
        return (
          <g key={bar.key} className="col" tabIndex={0} aria-label={`${bar.label}: ${fmt(bar.value)}. ${bar.tip}`}>
            <rect className="hit" x={cx - colW / 2 + 2} y={pad.top - 8} width={colW - 4} height={plotH + 8} />
            <path className={`bar${bar.warm ? " is-warm" : ""}`} d={barPath(cx - barWidth / 2, top, barWidth, h)} />
            {bar.showValue && (
              <text className="value-label" x={cx} y={top - 8} textAnchor="middle">
                {fmt(bar.value)}
              </text>
            )}
            {bar.callout && (
              <>
                <text className="callout" x={cx} y={top - 30} textAnchor="middle">
                  {bar.callout}
                </text>
              </>
            )}
            <text className="year-label" x={cx} y={baseline + 20} textAnchor="middle">
              {bar.label}
            </text>
            {bar.sub && (
              <text className="sub-label" x={cx} y={baseline + 34} textAnchor="middle">
                {bar.sub}
              </text>
            )}
            <g className="tip" aria-hidden="true">
              <rect x={tipX} y={tipY} width={tipW} height={26} rx={6} />
              <text x={tipX + tipW / 2} y={tipY + 17} textAnchor="middle">
                {bar.tip}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
