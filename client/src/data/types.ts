export type Lang = "en" | "zh";

/** A value that exists in both supported languages. */
export type Localized<T = string> = Record<Lang, T>;

export type SectionId =
  | "hero"
  | "about"
  | "thinking"
  | "skills"
  | "projects"
  | "experience"
  | "offers"
  | "contact";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface SkillItem {
  name: Localized;
  desc: Localized;
  /** Marks content awaiting real input from Chris (not fabricated). */
  placeholder?: boolean;
}

export interface SkillGroup {
  id: string;
  title: Localized;
  /** Optional editor note, e.g. asking Chris to fill a concrete stack. */
  note?: Localized;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  title: Localized;
  /** One-line positioning. */
  tagline: Localized;
  /** The problem it solves. */
  problem: Localized;
  /** Tech selection & architecture. */
  approach: Localized;
  /** Chris's role & highlights. */
  role: Localized;
  tags: string[];
  image?: string;
  link?: string;
  placeholder?: boolean;
}

export interface ExperienceEntry {
  id: string;
  org: Localized;
  role: Localized;
  period: Localized;
  /** What was done + what was learned. */
  summary: Localized;
  highlights: Localized<string[]>;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: Localized;
}

export interface OfferItem {
  company: Localized;
  type: "intern" | "campus";
  date: Localized;
}

/** A facet of how Chris approaches building software. */
export interface ThinkingPillar {
  id: string;
  /** Short index label, e.g. "01". */
  index: string;
  title: Localized;
  /** One-line summary of the stance. */
  summary: Localized;
  /** A concrete, real example backing the stance. */
  evidence: Localized;
}
