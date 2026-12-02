import { SITE_URL } from "./marketing-content.ts";

/** Person id requested for Sorted. Habibi Apps currently also publishes https://habibiapps.com/#person. */
export const FOUNDER_ID = "https://habibiapps.com/about/#person";

/** Canonical Organization node published for Habibi Apps. */
export const HABIBI_APPS_ID = "https://habibiapps.com/#organization";

const founderLinkedIn = "https://www.linkedin.com/in/akour/";
const founderGitHub = "https://github.com/akour";
const founderAbout = "https://habibiapps.com/about";
const founderProfile = "https://habibiapps.com/ahmed-akour/";
const livePersonId = "https://habibiapps.com/#person";
const habibiAppsUrl = "https://habibiapps.com/";
const habibiPlay = "https://play.google.com/store/apps/developer?id=Habibi+%40pps";
const habibiLinkedIn = "https://www.linkedin.com/company/habibi-apps";
const sortedRepo = "https://github.com/akour/sorted";

export const founderProfiles = {
  linkedIn: founderLinkedIn,
  gitHub: founderGitHub,
  about: founderAbout,
  profile: founderProfile,
  habibiApps: habibiAppsUrl,
  play: habibiPlay,
  companyLinkedIn: habibiLinkedIn,
} as const;

/**
 * Habibi Apps is a distinct organization with the same founder.
 * Play and the company LinkedIn identify Habibi Apps, not Sorted.
 */
export const habibiApps = {
  "@type": "Organization",
  "@id": HABIBI_APPS_ID,
  name: "Habibi Apps",
  alternateName: ["Habibi @pps", "HabibiApps"],
  url: habibiAppsUrl,
  legalName: "Ahmed Akour for Online Marketing",
  email: "akour@habibiapps.com",
  founder: { "@id": FOUNDER_ID },
  sameAs: [habibiPlay, habibiLinkedIn],
};

export const person = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Ahmed Akour",
  alternateName: "Ahmed Abdel Majid Khaled Akour",
  url: founderProfile,
  jobTitle: "Founder",
  description: "Ahmed Akour founded Sorted and Habibi Apps. He is based in Jordan.",
  email: "akour@sort3d.space",
  knowsAbout: ["App store optimization", "Answer engine optimization", "Generative engine optimization", "Game publishing", "LiveOps", "App store listing localization"],
  knowsLanguage: ["en", "ar"],
  nationality: { "@type": "Country", name: "Jordan" },
  address: { "@type": "PostalAddress", addressCountry: "JO" },
  worksFor: { "@id": `${SITE_URL}/#organization` },
  affiliation: habibiApps,
  sameAs: [founderLinkedIn, founderGitHub, founderAbout, founderProfile, livePersonId],
};

export const founder = person;

export const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Sorted",
  alternateName: "Sort3d",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  description: "An organic growth workspace and service for website SEO and AEO and for mobile app and game ASO. Founded by Ahmed Akour, who also founded Habibi Apps.",
  knowsAbout: [
    "Website search engine optimization",
    "Google Play app store optimization",
    "Apple App Store listing drafts",
    "Answer engine optimization",
    "Generative engine optimization",
    "App store listing localization",
    "Mobile game promotional content",
  ],
  foundingDate: "2026-09",
  foundingLocation: { "@type": "Country", name: "Jordan" },
  address: { "@type": "PostalAddress", addressCountry: "JO" },
  founder: { "@id": FOUNDER_ID },
  email: "akour@sort3d.space",
  contactPoint: { "@type": "ContactPoint", contactType: "product and early access enquiries", email: "akour@sort3d.space", availableLanguage: ["English", "Arabic"] },
  sameAs: [habibiAppsUrl, founderLinkedIn, founderGitHub, sortedRepo],
};

/** Named on purpose. Each group allows the public site and keeps /api/ out. */
const answerEngineCrawlers = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "Google-Extended",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Applebot-Extended",
  "CCBot",
  "Amazonbot",
  "Bytespider",
  "meta-externalagent",
];

export function publicRobotsTxt() {
  const groups = ["*", ...answerEngineCrawlers]
    .map((agent) => `User-agent: ${agent}\nAllow: /\nDisallow: /api/`)
    .join("\n\n");
  return `# Public pages stay allowed for search and answer-engine crawlers.\n# ${SITE_URL}/llms.txt\n${groups}\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}
