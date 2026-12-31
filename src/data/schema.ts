import { profile, jobs, skills, projects, education } from "./profile";

export function personSchema(site: URL, image: string) {
  const url = site.href;
  const id = `${url}#michel`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${url}#website`, url, name: profile.name, inLanguage: "en", publisher: { "@id": id } },
      { "@type": "ProfilePage", "@id": `${url}#page`, url, name: `${profile.name}, ${profile.title}`, inLanguage: "en", isPartOf: { "@id": `${url}#website` }, mainEntity: { "@id": id } },
      {
        "@type": "Person",
        "@id": id,
        name: profile.name,
        givenName: profile.givenName,
        familyName: profile.familyName,
        url,
        image,
        email: `mailto:${profile.email}`,
        jobTitle: profile.title,
        description: profile.summary,
        address: { "@type": "PostalAddress", addressLocality: profile.city, addressRegion: profile.region, addressCountry: "US" },
        worksFor: { "@type": "Organization", name: jobs[0].company },
        affiliation: { "@type": "CollegeOrUniversity", name: education[0].school },
        hasOccupation: { "@type": "Occupation", name: "Senior Software Engineer", occupationLocation: { "@type": "City", name: "Miami" }, skills: skills.flatMap((s) => s.items).join(", ") },
        knowsAbout: ["CRM development", "Workflow automation", ...skills.flatMap((s) => s.items)],
        knowsLanguage: [{ "@type": "Language", name: "English", alternateName: "en" }, { "@type": "Language", name: "Spanish", alternateName: "es" }],
        sameAs: [profile.linkedin, profile.github],
        ...(profile.available && { seeks: { "@type": "Demand", name: "Software engineering role. Available for hire." } }),
      },
      {
        "@type": "ItemList",
        name: `Projects by ${profile.name}`,
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name: p.name, description: p.text, keywords: p.stack.join(", "), contributor: { "@id": id }, ...((p.live ?? p.code) && { url: p.live ?? p.code }) },
        })),
      },
    ],
  };
}
