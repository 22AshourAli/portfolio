import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Github, Linkedin, Smartphone } from "lucide-react";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { personal, t } from "@/lib/content";

export function Hero() {
  const { lang } = useAppPrefs();
  const roles = lang === "ar" ? t.hero.rolesAr : t.hero.rolesEn;
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstall, setShowInstall] = useState(false);

  useEffect(() => {
    const current = roles[idx % roles.length];
    const speed = deleting ? 45 : 90;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setIdx((i) => (i + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, idx, roles]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowInstall(false);
      setDeferredPrompt(null);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-20"
      aria-label={lang === "ar" ? "الرئيسية" : "Home"}
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-hero)" }}
        aria-hidden="true"
      />
      <div className="absolute -top-40 -end-40 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[120px] animate-float pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 w-full grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm accent-text"
            aria-hidden="true"
          >
            <span className="opacity-60">$</span> {t.hero.greet[lang]}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl mb-0 pb-5 sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] gradient-text glow-text"
          >
            {t.hero.name[lang]}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-2xl md:text-3xl font-display font-semibold"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            aria-label={lang === "ar" ? "المسمى الوظيفي" : "Job title"}
          >
            <span className="sr-only">
              {lang === "ar" ? "المسمى الوظيفي:" : "Job title:"} {roles[idx % roles.length]}
            </span>
            <span className="accent-text caret" aria-hidden="true">{text || "\u00A0"}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            {t.hero.tagline[lang]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3"
            role="group"
            aria-label={lang === "ar" ? "إجراءات رئيسية" : "Primary actions"}
          >
            <a
              href={personal.cv}
              download
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-glow hover:scale-[1.03] transition-transform"
              aria-label={t.hero.downloadCV[lang]}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {t.hero.downloadCV[lang]}
            </a>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors font-semibold"
              aria-label={t.hero.contactMe[lang]}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t.hero.contactMe[lang]}
            </button>
            {showInstall && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleInstall}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/50 hover:border-primary hover:text-primary transition-colors font-semibold"
                aria-label={lang === "ar" ? "تثبيت التطبيق" : "Install App"}
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                {lang === "ar" ? "تثبيت التطبيق" : "Install App"}
              </motion.button>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-3 pt-2"
            role="list"
            aria-label={lang === "ar" ? "روابط التواصل الاجتماعي" : "Social links"}
          >
            {[
              { icon: Github, href: personal.github, label: "GitHub" },
              { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                role="listitem"
                className="h-11 w-11 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 hidden lg:block"
          aria-hidden="true"
        >
          <div className="glass rounded-2xl p-6 shadow-elevated relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px animate-shimmer" />
            <div className="flex items-center gap-2 mb-4">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ms-3 font-mono text-xs text-muted-foreground">developer.py</span>
            </div>
            <pre className="font-mono text-xs md:text-sm leading-relaxed text-muted-foreground overflow-x-auto">
{`class Developer(models.Model):
    _name = "ashour.ali"

    name      = "Ashour Ali Ashour"
    role      = "Odoo Dev | Front-End | Data"
    stack     = ["Python", "Odoo", "React",
                 "Power BI", "PostgreSQL"]
    location  = "Riyadh, KSA 🇸🇦"
    available = True

    def build(self):
        return "Dashboards & ERP solutions, ` }<span className="accent-text">{`crafted with care`}</span>{`."`}
            </pre>
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="cursor-pointer absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        aria-label={t.hero.scroll[lang]}
      >
        <span className="text-xs font-mono uppercase tracking-widest" aria-hidden="true">{t.hero.scroll[lang]}</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}
