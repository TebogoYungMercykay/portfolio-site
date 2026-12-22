"use client";

import { useEffect, useRef } from "react";

const COLS = 30;
const ROWS = 30;

/**
 * The 30×30 hover grid. It sits behind all content, so CSS :hover would only
 * fire in the gaps; one pointermove listener lights the cell under the mouse
 * instead. As before, a cell is lit while the pointer is over it and fades over
 * 2s (CSS) once the pointer leaves. Cells skipped by a fast move flash too, so
 * the trail stays continuous.
 */
export default function BackgroundAnimation() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cells: HTMLDivElement[] = [];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < COLS * ROWS; i++) {
      const cell = document.createElement("div");
      cell.className = "grid-cell";
      cells.push(cell);
      fragment.appendChild(cell);
    }
    grid.appendChild(fragment);

    const cellAt = (col: number, row: number) =>
      col < 0 || row < 0 || col >= COLS || row >= ROWS ? null : cells[row * COLS + col];

    let current: { col: number; row: number; cell: HTMLDivElement } | null = null;

    const release = (cell: HTMLDivElement | null) => {
      // Let the lit state paint first, then start the 2s fade.
      if (cell) requestAnimationFrame(() => cell.classList.remove("is-lit"));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const col = Math.floor(event.clientX / (window.innerWidth / COLS));
      const row = Math.floor(event.clientY / (window.innerHeight / ROWS));
      if (current && current.col === col && current.row === row) return;

      if (current) {
        const steps = Math.max(Math.abs(col - current.col), Math.abs(row - current.row));
        for (let s = 1; s < steps; s++) {
          const between = cellAt(
            Math.round(current.col + ((col - current.col) * s) / steps),
            Math.round(current.row + ((row - current.row) * s) / steps)
          );
          between?.classList.add("is-lit");
          release(between);
        }
        release(current.cell);
      }

      const cell = cellAt(col, row);
      if (!cell) {
        current = null;
        return;
      }
      cell.classList.add("is-lit");
      current = { col, row, cell };
    };

    const onLeave = () => {
      if (current) release(current.cell);
      current = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cells.forEach((cell) => cell.remove());
    };
  }, []);

  return <div ref={gridRef} className="backdrop-grid" />;
}
