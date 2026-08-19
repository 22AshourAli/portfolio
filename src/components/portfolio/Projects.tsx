import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, BarChart3, X } from "lucide-react";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { t } from "@/lib/content";
import { Section, SectionHeader } from "./Section";

const FILTERS = ["all", "odoo", "data", "frontend"] as const;
type Filter = (typeof FILTERS)[number];

export function Projects() {
  const { lang } = useAppPrefs();
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items = t.projects.items.filter((p) => filter === "all" || p.kind === filter);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <Section id="projects" className="bg-surface/40">
      <SectionHeader eyebrow={t.projects.eyebrow[lang]} title={t.projects.title[lang]} id="projects-heading" />

      <div
        className="flex flex-wrap justify-center gap-2 mb-10"
        role="tablist"
        aria-label={lang === "ar" ? "تصفية المشاريع" : "Filter projects"}
      >
        {FILTERS.map((k) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            role="tab"
            aria-selected={filter === k}
            aria-controls="projects-grid"
            className={`cursor-pointer px-4 py-1.5 rounded-full text-sm font-mono border transition-colors ${
              filter === k
                ? "bg-primary text-primary-foreground border-primary shadow-glow"
                : "bg-secondary text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
            }`}
          >
            {t.projects.filters[k][lang]}
          </button>
        ))}
      </div>

      <div
        id="projects-grid"
        role="tabpanel"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        aria-label={lang === "ar" ? "قائمة المشاريع" : "Projects list"}
      >
        {items.map((p, i) => {
          const image = (p as (typeof t.projects.items)[number] & { image?: string }).image;
          const isData = p.kind === "data";
          const Icon = p.kind === "odoo" ? Github : isData ? BarChart3 : ExternalLink;
          const cta =
            p.kind === "odoo"
              ? t.projects.viewCode[lang]
              : isData
                ? t.projects.viewDashboard[lang]
                : t.projects.viewLive[lang];

          return (
            <motion.a
              key={p.name.en}
              href={p.link}
              target={isData ? undefined : "_blank"}
              rel={isData ? undefined : "noreferrer"}
              onClick={(e) => {
                if (isData && image) {
                  e.preventDefault();
                  setLightbox(image);
                }
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="tilt-card group glass rounded-2xl overflow-hidden flex flex-col relative"
              aria-label={`${p.name[lang]} — ${cta}`}
            >
              <div className="relative h-44 shrink-0 overflow-hidden bg-gradient-to-br from-primary/15 via-secondary to-background">
                {image ? (
                  <img
                    src={image}
                    alt={p.name[lang]}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center font-mono text-6xl font-bold accent-text opacity-25 group-hover:opacity-50 transition-opacity" aria-hidden="true">
                    0{i + 1}
                  </div>
                )}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background/95 via-background/50 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                  <p className="p-4 text-sm leading-relaxed text-foreground">
                    {p.description[lang]}
                  </p>
                </div>
              </div>

              <div className="relative flex flex-col gap-3 p-5 md:p-6 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold leading-snug">
                    {p.name[lang]}
                  </h3>
                  <span className="font-mono text-xs accent-text shrink-0" aria-hidden="true">0{i + 1}</span>
                </div>
                <div className="flex flex-wrap gap-2" aria-label={lang === "ar" ? "التقنيات المستخدمة" : "Technologies used"}>
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-secondary text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto inline-flex items-center gap-2 text-sm font-semibold accent-text pt-2">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {cta}
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lang === "ar" ? "معاينة اللوحة" : "Dashboard preview"}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label={lang === "ar" ? "إغلاق" : "Close"}
              title={lang === "ar" ? "إغلاق" : "Close"}
              className="cursor-pointer absolute top-4 end-4 inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors font-mono text-sm"
            >
              <X className="h-5 w-5" aria-hidden="true" />
              {lang === "ar" ? "إغلاق" : "Close"}
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              src={lightbox}
              alt={lang === "ar" ? "معاينة لوحة البيانات" : "Dashboard preview"}
              className="max-w-full max-h-[88vh] rounded-xl shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
