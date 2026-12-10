import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Figure } from "@/components/figure/Figure";
import { Treeline } from "@/components/ui/Treeline";

export const metadata = pageMetadata("/about", "About", `Meet Raidor, a ${siteConfig.role} exploring web security, Linux, and the role of AI in evidence-driven investigations.`);

export default function About() {
  return <div className="page-shell forest-page">
    <header className="author-cover"><div><p className="dispatch-label">{siteConfig.role}</p>
      <h1>{siteConfig.name}</h1><p className="page-lede">Give me two log lines that disagree and I’ll happily lose an afternoon figuring out why.</p>
    </div><Figure sizes="(max-width: 700px) 1px, 210px"/><Treeline/></header>
    <section className="field-entry"><h2>The extra question</h2><div>
      <p>I go by Raidor. What drew me to security was a habit I still have when I use software. I click a button, watch a little green tick appear, and wonder which part of the system earned the right to put it there. Did my browser receive a reply? Did a database commit the change? If I close the tab right now, will my work still be there tomorrow?</p>
      <p>I love how far a small question like that can take me. One minute I’m looking at a screen that says “saved.” A few minutes later I have the browser’s Network panel open, a timestamp scribbled in my notes, and a much more interesting question about what the server actually promised. Web security, Linux, and the engineering behind everyday applications all meet in that little gap.</p>
    </div></section>
    <section className="field-entry"><h2>Learning my tools</h2><div>
      <p>I learn a tool fastest when I need it for something specific. The browser’s developer tools give me the request and response behind a click. A Linux shell lets me follow one job identifier through a long log and keep the lines on either side. A few lines of Python let me run the same comparison again after changing one assumption. Each tool gives me a different view of the same event.</p>
      <p>Take the clock exercise in this notebook. A worker appears to finish a job two hours before the gateway accepts it. It’s tempting to blame a broken clock. The clue is smaller than that. One timestamp ends in <code>+02:00</code>. Put the two records on the same time scale and the apparent reversal becomes a three-second gap. I keep the raw strings in the article because I want you to get the pleasure of spotting that detail yourself. <Link href="/writeups/the-missing-two-hours">Read The missing two hours</Link>.</p>
    </div></section>
    <section className="field-entry"><h2>Where AI fits in</h2><div>
      <p>I’m exploring how AI can help me investigate a system when I’ve grown a little too fond of my first explanation. One experiment I want to develop uses a short, synthetic incident record. I give the model the evidence, ask it for two plausible explanations, and ask which single observation would help me choose between them. Then I change one field and see whether the answer changes for a good reason.</p>
      <p>The part that interests me most is what happens when a number is missing. Say a dashboard counts forty failed requests. How many people did that affect? Someone could have tried three times. One request could have failed before it reached the application. I want an assistant that can point to the missing identifier and help me design the next measurement. I can test that ability with a dozen invented records and an answer sheet I can check by hand.</p>
      <p>That’s the kind of AI work I’m excited to bring into security. I want to try it on small cases, keep the awkward answers, and publish examples where readers can decide for themselves how well it worked.</p>
    </div></section>
    <section className="field-entry"><h2>Why I publish</h2><div>
      <p>Writing a case forces me to notice the sentence where I skipped a step. “The backup passed” sounds reassuring until somebody asks which check passed and whether their receipt made it into the recovered ledger. Giving that reader a table to inspect and a small program to run is my favourite part of making this site. <Link href="/writeups/the-backup-that-passed">Walk through the recovery drill</Link>.</p>
      <p>I’d love for someone to open one of these notes, change a value I took for granted, and find a better explanation. If that happens, send me the line that changed your mind. That’s a conversation worth building a notebook for.</p>
    </div></section>
    <section id="connect" className="field-entry about-connect">
      <h2>Get in touch</h2>
      <div><p>For corrections, questions, or collaboration, reach me on <a href={siteConfig.socials.x}>X</a>.</p>
      </div>
    </section>
  </div>;
}
