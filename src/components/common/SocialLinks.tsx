import { socialMediaData } from "@/data";

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`socials ${className}`.trim()}>
      {socialMediaData.map((social) => (
        <li key={social.name}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label={social.name}
            title={social.name}
          >
            <i className={`bx ${social.icon}`} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
