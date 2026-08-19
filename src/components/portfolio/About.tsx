import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { t } from "@/lib/content";
import { Section, SectionHeader } from "./Section";

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState<string>(value.replace(/\d+/g, "0"));
  useEffect(() => {
    if (!inView) return;
    const match = value.match(/(\d+)/);
    if (!match) { setDisplay(value); return; }
    const target = parseInt(match[1], 10);
    let cur = 0;
    const step = Math.max(1, Math.round(target / 24));
    const id = setInterval(() => {
      cur = Math.min(target, cur + step);
      setDisplay(value.replace(/\d+/, String(cur)));
      if (cur >= target) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [inView, value]);
  return <span ref={ref}>{display}</span>;
}

export function About() {
  const { lang } = useAppPrefs();
  return (
    <Section id="about">
      <SectionHeader eyebrow={t.about.eyebrow[lang]} title={t.about.title[lang]} id="about-heading" />
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 flex justify-center mb-12 lg:mb-0"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-primary/30 blur-3xl" aria-hidden="true" />
            <div className="relative h-56 w-56 md:h-72 md:w-72 rounded-3xl glass grid place-items-center shadow-elevated transition-transform hover:scale-105 duration-300">
              <img
                src="/ashour_ali.jpg"
                alt={lang === "ar" ? "صورة عاشور علي عاشور" : "Photo of Ashour Ali Ashour"}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-3xl"
                width="288"
                height="288"
              />
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-8 space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-lg md:text-xl leading-relaxed text-muted-foreground"
          >
            {t.about.body[lang]}
          </motion.p>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            role="list"
            aria-label={lang === "ar" ? "إحصائيات" : "Statistics"}
          >
            {t.about.stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-xl p-5 hover:border-primary/40 transition-colors"
                role="listitem"
              >
                <div className="text-3xl md:text-4xl font-display font-bold accent-text">
                  <CountUp value={s.value} />
                </div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">
                  {s.label[lang]}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
