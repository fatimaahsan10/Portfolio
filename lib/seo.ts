import { content as c } from "@/data/content";
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: c.name,
  url: c.siteUrl,
  jobTitle: "Biomedical Engineer",
  email: c.contact.email,
  ...(c.contact.phone ? { telephone: c.contact.phone } : {}),
  sameAs: [c.contact.linkedin, c.contact.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: c.education.institution },
  knowsAbout: c.focus,
};
