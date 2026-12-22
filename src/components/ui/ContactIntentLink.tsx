"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ContactIntent } from "@/types";

export const CONTACT_INTENT_EVENT = "contact:intent";

interface ContactIntentLinkProps {
  intent: ContactIntent;
  variant?: "primary" | "ghost" | "link";
  icon?: string;
  children: ReactNode;
}

/** Jumps to the contact form and preselects an intent (subject and message). */
export default function ContactIntentLink({ intent, variant = "ghost", icon, children }: ContactIntentLinkProps) {
  return (
    <Link
      href="/#contact"
      className={`btn btn-${variant}`}
      onClick={(event) => {
        const target = document.getElementById("contact");
        if (!target) return; // on another page: let the link navigate
        event.preventDefault();
        window.dispatchEvent(new CustomEvent<ContactIntent>(CONTACT_INTENT_EVENT, { detail: intent }));
        target.scrollIntoView({ block: "start" });
        history.replaceState(null, "", "#contact");
      }}
    >
      {icon && <i className={`bx ${icon}`} aria-hidden="true" />}
      {children}
    </Link>
  );
}
