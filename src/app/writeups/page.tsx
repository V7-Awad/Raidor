import { pageMetadata } from "@/lib/page-metadata";
import { Treeline } from "@/components/ui/Treeline";
import { Suspense } from "react";
import { Archive } from "@/components/writeups/Archive";
import { SurpriseMe } from "@/components/writeups/SurpriseMe";
import { posts, publishedPosts } from "@/lib/posts";
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ tag?: string | string[]; templates?: string }> }) {
  const { tag, templates } = await searchParams;
  const query = new URLSearchParams();
  if (typeof tag === "string" && posts.some(post => post.tags.includes(tag))) query.set("tag", tag);
  if (templates === "1" && tag !== "sample") query.set("templates", "1");
  const path = query.size ? `/writeups?${query}` : "/writeups";
  return {
    ...pageMetadata(path, "Write-ups", "Technical write-ups, research notes, and lab reports."),
    ...(tag === "sample" || templates === "1" ? { robots: { index: false, follow: true } } : {}),
  };
}
export default function Writeups() { return <><div className="page-shell"><div className="writeups-heading"><div><h1>Write-ups</h1><p className="page-lede">CTF notes, lab reports, and research from the field.</p></div><SurpriseMe slugs={publishedPosts.map((post) => post.slug)}/></div><Suspense fallback={<p>Loading archive…</p>}><Archive/></Suspense></div><Treeline/></>; }
