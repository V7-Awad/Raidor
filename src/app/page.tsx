import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { headers } from "next/headers";
import { Treeline } from "@/components/ui/Treeline";
import { Figure } from "@/components/figure/Figure";
import { SurpriseMe } from "@/components/writeups/SurpriseMe";
import { FeaturedExhibit } from "@/components/writeups/FeaturedExhibit";
import { featuredCases } from "@/config/featured";

import { publishedPosts, getPost, readingTime } from "@/lib/posts";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata("/", siteConfig.name, siteConfig.tagline);

export default async function Home() {
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const featureSlug = featuredCases.find(slug => slug === requestHeaders.get("x-raider-feature")) ?? featuredCases[0];
  const featured = getPost(featureSlug);
  const notes = publishedPosts.filter(post => post !== featured);
  const jsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, url: siteConfig.url, description: siteConfig.tagline };

  return <>
    <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}/>
    <section className="dispatch">
      <header className="dispatch-mast"><Figure sizes="(max-width: 700px) 66px, 96px"/><div><h1>{siteConfig.name}</h1><p>{siteConfig.role}</p></div><Treeline/></header>
      {featured && <div className="dispatch-lead">
        <div><p className="dispatch-label">From the case files</p>
          <h2><Link prefetch={false} href={`/writeups/${featured.slug}`}>{featured.title}</Link></h2>
          <p>{featured.summary}</p>
          <Link className="dispatch-cta" href={`/writeups/${featured.slug}`}>Read the case file →</Link>
        </div>
        <FeaturedExhibit slug={featureSlug}/>
      </div>}
      <div className="section-head"><h2>Field notes</h2><Link prefetch={false} href="/writeups">Full archive →</Link></div>
      <div className="dispatch-notes">{notes.slice(0, 4).map(post => <article key={post.slug}>
        <small>{post.category} · {readingTime(post)} min read</small>
        <h3><Link prefetch={false} href={`/writeups/${post.slug}`}>{post.title}</Link></h3><p>{post.summary}</p>
      </article>)}</div>
      <nav className="dispatch-links" aria-label="Explore Raidor"><Link prefetch={false} href="/playbooks">Incident playbooks</Link><Link prefetch={false} href="/projects">Projects</Link><Link prefetch={false} href="/projects/ctf-field-notes">Inside the notebook</Link><Link prefetch={false} href="/themes">Themes</Link><Link prefetch={false} href="/about">About Raidor</Link><SurpriseMe slugs={publishedPosts.map(post => post.slug)}/></nav>
    </section>
  </>;
}
