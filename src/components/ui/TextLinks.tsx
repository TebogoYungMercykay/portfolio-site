import { LinkItem } from "@/types";

/** Inline text links with an external arrow; used instead of buttons inside lists and cards. */
export default function TextLinks({ links, context }: { links: LinkItem[]; context: string }) {
  if (links.length === 0) return null;
  return (
    <p className="text-links">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
          <span aria-hidden="true"> ↗</span>
          <span className="sr-only"> for {context} (opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}
