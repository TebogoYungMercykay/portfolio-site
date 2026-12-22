"use client";

import { useEffect, useState } from "react";

/** Sticky year navigation: a side rail on wide screens, a pill row below 1024px. */
export default function YearRail({ years, variant }: { years: number[]; variant: "rail" | "pills" }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const chapters = years.map((y) => document.getElementById(`y${y}`)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.id.slice(1)));
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    chapters.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [years]);

  return (
    <nav className={variant === "rail" ? "year-rail" : "year-pills"} aria-label="Years">
      {years.map((year) => (
        <a key={year} href={`#y${year}`} aria-current={active === year ? "location" : undefined}>
          {year}
        </a>
      ))}
    </nav>
  );
}
