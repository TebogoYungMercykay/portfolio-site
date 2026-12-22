"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const NAV = [
  { id: "about", href: "/#about", label: "About" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "projects", href: "/#projects", label: "Projects" },
  { id: "journey", href: "/journey", label: "Journey" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

const HOME_SECTIONS = ["about", "experience", "projects", "contact"];

export default function Header() {
  const pathname = usePathname();
  const onJourney = pathname?.startsWith("/journey");
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset per-route state when the route changes (during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setActiveId(null);
  }

  // Close the menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On the home page, follow the section in the middle band of the viewport.
  useEffect(() => {
    if (onJourney) return;
    const sections = ["home", ...HOME_SECTIONS]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveId(HOME_SECTIONS.includes(id) ? id : null);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onJourney]);

  const active = onJourney ? "journey" : activeId;
  const current = (id: string) =>
    active === id ? (id === "journey" ? ("page" as const) : ("location" as const)) : undefined;

  const links = NAV.map((item) => (
    <Link key={item.id} href={item.href} aria-current={current(item.id)} onClick={() => setOpen(false)}>
      {item.label}
    </Link>
  ));

  return (
    <header className={`site-header${stuck || open ? " is-stuck" : ""}`}>
      <div className="container site-header-inner">
        <Link href="/" className="brand" aria-label="Sello Selepe, home">
          <span>&lt;</span>TebogoYungMercykay<span>/&gt;</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {links}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <i className={`bx ${open ? "bx-x" : "bx-menu"}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="mobile-sheet" aria-label="Main">
          {links}
        </nav>
      )}
    </header>
  );
}
