import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { founder, founderProfiles, habibiApps, organization, publicRobotsTxt } from "../lib/public-entity.ts";

test("founder person uses the canonical Habibi Apps id, url, and profiles", () => {
  assert.equal(founder["@type"], "Person");
  assert.equal(founder["@id"], "https://habibiapps.com/about/#person");
  assert.equal(founder.url, founderProfiles.profile);
  assert.equal(founder.name, "Ahmed Akour");
  assert.equal(founder.alternateName, "Ahmed Abdel Majid Khaled Akour");
  for (const url of [founderProfiles.linkedIn, founderProfiles.gitHub, founderProfiles.about, founderProfiles.profile, "https://habibiapps.com/#person"]) {
    assert.equal(founder.sameAs.includes(url), true, url);
  }
  assert.equal(organization.founder["@id"], founder["@id"]);
  assert.equal(JSON.stringify({ organization, person: founder }).includes("https://habibiapps.com/about/#person"), true);
});

test("organization sameAs adds the relevant public profiles", () => {
  for (const url of [founderProfiles.habibiApps, founderProfiles.linkedIn, founderProfiles.gitHub, "https://github.com/akour/sorted"]) {
    assert.equal(organization.sameAs.includes(url), true, url);
  }
  assert.equal(habibiApps["@id"], "https://habibiapps.com/#organization");
  assert.equal(habibiApps.url, founderProfiles.habibiApps);
  assert.equal(habibiApps.legalName, "Ahmed Akour for Online Marketing");
  assert.deepEqual(habibiApps.alternateName, ["Habibi @pps", "HabibiApps"]);
  assert.deepEqual(habibiApps.sameAs, [founderProfiles.play, "https://www.linkedin.com/company/habibi-apps"]);
  assert.equal(founder.affiliation, habibiApps);
  assert.equal(habibiApps.founder["@id"], founder["@id"]);
  JSON.stringify(organization);
});

test("public copy and llms.txt name the founder and Habibi Apps with the verified links", () => {
  const about = readFileSync(new URL("../app/about/page.tsx", import.meta.url), "utf8");
  const footer = readFileSync(new URL("../components/marketing/site-shell.tsx", import.meta.url), "utf8");
  const llms = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
  for (const href of [founderProfiles.habibiApps, founderProfiles.about, founderProfiles.linkedIn, founderProfiles.gitHub, founderProfiles.play]) {
    assert.equal(about.includes(href), true, href);
  }
  assert.equal(about.includes("Ahmed Abdel Majid Khaled Akour"), true);
  assert.equal(about.includes("Habibi Apps"), true);
  for (const href of [founderProfiles.habibiApps, founderProfiles.linkedIn]) {
    assert.equal(footer.includes(href), true, href);
  }
  for (const href of [founderProfiles.about, founderProfiles.linkedIn, founderProfiles.gitHub, founderProfiles.habibiApps, founderProfiles.play, "https://www.linkedin.com/company/habibi-apps"]) {
    assert.equal(llms.includes(href), true, href);
  }
  assert.match(llms, /Ahmed Akour/);
  assert.match(llms, /Habibi Apps/);
  assert.match(llms, /Ahmed Akour for Online Marketing/);
});

test("robots.txt allows every named crawler and still excludes the API", () => {
  const robots = publicRobotsTxt();
  assert.match(robots, /User-agent: \*\nAllow: \/\nDisallow: \/api\//);
  for (const agent of ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "Google-Extended", "ClaudeBot", "PerplexityBot", "Applebot-Extended"]) {
    assert.match(robots, new RegExp(`User-agent: ${agent}\\nAllow: /\\nDisallow: /api/`));
  }
  assert.equal(robots.includes("Disallow: /\n"), false);
  assert.match(robots, /Sitemap: https:\/\/sort3d\.space\/sitemap\.xml/);
});
