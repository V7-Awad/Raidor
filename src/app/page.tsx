import Link from "next/link";
import { headers } from "next/headers";
import { Treeline } from "@/components/ui/Treeline";
import { Figure } from "@/components/figure/Figure";
import { SurpriseMe } from "@/components/writeups/SurpriseMe";
import { ClockExhibit } from "@/components/writeups/ClockExhibit";
import { featuredCases } from "@/config/featured";
import { PopulationLens, RecoveryReplay } from "@/components/writeups/EvidenceExhibits";
import { posts, getPost, readingTime } from "@/lib/posts";
import { siteConfig } from "@/config/site";

export default async function Home() {
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const featured = getPost(requestHeaders.get("x-raider-feature") ?? featuredCases[0]);
  const notes = posts.filter(post => !post.tags.includes("sample") && post !== featured);
  const jsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, url: siteConfig.url, description: siteConfig.tagline };

  return <>
    <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}/>
    <section className="dispatch">
      <header className="dispatch-mast"><Figure/><div><h1>{siteConfig.name}</h1><p>{siteConfig.role}</p></div><Treeline/></header>
      {featured && <div className="dispatch-lead">
        <div><p className="dispatch-label">Featured investigation</p>
          <h2><Link href={`/writeups/${featured.slug}`}>{featured.title}</Link></h2>
          <p>{featured.summary}</p>
          <Link className="dispatch-cta" href={`/writeups/${featured.slug}`}>Read the case file →</Link>
        </div>
        {featured.slug === "the-backup-that-passed" ? <RecoveryReplay/> : featured.slug === "the-missing-two-hours" ? <ClockExhibit/> : <PopulationLens/>}
      </div>}
      <div className="section-head"><h2>Field notes</h2><Link href="/writeups">Full archive →</Link></div>
      <div className="dispatch-notes">{notes.slice(0, 4).map(post => <article key={post.slug}>
        <small>{post.category} · {readingTime(post)} min read</small>
        <h3><Link href={`/writeups/${post.slug}`}>{post.title}</Link></h3><p>{post.summary}</p>
      </article>)}</div>
      <nav className="dispatch-links" aria-label="Explore Raider"><Link href="/playbooks">Incident playbooks</Link><Link href="/writeups?tag=sample">Lab templates</Link><Link href="/projects/ctf-field-notes">Inside the notebook</Link><Link href="/about">About Raider</Link><SurpriseMe slugs={posts.map(post => post.slug)}/></nav>
    </section>
  </>;
}
