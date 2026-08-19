import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SectionHeader({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="font-mono text-sm accent-text mb-3"
        aria-hidden="true"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        id={id}
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight gradient-text"
      >
        {title}
      </motion.h2>
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
  ariaLabel,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <section
      id={id}
      className={`relative py-24 md:py-32 px-5 md:px-8 ${className}`}
      aria-labelledby={`${id}-heading`}
      aria-label={ariaLabel}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
