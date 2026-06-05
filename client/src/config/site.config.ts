import type { Lang, SectionId } from "@/data/types";

/**
 * Central feature flags & site-level settings.
 * Change behavior here without touching components.
 */
export const siteConfig = {
  /** Default UI language on first visit. User choice is remembered in localStorage afterwards. */
  defaultLanguage: "en" as Lang,

  /** Resume download entry point. When false, no resume UI is rendered anywhere. */
  showResumeDownload: false,
  /** Filled in only when showResumeDownload is true. */
  resumeUrl: "/CHENSIXIN_Resume.pdf",

  /** Offers & recognition section. When false, the section is not rendered. */
  showOffers: false,

  /** Section render order on the home page. Reorder / remove freely. */
  sectionsOrder: [
    "hero",
    "about",
    "thinking",
    "skills",
    "projects",
    "experience",
    "offers",
    "contact",
  ] as SectionId[],
};

export type SiteConfig = typeof siteConfig;
