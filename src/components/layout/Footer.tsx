import Link from "next/link";
import { CONTACT } from "@/lib/seo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <p className="signature">Sello Selepe</p>
        <p className="fine">© {year} · Built with Next.js · Johannesburg, South Africa</p>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/#projects">Projects</Link>
          <Link href="/journey">Journey</Link>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href="#top" aria-label="Back to top">
            Top <i className="bx bx-up-arrow-alt" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
