import type { AiRedTeamingLesson, LessonBlock } from "@/data/ai-red-teaming/types";

type PartGroup = {
  part: string;
  slug: string;
  lessons: AiRedTeamingLesson[];
};

function slugifyPart(part: string): string {
  return `part-${part
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

function groupLessonsByPart(lessons: AiRedTeamingLesson[]): PartGroup[] {
  const ordered = [...lessons].sort((a, b) => a.number - b.number);
  const groups: PartGroup[] = [];
  const byPart = new Map<string, PartGroup>();

  for (const lesson of ordered) {
    let group = byPart.get(lesson.part);
    if (!group) {
      group = {
        part: lesson.part,
        slug: slugifyPart(lesson.part),
        lessons: [],
      };
      byPart.set(lesson.part, group);
      groups.push(group);
    }
    group.lessons.push(lesson);
  }

  return groups;
}

function renderHeading(level: 2 | 3 | 4, text: string, key: string) {
  if (level === 2) {
    return (
      <h4 key={key} className="ai-rt-h2">
        {text}
      </h4>
    );
  }
  if (level === 3) {
    return (
      <h5 key={key} className="ai-rt-h3">
        {text}
      </h5>
    );
  }
  return (
    <h6 key={key} className="ai-rt-h4">
      {text}
    </h6>
  );
}

function renderBlock(block: LessonBlock, key: string) {
  switch (block.type) {
    case "heading":
      return renderHeading(block.level, block.text, key);
    case "paragraph":
      return <p key={key}>{block.text}</p>;
    case "list":
      return block.ordered ? (
        <ol key={key}>
          {block.items.map((item, idx) => (
            <li key={`${key}-item-${idx}`}>{item}</li>
          ))}
        </ol>
      ) : (
        <ul key={key} className="ai-rt-ul">
          {block.items.map((item, idx) => (
            <li key={`${key}-item-${idx}`}>{item}</li>
          ))}
        </ul>
      );
    case "definition-list":
      return (
        <dl key={key} className="ai-rt-dl">
          {block.items.map((item, idx) => (
            <div key={`${key}-def-${idx}`} className="ai-rt-dl-row">
              <dt>{item.term}</dt>
              <dd>{item.definition}</dd>
            </div>
          ))}
        </dl>
      );
    case "callout":
      return (
        <aside key={key} className="callout ai-rt-callout">
          {block.title ? <strong className="ai-rt-callout-title">{block.title}</strong> : null}
          <p>{block.text}</p>
        </aside>
      );
    case "code":
      return (
        <div key={key} className="code-frame ai-rt-code">
          <div className="code-label">
            <span>
              <i aria-hidden="true" />
              {block.language ? block.language.toUpperCase() : "TEXT"}
            </span>
          </div>
          <pre>
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case "table":
      return (
        <div
          key={key}
          className="ai-rt-table-wrap"
          role="region"
          aria-label="Reference table"
          tabIndex={0}
        >
          <table className="ai-rt-table">
            <thead>
              <tr>
                {block.headers.map((header, idx) => (
                  <th key={`${key}-th-${idx}`} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIdx) => (
                <tr key={`${key}-row-${rowIdx}`}>
                  {row.map((cell, cellIdx) => (
                    <td key={`${key}-cell-${rowIdx}-${cellIdx}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function AiRedTeamingSection({ lessons }: { lessons: AiRedTeamingLesson[] }) {
  const groups = groupLessonsByPart(lessons);

  return (
    <section className="ai-red-teaming" aria-labelledby="ai-red-teaming-heading">
      <h2 id="ai-red-teaming-heading">AI Red Teaming</h2>
      <p className="ai-rt-lede">
        Conceptual foundations, threat frameworks, architecture review models, engagement planning,
        and reporting guidance for AI systems.
      </p>

      {groups.map((group) => (
        <details key={group.slug} id={group.slug} className="ai-rt-part">
          <summary className="ai-rt-part-summary">
            <span className="ai-rt-part-title">{group.part}</span>
            <span className="ai-rt-part-meta">
              <span className="ai-rt-part-count">
                {group.lessons.length} {group.lessons.length === 1 ? "lesson" : "lessons"}
              </span>
              <span className="ai-rt-part-chevron" aria-hidden="true" />
            </span>
          </summary>
          <div className="ai-rt-part-lessons">
            {group.lessons.map((lesson) => (
              <details key={lesson.id} id={lesson.id} className="ai-rt-lesson">
                <summary className="ai-rt-lesson-summary">
                  <span className="ai-rt-lesson-num">
                    {String(lesson.number).padStart(2, "0")}
                  </span>
                  <span className="ai-rt-lesson-title">{lesson.title}</span>
                </summary>
                <div className="ai-rt-lesson-body">
                  {lesson.summary ? (
                    <p className="ai-rt-lesson-overview">{lesson.summary}</p>
                  ) : null}
                  {lesson.blocks.map((block, idx) => renderBlock(block, `${lesson.id}-${idx}`))}
                </div>
              </details>
            ))}
          </div>
        </details>
      ))}
    </section>
  );
}
