import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/content";

type Theme = "dark" | "light";

type Ctx = {
  lang: Lang;
  theme: Theme;
  setLang: (l: Lang) => void;
  setTheme: (t: Theme) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
};

const PrefsContext = createContext<Ctx | null>(null);

export function AppPrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = (localStorage.getItem("lang") as Lang | null) ?? "ar";
    const savedTheme = (localStorage.getItem("theme") as Theme | null) ??
      (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setLangState(savedLang);
    setThemeState(savedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.title =
      lang === "ar"
        ? "عاشور علي عاشور — مطور أودو ومواقع و محلل بيانات"
        : "Ashour Ali — Odoo Developer, Front-End Web Developer & Data Analyst";

    const announce = document.getElementById("lang-announce");
    if (announce) {
      announce.textContent = lang === "ar" ? "تم التبديل إلى العربية" : "Switched to English";
    }

    localStorage.setItem("lang", lang);
  }, [lang, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const html = document.documentElement;
    html.classList.remove("dark", "light");
    html.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const setLang = (l: Lang) => setLangState(l);
  const setTheme = (t: Theme) => setThemeState(t);
  const toggleLang = () => setLangState((l) => (l === "ar" ? "en" : "ar"));
  const toggleTheme = () => setThemeState((t) => (t === "dark" ? "light" : "dark"));

  return (
    <PrefsContext.Provider value={{ lang, theme, setLang, setTheme, toggleLang, toggleTheme }}>
      {children}
    </PrefsContext.Provider>
  );
}

export function useAppPrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("useAppPrefs must be used inside AppPrefsProvider");
  return ctx;
}
