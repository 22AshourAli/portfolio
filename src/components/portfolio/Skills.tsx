import { motion } from "framer-motion";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { t } from "@/lib/content";
import { Section, SectionHeader } from "./Section";

export function Skills() {
  const { lang } = useAppPrefs();
  return (
    <Section id="skills" className="bg-surface/40">
      <SectionHeader eyebrow={t.skills.eyebrow[lang]} title={t.skills.title[lang]} id="skills-heading" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label={lang === "ar" ? "مجموعات المهارات" : "Skill groups"}>
        {t.skills.groups.map((group, gi) => (
          <motion.div
            key={gi}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
            className="glass rounded-2xl p-6 md:p-7 hover:border-primary/40 transition-colors"
            role="listitem"
          >
            <h3 className="font-display text-xl font-bold mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary shadow-glow" aria-hidden="true" />
              {group.title[lang]}
            </h3>
            <ul className="space-y-4" role="list" aria-label={group.title[lang]}>
              {group.items.map((item, i) => (
                <li key={item.name} role="listitem">
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="font-medium">{item.name}</span>
                    <span className="font-mono text-xs accent-text">{item.level}%</span>
                  </div>
                  <div
                    className="h-1.5 rounded-full bg-secondary overflow-hidden"
                    role="progressbar"
                    aria-valuenow={item.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${item.name}: ${item.level}%`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60 shadow-glow"
                      aria-hidden="true"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
