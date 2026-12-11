"use client";

import { useMemo, useState } from "react";
import type {
  ArcanumCategory,
  ArcanumCategoryKey,
  ArcanumResource,
} from "@/data/playbooks/arcanum-resources";

function matchesResourceQuery(resource: ArcanumResource, normalizedQuery: string): boolean {
  if (!normalizedQuery) {
    return true;
  }
  const haystack = [
    resource.title,
    resource.meta,
    resource.desc,
    resource.action,
    ...resource.features,
    ...(resource.tags?.map((tag) => tag.label) ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

export function ArcanumResourcesSection({
  categories,
  resources,
}: {
  categories: ArcanumCategory[];
  resources: ArcanumResource[];
}) {
  const [queries, setQueries] = useState<Partial<Record<ArcanumCategoryKey, string>>>({});

  const resourcesByCategory = useMemo(() => {
    const grouped = new Map<ArcanumCategoryKey, ArcanumResource[]>();
    for (const category of categories) {
      grouped.set(category.key, []);
    }
    for (const item of resources) {
      const list = grouped.get(item.cat);
      if (list) {
        list.push(item);
      } else {
        grouped.set(item.cat, [item]);
      }
    }
    return grouped;
  }, [categories, resources]);

  return (
    <section className="ai-red-teaming pb-hub" aria-labelledby="ai-security-resources-heading">
      <h2 id="ai-security-resources-heading">AI Security Resources</h2>
      <p className="ai-rt-lede">
        Curated catalog of AI red-teaming labs, CTFs, competitions, bug bounty programs, testing
        tools, and reference taxonomies.
      </p>

      {categories.map((category) => {
        const items = resourcesByCategory.get(category.key) ?? [];
        const rawQuery = queries[category.key] ?? "";
        const normalizedQuery = rawQuery.trim().toLowerCase();
        const filtered = normalizedQuery
          ? items.filter((item) => matchesResourceQuery(item, normalizedQuery))
          : items;

        return (
          <details key={category.key} id={`ai-sec-${category.key}`} className="ai-rt-part">
            <summary className="ai-rt-part-summary">
              <span className="ai-rt-part-title">{category.label}</span>
              <span className="ai-rt-part-meta">
                <span className="ai-rt-part-count">
                  {items.length} {items.length === 1 ? "resource" : "resources"}
                </span>
                <span className="ai-rt-part-chevron" aria-hidden="true" />
              </span>
            </summary>

            <div className="ai-rt-part-lessons pb-hub-panel">
              <p className="pb-hub-desc">{category.desc}</p>

              <div className="pb-hub-toolbar">
                <input
                  type="search"
                  className="pb-hub-search"
                  value={rawQuery}
                  onChange={(event) =>
                    setQueries((prev) => ({
                      ...prev,
                      [category.key]: event.target.value,
                    }))
                  }
                  placeholder={`Filter ${category.label.toLowerCase()} by title, meta, or feature…`}
                  aria-label={`Filter ${category.label}`}
                />
                <span className="pb-hub-filter-count" aria-live="polite">
                  {normalizedQuery
                    ? `${filtered.length} of ${items.length} shown`
                    : `${items.length} ${items.length === 1 ? "item" : "items"}`}
                </span>
              </div>

              {filtered.length > 0 ? (
                <div className="pb-hub-grid">
                  {filtered.map((item, idx) => (
                    <article
                      key={`${item.cat}-${item.title}-${idx}`}
                      className="pb-hub-card"
                    >
                      <div className="pb-hub-card-head">
                        <h3 className="pb-hub-card-title">{item.title}</h3>
                        <span className="pb-hub-meta">{item.meta}</span>
                      </div>

                      {item.tags && item.tags.length > 0 ? (
                        <div className="pb-hub-tags">
                          {item.tags.map((tag, tagIdx) => (
                            <span
                              key={`${item.title}-tag-${tagIdx}`}
                              className={`pb-hub-tag pb-hub-tag-${tag.t}`}
                            >
                              {tag.label}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      <p className="pb-hub-card-desc">{item.desc}</p>

                      <ul className="pb-hub-features">
                        {item.features.map((feature, featIdx) => (
                          <li key={`${item.title}-feat-${featIdx}`}>{feature}</li>
                        ))}
                      </ul>

                      <div className="pb-hub-card-foot">
                        <a
                          className="pb-hub-link"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.action} ↗
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="pb-hub-empty">No matching resources in {category.label}.</p>
              )}
            </div>
          </details>
        );
      })}
    </section>
  );
}
