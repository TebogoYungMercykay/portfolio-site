import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import SocialLinks from "@/components/common/SocialLinks";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <SectionHead
            id="contact-title"
            index="05"
            eyebrow="Contact"
            title="Let's talk"
            lede="Open to collaboration, freelance projects and a good conversation about software. The form goes straight to my inbox."
          />
        </Reveal>
        <div className="contact-grid">
          <Reveal className="grid gap-8">
            <ContactInfo />
            <SocialLinks />
          </Reveal>
          <Reveal className="card card-term" delay={80}>
            <div className="term-bar" aria-hidden="true">
              <span className="term-dots">
                <i />
                <i />
                <i />
              </span>
              <span>
                <span className="term-prompt">~/contact $</span> new-message
                <span className="term-caret" />
              </span>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
