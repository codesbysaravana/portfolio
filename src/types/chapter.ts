export interface ChapterMeta {
  id: string;
  number: number;
  label: string;
  /** Background color token — maps to CSS custom property */
  bg: 'deep' | 'primary' | 'elevated' | 'surface';
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'hero',         number: 1,    label: 'Hero',                    bg: 'deep' },
  { id: 'experience',   number: 2,    label: 'Experience',              bg: 'primary' },
  { id: 'identity',     number: 3,    label: 'Identity',                bg: 'primary' },
  { id: 'value',        number: 4,    label: 'Value',                   bg: 'deep' },
  { id: 'projects',     number: 5,    label: 'Selected Work',           bg: 'deep' },
  { id: 'evolution',    number: 6,    label: 'The Evolution',           bg: 'elevated' },
  { id: 'techstack',    number: 7,    label: 'Tech Stack',              bg: 'elevated' },
  { id: 'open-source',  number: 8,    label: 'Open Source',             bg: 'primary' },
  { id: 'writing',      number: 9,    label: 'Writing',                 bg: 'elevated' },
  { id: 'principles',   number: 10,   label: 'Principles',              bg: 'primary' },
  { id: 'future',       number: 11,   label: 'Future',                  bg: 'deep' },
  { id: 'contact',      number: 12,   label: 'Contact',                 bg: 'deep' },
];

export const BG_MAP = {
  deep:     'var(--portfolio-bg-deep)',
  primary:  'var(--portfolio-bg-primary)',
  elevated: 'var(--portfolio-bg-elevated)',
  surface:  'var(--portfolio-bg-surface)',
} as const; 