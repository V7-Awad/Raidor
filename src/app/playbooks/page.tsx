import Link from "next/link";
import { AiJailbreakSection } from "@/components/playbooks/AiJailbreakSection";
import { AiRedTeamingSection } from "@/components/playbooks/AiRedTeamingSection";
import { ArcanumResourcesSection } from "@/components/playbooks/ArcanumResourcesSection";
import { Treeline } from "@/components/ui/Treeline";
import { aiRedTeamingLessons } from "@/data/ai-red-teaming";
import { aiJailbreakEntries, aiJailbreakSections } from "@/data/playbooks/aijailbreak-directory";
import { arcanumCategories, arcanumResources } from "@/data/playbooks/arcanum-resources";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/playbooks",
  "Resources",
  "AI Red Teaming course, curated AI security resources, and jailbreak/defense tool directories.",
);

const collections = [
  { id: "red-teaming", heading: "ai-red-teaming-heading", title: "AI Red Teaming", description: "A field manual for threat modeling, engagement planning, and architecture review." },
  { id: "security", heading: "ai-security-resources-heading", title: "AI Security Resources", description: "A curated reference library for AI security research." },
  { id: "research", heading: "ai-jailbreak-heading", title: "AI Jailbreak Tools & Research", description: "A searchable directory of research and defensive resources." },
] as const;

export default async function Playbooks({ searchParams }: {
  searchParams: Promise<{ section?: string | string[] }>;
}) {
  const { section } = await searchParams;
  const collection = collections.find(({ id }) => id === section);

  return (
    <>
      <div className="page-shell playbooks">
        <h1>Resources</h1>
        {collection ? (
          <>
            <Link href="/playbooks">← All resources</Link>
            {collection.id === "red-teaming" && <AiRedTeamingSection lessons={aiRedTeamingLessons} />}
            {collection.id === "security" && <ArcanumResourcesSection categories={arcanumCategories} resources={arcanumResources} />}
            {collection.id === "research" && <AiJailbreakSection sections={aiJailbreakSections} entries={aiJailbreakEntries} />}
          </>
        ) : (
          <>
            <p className="page-lede">Field manuals and reference collections for AI security research.</p>
            <div className="resource-collections">
              {collections.map(({ id, heading, title, description }) => (
                <section key={id} className="resource-collection" aria-labelledby={heading}>
                  <h2 id={heading}>
                    <Link href={{ pathname: "/playbooks", query: { section: id } }} prefetch={false}>
                      {title} <span aria-hidden="true">→</span>
                    </Link>
                  </h2>
                  <p>{description}</p>
                </section>
              ))}
            </div>
          </>
        )}
      </div>
      <Treeline />
    </>
  );
}
