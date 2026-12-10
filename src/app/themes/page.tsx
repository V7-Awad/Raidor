import { Treeline } from "@/components/ui/Treeline";
import { ThemeSelector } from "@/components/themes/ThemeSelector";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/themes",
  "Themes",
  "Choose from nine dark visual palettes across the notebook, case files, and playbooks."
);

export default function ThemesPage() {
  return (
    <>
      <div className="page-shell">
        <p className="lost-signal">INTERFACE // DARK PALETTES</p>
        <h1>Themes</h1>
        <p className="page-lede">
          Select a dark palette for the site. Your choice applies immediately across every page and stays saved in this browser.
        </p>
        <ThemeSelector />
      </div>
      <Treeline />
    </>
  );
}
