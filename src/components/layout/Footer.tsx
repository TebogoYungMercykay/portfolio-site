import Link from "next/link";
import { CONTACT } from "@/lib/seo";
import CurrentYear from "@/components/ui/CurrentYear";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <p className="signature">Sello Selepe</p>
        <p className="fine">© <CurrentYear /> · Built with Next.js · Johannesburg, South Africa</p>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/#projects">Projects</Link>
          <Link href="/journey">Journey</Link>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </nav>
      </div>
    </footer>
  );
}
