"use client";

import Image from "next/image";
import { useTheme } from "@/components/ui/ThemeProvider";
import { DEFAULT_THEME_ID, THEMES, getThemeById } from "@/config/themes";

export function ThemeSelector() {
  const { theme, setTheme, resetTheme } = useTheme();
  const active = getThemeById(theme);
  const isDefault = theme === DEFAULT_THEME_ID;

  return (
    <section aria-label="Dark themes">
      <div className="themes-toolbar">
        <p className="themes-status" aria-live="polite">
          Active theme: <strong>{active.name}</strong> ({active.badge})
        </p>
        <button
          type="button"
          className="themes-reset"
          onClick={resetTheme}
          disabled={isDefault}
        >
          Restore Forest
        </button>
      </div>

      <div className="themes-grid">
        {THEMES.map((item) => {
          const selected = item.id === theme;
          const swatches = [
            item.preview.background,
            item.preview.surface,
            item.preview.text,
            item.preview.muted,
            item.preview.accent,
          ];
          return (
            <button
              key={item.id}
              type="button"
              className="theme-card"
              aria-pressed={selected}
              onClick={() => setTheme(item.id)}
            >
              <div>
                <div className="theme-card-head">
                  <div className="theme-card-title-group">
                    <Image
                      className={
                        item.id === "forest"
                          ? "theme-avatar"
                          : "theme-avatar theme-avatar-themed"
                      }
                      src={
                        item.id === "forest"
                          ? "/brand/identity-original.jpg"
                          : `/brand/identity-${item.id}.png`
                      }
                      width={48}
                      height={48}
                      sizes="48px"
                      alt=""
                    />
                    <h2>{item.name}</h2>
                  </div>
                  <span className="theme-card-badge">{item.badge}</span>
                </div>
                <p className="theme-card-desc">{item.description}</p>
              </div>

              <div
                className="theme-preview-strip"
                aria-hidden="true"
                style={{
                  backgroundColor: item.preview.background,
                  borderColor: item.preview.border,
                }}
              >
                {swatches.map((color, index) => (
                  <span
                    key={`${item.id}-${index}`}
                    className="theme-swatch"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <div className="theme-card-foot">
                <span className="theme-card-state">
                  {selected ? "Selected" : "Available"}
                </span>
                <span className="theme-card-cta">
                  {selected ? "Active" : "Apply theme →"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
