import { config } from "./config";

export const siteUrl = config.contact.website.replace(/\/$/, "");
export const pagePaths = ["/", "/myworks"] as const;
export type PagePath = (typeof pagePaths)[number];

export function pageMetadata(path: PagePath) {
  const home = path === "/";
  const title = home
    ? "Charan B Portfolio | XR Developer in Tamil Nadu"
    : "Charan B | Unity XR, Computer Vision & AI Projects";
  const description = home
    ? "Explore Charan B’s XR development portfolio, including Unity VR training simulators, gesture-driven experiences and computer vision projects in Tamil Nadu, India."
    : "Browse Charan B’s projects, from VR knee surgery simulation and Aegis XR rehabilitation to Tanglish speech recognition and wearable gesture interfaces.";
  const url = siteUrl + path;
  const person = {
    "@type": "Person",
    "@id": siteUrl + "/#charan-b",
    name: "Charan B",
    jobTitle: config.developer.title,
    image: siteUrl + "/images/charan_about_color.webp",
    knowsAbout: ["Unity", "Virtual reality", "Computer vision", "C#"],
    url: siteUrl + "/",
    sameAs: [config.contact.github, config.contact.linkedin],
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@type": home ? "ProfilePage" : "CollectionPage",
    url, name: title, description,
    isPartOf: {
      "@type": "WebSite", "@id": siteUrl + "/#website",
      name: "Charan B Portfolio", url: siteUrl + "/",
    },
    ...(home ? {} : { author: person }),
    mainEntity: home ? person : {
      "@type": "ItemList",
      itemListElement: config.projects.map((project, index) => ({
        "@type": "ListItem", position: index + 1, name: project.title,
      })),
    },
  };
  return { title, description, url, structuredData };
}
