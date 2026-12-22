import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  variant?: "primary" | "ghost" | "link";
  size?: "sm";
  icon?: string;
  iconEnd?: string;
  external?: boolean;
  children: ReactNode;
}

export default function ButtonLink({
  href,
  variant = "primary",
  size,
  icon,
  iconEnd,
  external,
  children,
}: ButtonLinkProps) {
  const className = `btn btn-${variant}${size ? ` btn-${size}` : ""}`;
  const content = (
    <>
      {icon && <i className={`bx ${icon}`} aria-hidden="true" />}
      {children}
      {iconEnd && <i className={`bx ${iconEnd}`} aria-hidden="true" />}
    </>
  );
  const isExternal = external ?? /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
