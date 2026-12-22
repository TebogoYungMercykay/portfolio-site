import { Role } from "@/types";
import { SITE_URL, BRAND, SOCIAL, CONTACT, OG_IMAGE, STRUCTURED_DATA, LAST_UPDATED } from "@/lib/seo";
import { experience, projects } from "@/data";

/** An Organization node, with its city when the role has one. */
const org = (role: Role) => ({
  "@type": "Organization",
  name: role.company,
  ...(role.location && {
    address: { "@type": "PostalAddress", addressLocality: role.location, addressCountry: "ZA" },
  }),
});

interface JsonLdProps {
  pageName?: string;
  /** Path such as "/journey"; omit for the home page. */
  pageUrl?: string;
}

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export default function JsonLd({ pageName, pageUrl }: JsonLdProps) {
  const isHomepage = !pageUrl || pageUrl === "/";
  const resolvedPageUrl = isHomepage ? `${SITE_URL}/` : `${SITE_URL}${pageUrl}`;
  const resolvedPageName = pageName ?? BRAND.title;

  const paidRoles = experience.filter((role) => role.kind !== "freelance");
  const currentRole = experience.find((role) => role.current);

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: BRAND.name,
    givenName: "Sello",
    familyName: "Selepe",
    alternateName: BRAND.alternateNames,
    url: `${SITE_URL}/`,
    description: BRAND.description,
    jobTitle: STRUCTURED_DATA.person.jobTitle,
    ...(currentRole && { worksFor: org(currentRole) }),
    alumniOf: STRUCTURED_DATA.person.alumniOf.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.name,
      description: "honors" in edu ? `${edu.degree}, ${edu.honors}` : edu.degree,
    })),
    hasCredential: STRUCTURED_DATA.person.credentials.map((credential) => ({
      "@type": "EducationalOccupationalCredential",
      name: credential.name,
      credentialCategory: credential.category,
      recognizedBy: { "@type": "EducationalOrganization", name: credential.issuer },
    })),
    knowsAbout: STRUCTURED_DATA.person.knowsAbout,
    email: `mailto:${CONTACT.email}`,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: `${CONTACT.location.locality}, ${CONTACT.location.metro}`,
      addressRegion: CONTACT.location.region,
      postalCode: CONTACT.location.postalCode,
      addressCountry: CONTACT.location.country,
    },
    sameAs: [SOCIAL.linkedin, SOCIAL.github, SOCIAL.twitterUrl, SOCIAL.instagram],
  };

  const webSite = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BRAND.name,
    alternateName: BRAND.shortName,
    url: `${SITE_URL}/`,
    publisher: { "@id": PERSON_ID },
    inLanguage: "en",
  };

  const webPage = {
    "@type": isHomepage ? "ProfilePage" : "WebPage",
    "@id": `${resolvedPageUrl}#webpage`,
    name: resolvedPageName,
    url: resolvedPageUrl,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    ...(isHomepage && { mainEntity: { "@id": PERSON_ID }, dateCreated: "2023-07-28" }),
    dateModified: LAST_UPDATED,
    image: OG_IMAGE,
    breadcrumb: { "@id": `${resolvedPageUrl}#breadcrumb` },
    inLanguage: "en",
  };

  const breadcrumbList = {
    "@type": "BreadcrumbList",
    "@id": `${resolvedPageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...(isHomepage ? [] : [{ "@type": "ListItem", position: 2, name: resolvedPageName, item: resolvedPageUrl }]),
    ],
  };

  const roles = paidRoles.map((role) => ({
    "@type": "OrganizationRole",
    roleName: role.title,
    startDate: role.start,
    ...(role.end && { endDate: role.end }),
    description: role.bullets.join(" "),
    member: { "@id": PERSON_ID },
    memberOf: org(role),
  }));

  const projectList = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#projects`,
    name: `Selected work by ${BRAND.name}`,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": project.schemaType,
        name: project.title,
        description: project.description,
        url: project.liveLink ?? project.githubLink,
        ...(project.githubLink && { codeRepository: project.githubLink }),
        author: { "@id": PERSON_ID },
        dateCreated: String(project.year),
        keywords: project.tags.join(", "),
      },
    })),
  };

  // Only on the home page, so the FAQ is not duplicated across pages.
  const faqPage = isHomepage
    ? {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: STRUCTURED_DATA.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      webSite,
      webPage,
      breadcrumbList,
      ...(isHomepage ? [...roles, projectList] : []),
      ...(faqPage ? [faqPage] : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
