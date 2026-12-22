"use client";

import { useEffect, useRef, useState } from "react";

export interface Bar {
  key: string;
  label: string;
  /** Used when the columns are too narrow for the full label. */
  shortLabel?: string;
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
/** Chart text is 16px mono; this is roughly one character's width. */
const CH = 9.8;
const LINE = 20;

/** Rounded top corners only; square at the baseline. */
function barPath(x: number, y: number, w: number, h: number, r = 4) {
  const radius = Math.min(r, h, w / 2);
  const base = y + h;
  return `M${x},${base}V${y + radius}Q${x},${y} ${x + radius},${y}H${x + w - radius}Q${x + w},${y} ${x + w},${y + radius}V${base}Z`;
}

function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > maxChars) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Single-series vertical bar chart in SVG. It is drawn at its real on-screen
 * width, so the text stays 16px on a phone as on a desktop; narrow columns
 * switch to short labels and keep only the peak value. Every bar is focusable
 * and shows a tooltip; values also appear as direct labels where asked.
 */
export default function BarChart({
  title,
  desc,
  bars,
  ticks,
  width: preferredWidth = 720,
  height: preferredHeight = 320,
  barWidth: preferredBar,
  spans = [],
}: BarChartProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(preferredWidth);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const hasSub = bars.some((b) => b.sub);
  const height = Math.round(Math.min(preferredHeight, Math.max(300, width * 0.62)) + (hasSub ? 20 : 0));
  const pad = { top: 48 + spans.length * 28, right: 12, bottom: hasSub ? 64 : 44, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = ticks[ticks.length - 1];
  const colW = plotW / bars.length;
  const narrow = colW < 46;
  const barWidth = Math.min(preferredBar, colW * 0.62);
  const peak = Math.max(...bars.map((b) => b.value));
  const y = (v: number) => pad.top + plotH - (v / max) * plotH;
  const baseline = pad.top + plotH;
  const titleId = `chart-${bars[0]?.key}-title`;
  const descId = `chart-${bars[0]?.key}-desc`;
  const maxChars = Math.max(12, Math.floor((width - 32) / CH));

  return (
    <div ref={boxRef} className="chart-box">
      <svg
        className="chart"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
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
            <text className="axis-label" x={pad.left - 10} y={y(tick) + 5} textAnchor="end">
              {tick >= 1000 ? `${tick / 1000}k` : tick}
            </text>
          </g>
        ))}

        {spans.map((span, i) => {
          const x1 = pad.left + span.from * colW + 4;
          const x2 = pad.left + (span.to + 1) * colW - 4;
          const ly = 26 + i * 28;
          const fitsFromStart = x1 + span.label.length * CH <= width;
          return (
            <g key={span.label} aria-hidden="true">
              <text
                className="span-label"
                x={fitsFromStart ? x1 : x2}
                y={ly - 7}
                textAnchor={fitsFromStart ? "start" : "end"}
              >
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
          const showValue = bar.showValue && (!narrow || bar.value === peak);
          const label = narrow && bar.shortLabel ? bar.shortLabel : bar.label;
          const isLast = i === bars.length - 1;
          const tipLines = wrap(bar.tip, maxChars);
          const tipW = Math.min(width - 8, Math.max(...tipLines.map((l) => l.length)) * CH + 24);
          const tipH = tipLines.length * LINE + 14;
          const tipX = Math.min(Math.max(4, cx - tipW / 2), width - tipW - 4);
          const tipY = Math.max(4, top - tipH - (bar.callout ? 52 : 30));
          return (
            <g key={bar.key} className="col" tabIndex={0} aria-label={`${bar.label}: ${fmt(bar.value)}. ${bar.tip}`}>
              <rect className="hit" x={cx - colW / 2 + 1} y={pad.top - 8} width={colW - 2} height={plotH + 8} />
              <path className={`bar${bar.warm ? " is-warm" : ""}`} d={barPath(cx - barWidth / 2, top, barWidth, h)} />
              {showValue && (
                <text className="value-label" x={cx} y={top - 10} textAnchor="middle">
                  {fmt(bar.value)}
                </text>
              )}
              {bar.callout && (
                <text className="callout" x={cx} y={top - 34} textAnchor="middle">
                  {bar.callout}
                </text>
              )}
              <text className="year-label" x={cx} y={baseline + 26} textAnchor="middle">
                {label}
              </text>
              {bar.sub && (
                <text
                  className="sub-label"
                  x={isLast ? cx + colW / 2 : cx}
                  y={baseline + 48}
                  textAnchor={isLast ? "end" : "middle"}
                >
                  {bar.sub}
                </text>
              )}
              <g className="tip" aria-hidden="true">
                <rect x={tipX} y={tipY} width={tipW} height={tipH} rx={8} />
                {tipLines.map((line, n) => (
                  <text key={n} x={tipX + tipW / 2} y={tipY + 22 + n * LINE} textAnchor="middle">
                    {line}
                  </text>
                ))}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
