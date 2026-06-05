import { siteConfig } from "@/config/site.config";
import type { Lang, Localized } from "@/data/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import en from "./en.json";
import zh from "./zh.json";

const STORAGE_KEY = "lang";
const dictionaries: Record<Lang, Record<string, unknown>> = { en, zh };

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  /** Translate a UI-shell key like "contact.send". Falls back to the key if missing. */
  t: (key: string) => string;
  /** Pick the active-language value from a Localized object. */
  tl: <T>(value: Localized<T>) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function resolveKey(dict: Record<string, unknown>, key: string): string | undefined {
  const value = key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);
  return typeof value === "string" ? value : undefined;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return siteConfig.defaultLanguage;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "zh" ? stored : siteConfig.defaultLanguage;
  });

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggle = useCallback(
    () => setLangState((prev) => (prev === "en" ? "zh" : "en")),
    [],
  );

  const t = useCallback(
    (key: string) => resolveKey(dictionaries[lang], key) ?? key,
    [lang],
  );

  const tl = useCallback(
    <T,>(value: Localized<T>): T => value[lang],
    [lang],
  );

  const ctx = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, toggle, t, tl }),
    [lang, setLang, toggle, t, tl],
  );

  return <LanguageContext.Provider value={ctx}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
