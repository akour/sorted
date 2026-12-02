import Link from "@/components/marketing/public-link";
import { SiteShell, Breadcrumbs, SectionLabel, CTA, JsonLd, organization, person } from "@/components/marketing/site-shell";
import { FOUNDER_ID } from "@/lib/public-entity";
import { SITE_URL } from "@/lib/marketing-content";
import { publicMetadata } from "@/lib/marketing-seo";

export const metadata = publicMetadata(
  "About Sorted — Built for Mobile Organic Growth",
  "Founded by Ahmed Akour in Jordan in September 2026, Sorted brings ASO, AEO, localization, and promotional planning into one mobile growth workspace.",
  "/about",
);

export default function AboutPage() {
  return <SiteShell>
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [organization, person, { "@type": "AboutPage", "@id": `${SITE_URL}/about#webpage`, url: `${SITE_URL}/about`, name: "About Sorted", description: "Sorted was founded by Ahmed Akour in Jordan in September 2026. It brings website SEO and AEO and mobile app and game ASO into one growth workspace.", about: [{ "@id": `${SITE_URL}/#organization` }, { "@id": FOUNDER_ID }], isPartOf: { "@id": `${SITE_URL}/#website` }, publisher: { "@id": `${SITE_URL}/#organization` }, inLanguage: "en" }] }} />
    <div className="m-container">
      <Breadcrumbs items={[{ name: "About" }]} />
      <header className="m-page-hero">
        <SectionLabel>A LITTLE MORE ORDER</SectionLabel>
        <h1>Good products deserve<br />a clearer path to discovery.</h1>
        <p>Sorted is being built around a simple idea: the research, the listing, the public product source, the translation, and the next event should all know about the same product.</p>
      </header>
      <div className="m-editorial-grid">
        <article className="m-prose">
          <h2 style={{ marginTop: 0 }}>From scattered work to a connected process.</h2>
          <p>Growing an app means making many small decisions. What should the listing say? Which locale comes next? What does a launch need? When that work lives in separate documents and tools, the product context gets lost.</p>
          <p>Sorted brings those decisions into a workspace for each mobile app or game. The initial focus is Google Play: listing optimization, answer engine optimization (AEO), localization, promotional content planning, and reviewing available performance information.</p>
          <p>Our AEO services help a team establish a trustworthy public product source, map factual answers and evidence, and create a reviewable implementation plan. We do not promise rankings, AI citations, or visibility in any specific answer engine.</p>
          <p>AI helps develop recommendations and drafts. People check the claims, edit the language, and decide what should be published. Useful context and clear review matter more to us than producing another pile of content.</p>
          <p>The product is in early access and continues to evolve. The <Link href="/integrations/google-play">Google Play integration page</Link> explains the current capabilities and limitations.</p>
        </article>
        <aside className="m-info-card">
          <SectionLabel>THE PEOPLE BEHIND THE PRODUCT</SectionLabel>
          <h2>Built by Ahmed Akour.</h2>
          <p>Founded in September 2026. Based in Jordan. Built for independent developers and mobile app and game teams.</p>
          <p>Ahmed Akour (Ahmed Abdel Majid Khaled Akour) also founded <a href="https://habibiapps.com/">Habibi Apps</a>, an independent mobile publisher and growth studio in Jordan. On Google Play, Habibi Apps is listed as Habibi @pps. He has spent more than 15 years on mobile products, app store optimization, answer engine optimization, generative engine optimization, game publishing, and LiveOps.</p>
          <nav className="m-profile-links" aria-label="Founder and Habibi Apps">
            <a className="m-text-link" href="https://habibiapps.com/ahmed-akour/" rel="me">Ahmed Akour ↗</a>
            <a className="m-text-link" href="https://habibiapps.com/about" rel="me">About Ahmed Akour ↗</a>
            <a className="m-text-link" href="https://www.linkedin.com/in/akour/" rel="me">LinkedIn ↗</a>
            <a className="m-text-link" href="https://github.com/akour" rel="me">GitHub ↗</a>
            <a className="m-text-link" href="https://play.google.com/store/apps/developer?id=Habibi+%40pps">Habibi @pps on Google Play ↗</a>
          </nav>
          <p>The product is called Sorted; you’ll find it at sort3d.space. We also use Sort3d when referring to the web address and brand online.</p>
          <Link className="m-text-link" href="/services/answer-engine-optimization">Explore AEO services ↗</Link>
          <Link className="m-text-link" href="/contact">Talk directly to the founder ↗</Link>
          <p style={{ marginTop: 28, marginBottom: 0 }}>Our working principles: accurate product claims, editable AI output, explicit publishing, and honest reporting about what the data can tell you.</p>
        </aside>
      </div>
    </div>
    <CTA />
  </SiteShell>;
}
