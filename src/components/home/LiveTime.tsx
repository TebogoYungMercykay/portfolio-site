"use client";

import { useSyncExternalStore } from "react";

/** Re-render once a second; the snapshot only changes when the minute does. */
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

const now = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

/** The visitor's local time (HH:MM) as an SVG readout in the hero art. */
export default function LiveTime(props: { x: number; y: number }) {
  const time = useSyncExternalStore(subscribe, now, () => "--:--");
  return (
    <text className="tx acc" x={props.x} y={props.y} textAnchor="end" style={{ fontSize: 26 }}>
      {time}
    </text>
  );
}
