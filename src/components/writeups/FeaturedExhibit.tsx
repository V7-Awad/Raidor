import { ClockExhibit } from "./ClockExhibit";
import { PopulationLens, RecoveryReplay } from "./EvidenceExhibits";

const exhibits = {
  "the-backup-that-passed": RecoveryReplay,
  "the-missing-two-hours": ClockExhibit,
  "the-green-dashboard": PopulationLens,
};

export function FeaturedExhibit({ slug }: { slug: keyof typeof exhibits }) {
  const Exhibit = exhibits[slug];
  return <Exhibit/>;
}
