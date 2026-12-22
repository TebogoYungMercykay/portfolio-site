"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { contactIntents } from "@/data/profile";
import { CONTACT_INTENT_EVENT } from "@/components/ui/ContactIntentLink";
import type { ContactIntent } from "@/types";

type FormData = Record<"name" | "email" | "mobile_number" | "subject" | "message", string>;
type FormStatus = "idle" | "loading" | "success" | "error";

const initialFormData: FormData = { name: "", email: "", mobile_number: "", subject: "", message: "" };

/** Text the form filled in itself, as opposed to something the visitor wrote. */
const presetSubjects = new Set(Object.values(contactIntents).map((p) => p.subject));
const presetMessages = new Set(Object.values(contactIntents).map((p) => p.message));
const isPreset = (value: string, presets: Set<string>) => !value.trim() || presets.has(value);

const fields: { id: keyof FormData; type: string; label: string; placeholder: string; autoComplete: string }[] = [
  { id: "name", type: "text", label: "Full name", placeholder: "Jane Doe", autoComplete: "name" },
  { id: "email", type: "email", label: "Email address", placeholder: "jane@company.com", autoComplete: "email" },
  { id: "mobile_number", type: "tel", label: "Mobile number", placeholder: "0821234567", autoComplete: "tel" },
  { id: "subject", type: "text", label: "Subject", placeholder: "What is it about?", autoComplete: "off" },
];

function validate(data: FormData): string | null {
  const { name, email, mobile_number, subject, message } = data;
  if (!name || !email || !mobile_number || !subject || !message) return "All fields must be filled out.";
  if (!/^[a-zA-Z\s]+$/.test(name)) return "Name must contain only letters.";
  if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(email)) return "Please enter a valid email address.";
  if (!/^\d+$/.test(mobile_number)) return "Mobile number must contain only digits.";
  return null;
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [intent, setIntent] = useState<ContactIntent | null>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const timer = useRef<number>();

  const isDisabled = status === "loading" || status === "success";

  const applyIntent = (next: ContactIntent) => {
    const preset = contactIntents[next];
    setIntent(next);
    setFormData((prev) => ({
      ...prev,
      // Swap both for the new option's text, unless the visitor has written their own.
      subject: isPreset(prev.subject, presetSubjects) ? preset.subject : prev.subject,
      message: isPreset(prev.message, presetMessages) ? preset.message : prev.message,
    }));
  };

  useEffect(() => {
    const onIntent = (event: Event) => applyIntent((event as CustomEvent<ContactIntent>).detail);
    window.addEventListener(CONTACT_INTENT_EVENT, onIntent);
    return () => {
      window.removeEventListener(CONTACT_INTENT_EVENT, onIntent);
      window.clearTimeout(timer.current);
    };
  }, []);

  const resetLater = (ms: number, clearForm = false) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setStatus("idle");
      setMessage("");
      if (clearForm) {
        setFormData(initialFormData);
        setIntent(null);
      }
    }, ms);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const error = validate(formData);
    if (error) {
      setStatus("error");
      setMessage(error);
      resetLater(4000);
      return;
    }
    if (!formRef.current) return;

    setStatus("loading");
    setMessage("Sending…");
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setStatus("success");
      setMessage("Message sent. Thank you!");
      resetLater(5000, true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setMessage("Failed to send the message. Please try again, or email me directly.");
      resetLater(6000);
    }
  };

  const update = (id: keyof FormData, value: string) => setFormData((prev) => ({ ...prev, [id]: value }));

  return (
    <form ref={formRef} id="contact-form" onSubmit={handleSubmit} noValidate>
      <p className="eyebrow mb-3" id="intent-label">
        What is it about?
      </p>
      <div className="intent-row" role="group" aria-labelledby="intent-label">
        {(Object.keys(contactIntents) as ContactIntent[]).map((key) => (
          <button
            key={key}
            type="button"
            className="intent-chip"
            aria-pressed={intent === key}
            disabled={isDisabled}
            onClick={() => applyIntent(key)}
          >
            {contactIntents[key].label}
          </button>
        ))}
      </div>

      <div className="form-grid">
        {fields.map((field) => (
          <div key={field.id} className="field">
            <label htmlFor={field.id}>{field.label}</label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              inputMode={field.id === "mobile_number" ? "numeric" : undefined}
              required
              disabled={isDisabled}
              value={formData[field.id]}
              onChange={(e) => update(field.id, e.target.value)}
              className="input"
            />
          </div>
        ))}
        <div className="field full">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Tell me a little about it."
            required
            disabled={isDisabled}
            value={formData.message}
            onChange={(e) => update("message", e.target.value)}
            className="input"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={isDisabled}>
          {status === "loading" ? "Sending…" : status === "success" ? "Sent" : "Send message"}
          <i
            className={`bx ${status === "success" ? "bx-check" : status === "loading" ? "bx-loader-alt bx-spin" : "bx-send"}`}
            aria-hidden="true"
          />
        </button>
        <p
          className={`form-status${status === "error" ? " is-error" : status === "success" ? " is-success" : ""}`}
          role="status"
          aria-live="polite"
        >
          {status === "loading" ? "" : message}
        </p>
      </div>
    </form>
  );
}
