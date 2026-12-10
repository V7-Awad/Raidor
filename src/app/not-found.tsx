import Link from "next/link";
import { Figure } from "@/components/figure/Figure";
import { SurpriseMe } from "@/components/writeups/SurpriseMe";
import { publishedPosts } from "@/lib/posts";
export const metadata = { title: "Page not found" };

export default function NotFound() { return <div className="not-found"><Figure/><p className="lost-signal">404 // SIGNAL LOST</p><h1>Target not found.</h1><p>The watcher lost this trail. Head back to base or follow a random signal.</p><div className="not-found-actions"><Link href="/">← Back to base</Link><SurpriseMe slugs={publishedPosts.map((post) => post.slug)}/></div></div>; }
