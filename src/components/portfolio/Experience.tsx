import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { t } from "@/lib/content";
import { Section, SectionHeader } from "./Section";

export function Experience() {
  const { lang } = useAppPrefs();
  const [active, setActive] = useState(0);
  const item = t.experience.items[active];

  return (
    <Section id="experience">
      <SectionHeader eyebrow={t.experience.eyebrow[lang]} title={t.experience.title[lang]} id="experience-heading" />

      <div
        className="flex flex-wrap justify-center gap-2 mb-10"
        role="tablist"
        aria-label={lang === "ar" ? "الخبرات العملية" : "Work experience"}
      >
        {t.experience.items.map((it, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            role="tab"
            aria-selected={active === i}
            aria-controls={`experience-panel-${i}`}
            id={`experience-tab-${i}`}
            tabIndex={active === i ? 0 : -1}
            className={`cursor-pointer px-5 py-2.5 rounded-full text-sm font-mono border transition-colors ${
              active === i
                ? "bg-primary text-primary-foreground border-primary shadow-glow"
                : "bg-secondary text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
            }`}
          >
            {it.role[lang]}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            id={`experience-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`experience-tab-${active}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="glass rounded-3xl p-7 md:p-10 relative overflow-hidden"
            tabIndex={0}
          >
            <div className="absolute -top-24 -end-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl pointer-events-none" aria-hidden="true" />
            <div className="relative">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                <h3 className="font-display text-2xl md:text-3xl font-bold flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-primary text-primary-foreground grid place-items-center shadow-glow shrink-0" aria-hidden="true">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  {item.role[lang]}
                </h3>
                <span className="inline-flex items-center gap-2 font-mono text-xs accent-text bg-primary/10 border border-primary/30 rounded-full px-3 py-1.5 shrink-0">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.date[lang]}
                </span>
              </div>
              <p className="text-sm md:text-base text-muted-foreground mb-6 font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" /> @ {item.company}
              </p>
              <ul className="space-y-3.5 text-sm md:text-base" role="list" aria-label={lang === "ar" ? "المهام والإنجازات" : "Responsibilities and achievements"}>
                {item.bullets[lang].map((b, bi) => (
                  <li key={bi} className="flex gap-3" role="listitem">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-glow" aria-hidden="true" />
                    <span className="text-muted-foreground leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
