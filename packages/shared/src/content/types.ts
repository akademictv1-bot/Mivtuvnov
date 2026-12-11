export type ContentBlock =
  | { kind: 'heading'; level: 2 | 3; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'bullets'; items: string[] };

export type LegalDocument = { title: string; updatedAt: string | null; blocks: ContentBlock[] };
