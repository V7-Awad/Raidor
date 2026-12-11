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
  "Playbooks",
  "AI Red Teaming course, curated AI security resources, and jailbreak/defense tool directories.",
);

export default function Playbooks() {
  return (
    <>
      <div className="page-shell playbooks">
        <h1>Playbooks</h1>
        <p className="page-lede">
          Structured AI Red Teaming field manual covering threat modeling, engagement planning,
          system architecture review, and curated security resource directories.
        </p>
        <AiRedTeamingSection lessons={aiRedTeamingLessons} />
        <ArcanumResourcesSection categories={arcanumCategories} resources={arcanumResources} />
        <AiJailbreakSection sections={aiJailbreakSections} entries={aiJailbreakEntries} />
      </div>
      <Treeline />
    </>
  );
}
