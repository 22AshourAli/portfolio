import { motion } from "framer-motion";
import { GraduationCap, Star, BookOpen } from "lucide-react";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { t } from "@/lib/content";
import { Section, SectionHeader } from "./Section";

export function Education() {
  const { lang } = useAppPrefs();
  return (
    <Section id="education">
      <SectionHeader eyebrow={t.education.eyebrow[lang]} title={t.education.title[lang]} id="education-heading" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass rounded-3xl p-8 md:p-10 max-w-3xl mx-auto relative overflow-hidden"
      >
        <div className="absolute -top-20 -start-20 h-56 w-56 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col md:flex-row gap-6 items-start">
          <div className="h-16 w-16 rounded-2xl bg-primary text-primary-foreground grid place-items-center shadow-glow shrink-0" aria-hidden="true">
            <GraduationCap className="h-8 w-8" />
          </div>
          <div className="flex-1 space-y-3">
            <h3 className="font-display text-2xl md:text-3xl font-bold">{t.education.degree[lang]}</h3>
            <p className="text-muted-foreground font-mono text-sm">{t.education.year[lang]}</p>
            <p className="text-base">{t.education.grade[lang]}</p>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary border border-primary/30 text-sm font-semibold"
              role="status"
              aria-label={t.education.project[lang]}
            >
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              {t.education.project[lang]}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

export function Courses() {
  const { lang } = useAppPrefs();
  return (
    <Section id="courses" className="bg-surface/40">
      <SectionHeader eyebrow={t.courses.eyebrow[lang]} title={t.courses.title[lang]} id="courses-heading" />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4" role="list" aria-label={lang === "ar" ? "الدورات والتدريب" : "Courses and training"}>
        {t.courses.items.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="glass rounded-xl p-5 flex items-start gap-4 hover:border-primary/40 transition-colors"
            role="listitem"
          >
            <div className="h-10 w-10 rounded-lg bg-primary/15 text-primary grid place-items-center shrink-0" aria-hidden="true">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold leading-snug">{c.name[lang]}</p>
              <p className="text-xs text-muted-foreground mt-1 font-mono">{c.provider[lang]}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
