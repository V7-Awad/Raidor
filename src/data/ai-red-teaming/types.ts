export type LessonBlock =
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "definition-list"; items: { term: string; definition: string }[] }
  | { type: "callout"; title?: string; text: string }
  | { type: "code"; language?: string; code: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type AiRedTeamingLesson = {
  number: number;
  id: string;
  part: string;
  title: string;
  summary: string;
  blocks: LessonBlock[];
};
