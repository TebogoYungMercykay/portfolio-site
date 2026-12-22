import Image from "next/image";
import type { CSSProperties } from "react";
import { hero, profile } from "@/data";
import ContactIntentLink from "@/components/ui/ContactIntentLink";
import SocialLinks from "@/components/common/SocialLinks";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title rise" style={delay(0)}>
            <span className="hero-greeting">{hero.greeting}</span>
            <span className="hero-name">
              I&apos;m <span className="text-ink">{profile.name}</span>
            </span>
            <span className="sr-only">, {hero.role}</span>
          </h1>
          <p className="hero-role rise" style={delay(100)} aria-hidden="true">
            <span className="hero-role-text">{hero.role}</span>
          </p>
          <p className="lede rise" style={delay(180)}>
            {hero.lede}
          </p>
          <div className="hero-actions rise" style={delay(260)}>
            <ContactIntentLink intent="cv" variant="primary">
              Get Resume
            </ContactIntentLink>
            <ContactIntentLink intent="general" variant="ghost">
              Let&apos;s Talk
            </ContactIntentLink>
          </div>
          <div className="rise" style={delay(340)}>
            <SocialLinks />
          </div>
        </div>

        <div className="hero-art-wrap">
          <figure className="hero-art">
            <Image
              src={profile.heroArt}
              alt="Minimalist illustration of Batman in shadow, lit from the upper right"
              width={900}
              height={1296}
              priority
              sizes="(max-width: 860px) 320px, 440px"
            />
          </figure>
          <p className="signature signature-ruled">{profile.name}</p>
        </div>
      </div>
    </section>
  );
}
