import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Languages } from "lucide-react";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { t } from "@/lib/content";
import logoWhite from "@/assets/logo-white.png";
import logoBlack from "@/assets/logo-black.png";

const SECTIONS = ["home", "about", "skills", "experience", "projects", "education", "courses", "contact"] as const;

export function Navbar() {
  const { lang, theme, toggleLang, toggleTheme } = useAppPrefs();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "home";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.focus({ preventScroll: true });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-elevated" : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4"
        aria-label={lang === "ar" ? "القائمة الرئيسية" : "Main navigation"}
      >
        <button
          onClick={() => go("home")}
          className="cursor-pointer flex items-center gap-2 group"
          aria-label={lang === "ar" ? "العودة إلى الرئيسية" : "Go to homepage"}
        >
          <img
            src={theme === "dark" ? logoWhite : logoBlack}
            alt=""
            className="h-9 w-9 md:h-10 md:w-10 object-contain transition-transform group-hover:scale-110"
            width="40"
            height="40"
          />
          <span className="hidden sm:inline font-display font-bold tracking-tight text-base" aria-hidden="true">
            Ashour<span className="accent-text">.</span>
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-1" role="menubar">
          {SECTIONS.map((id) => (
            <li key={id} role="none">
              <button
                onClick={() => go(id)}
                role="menuitem"
                aria-current={active === id ? "true" : undefined}
                className={`cursor-pointer relative px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.nav[id as keyof typeof t.nav][lang]}
                {active === id && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary" aria-hidden="true" />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            aria-pressed={lang === "en"}
            className="cursor-pointer h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
          >
            <Languages className="h-4 w-4" />
          </button>
          <button
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? (lang === "ar" ? "التبديل إلى الوضع الفاتح" : "Switch to light mode")
                : (lang === "ar" ? "التبديل إلى الوضع الداكن" : "Switch to dark mode")
            }
            aria-pressed={theme === "dark"}
            className="cursor-pointer h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={
              open
                ? (lang === "ar" ? "إغلاق القائمة" : "Close menu")
                : (lang === "ar" ? "فتح القائمة" : "Open menu")
            }
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="cursor-pointer lg:hidden h-10 w-10 grid place-items-center rounded-full border border-border"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden glass border-t border-border"
          role="navigation"
          aria-label={lang === "ar" ? "قائمة الجوال" : "Mobile navigation"}
        >
          <ul className="px-5 py-4 flex flex-col gap-1" role="menu">
            {SECTIONS.map((id) => (
              <li key={id} role="none">
                <button
                  onClick={() => go(id)}
                  role="menuitem"
                  aria-current={active === id ? "true" : undefined}
                  className={`cursor-pointer w-full text-start px-3 py-3 rounded-md text-sm font-medium ${
                    active === id ? "bg-secondary text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {t.nav[id as keyof typeof t.nav][lang]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
