import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Preloader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 950);
    const t2 = setTimeout(() => setHidden(true), 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] grid place-items-center bg-background"
      role="alert"
      aria-busy={!done}
      aria-live="assertive"
    >
      <div className="flex flex-col items-center gap-6">
        <span className="font-display text-3xl md:text-4xl font-extrabold gradient-text">
          Ashour<span className="accent-text">.</span>
        </span>
        <div className="h-0.5 w-40 md:w-56 rounded-full bg-secondary overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: done ? "100%" : "0%" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary to-accent"
          />
        </div>
      </div>
    </motion.div>
  );
}
