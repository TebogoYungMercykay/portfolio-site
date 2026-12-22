import { CONTACT } from "@/lib/seo";

const items = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "Phone", value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phone}` },
  { label: "Based in", value: CONTACT.location.display },
];

export default function ContactInfo() {
  return (
    <dl className="contact-list">
      {items.map((item) => (
        <div key={item.label} className="contact-item">
          <dt>{item.label}</dt>
          <dd>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
