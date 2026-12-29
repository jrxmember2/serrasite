export type PolicyBlock =
  | { type: 'p'; text: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'list'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'defs'; items: { term: string; detail: string }[] }
  /** Botão que reabre o aviso de cookies. */
  | { type: 'consent'; label: string }
  | {
      type: 'contact';
      items?: { term: string; detail?: string; email?: string }[];
    };

export type Policy = {
  eyebrow?: string;
  title?: string;
  controllerLabel?: string;
  controllerRole?: string;
  updatedAt: string;
  version: string;
  summary: string;
  scopeNote?: string;
  highlights: { term: string; detail: string }[];
  sections: { id: string; title: string; blocks: PolicyBlock[] }[];
  footContactEmail?: string;
};
