"use client";

import { useMemo, useState } from "react";
import type { AiJailbreakEntry, AiJailbreakSectionMeta } from "@/data/playbooks/aijailbreak-directory";

export type AiJailbreakSectionProps = {
  sections: AiJailbreakSectionMeta[];
  entries: AiJailbreakEntry[];
};

function matchesQuery(entry: AiJailbreakEntry, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const numPadded = String(entry.n).padStart(2, "0");
  return (
    entry.title.toLowerCase().includes(q) ||
    entry.host.toLowerCase().includes(q) ||
    entry.kind.toLowerCase().includes(q) ||
    entry.why.toLowerCase().includes(q) ||
    entry.secname.toLowerCase().includes(q) ||
    entry.topics.some((topic) => topic.toLowerCase().includes(q)) ||
    numPadded.includes(q) ||
    String(entry.n) === q
  );
}

export function AiJailbreakSection({ sections, entries }: AiJailbreakSectionProps) {
  const [queries, setQueries] = useState<Record<string, string>>({});

  const entriesBySection = useMemo(() => {
    const grouped = new Map<string, AiJailbreakEntry[]>();
    const ordered = [...entries].sort((a, b) => a.n - b.n);
    for (const entry of ordered) {
      const list = grouped.get(entry.secname);
      if (list) {
        list.push(entry);
      } else {
        grouped.set(entry.secname, [entry]);
      }
    }
    return grouped;
  }, [entries]);

  function handleQueryChange(slug: string, value: string) {
    setQueries((prev) => ({ ...prev, [slug]: value }));
  }

  return (
    <section className="ai-red-teaming pb-directory" aria-labelledby="ai-jailbreak-heading">
      <h2 id="ai-jailbreak-heading">AI Jailbreak Tools &amp; Research</h2>
      <p className="ai-rt-lede">
        99 link-checked attack implementations, red-team frameworks, prompt injection scanners,
        guardrails, practice playgrounds, and foundational research for authorized testing and
        defensive study.
      </p>

      {sections.map((section) => {
        const sectionEntries = entriesBySection.get(section.secname) ?? [];
        const query = queries[section.slug] ?? "";
        const filteredEntries = query.trim()
          ? sectionEntries.filter((entry) => matchesQuery(entry, query))
          : sectionEntries;

        return (
          <details key={section.slug} id={section.slug} className="ai-rt-part">
            <summary className="ai-rt-part-summary">
              <span className="ai-rt-part-title">
                {section.order} · {section.secname}
              </span>
              <span className="ai-rt-part-meta">
                <span className="ai-rt-part-count">
                  {sectionEntries.length}{" "}
                  {sectionEntries.length === 1 ? "entry" : "entries"}
                </span>
                <span className="ai-rt-part-chevron" aria-hidden="true" />
              </span>
            </summary>

            <div className="ai-rt-part-lessons pb-hub-panel">
              <div className="pb-hub-intro">
                <p className="pb-hub-desc">{section.description}</p>
                <div className="pb-hub-controls">
                  <input
                    type="search"
                    className="pb-hub-search"
                    value={query}
                    onChange={(event) => handleQueryChange(section.slug, event.target.value)}
                    placeholder={`Filter ${section.secname.toLowerCase()}…`}
                    aria-label={`Filter ${section.secname}`}
                  />
                </div>
              </div>

              {filteredEntries.length === 0 ? (
                <p className="pb-hub-empty">No matching entries in this section.</p>
              ) : (
                <div className="pb-hub-grid">
                  {filteredEntries.map((entry) => (
                    <article
                      key={entry.id}
                      id={`aijb-${entry.id}`}
                      className="pb-hub-card pb-dir-card"
                    >
                      <div className="pb-dir-card-head">
                        <span className="pb-dir-num">
                          {String(entry.n).padStart(2, "0")}
                        </span>
                        <span className={`pb-hub-badge pb-dir-kind pb-dir-kind-${entry.kind}`}>
                          {entry.kind}
                        </span>
                      </div>
                      <h3 className="pb-hub-card-title pb-dir-title">{entry.title}</h3>
                      <p className="pb-dir-host">{entry.host}</p>
                      <p className="pb-hub-card-desc pb-dir-why">{entry.why}</p>
                      <div className="pb-hub-card-foot pb-dir-foot">
                        <a
                          className="pb-hub-link pb-dir-link"
                          href={entry.official}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open reference ↗
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </details>
        );
      })}
    </section>
  );
}
