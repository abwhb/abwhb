import { ME, HELP } from "@/content";
import { SEO, SITE_URL } from "@/lib/site";

/** Structured data so Google understands who this page is about (Person + WebSite). */
export function JsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: ME.name,
    alternateName: [ME.handle, "abwhb"],
    url: SITE_URL,
    image: `${SITE_URL}/me.jpg`,
    jobTitle: "Co-founder & CTO",
    description: SEO.description,
    worksFor: { "@type": "Organization", name: "Big O Soft", alternateName: "Bigosoft", url: ME.site },
    address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
    email: `mailto:${ME.email}`,
    sameAs: [ME.instagram, ME.linkedin],
    knowsAbout: [...HELP.map((h) => h.title), "Software engineering", "Marketing", "Next.js", "React", "AI agents"],
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SEO.siteName, inLanguage: "en", publisher: { "@id": `${SITE_URL}/#person` } },
      {
        "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: SITE_URL, name: SEO.title,
        isPartOf: { "@id": `${SITE_URL}/#website` }, mainEntity: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: `${SITE_URL}/opengraph-image.jpg`,
      },
    ],
  };
  // "<" is escaped so the JSON can never close the script tag early.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
