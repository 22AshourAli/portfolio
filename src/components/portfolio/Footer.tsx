import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { personal, t } from "@/lib/content";

export function Footer() {
  const { lang } = useAppPrefs();
  return (
    <footer className="border-t border-border py-10 px-5 md:px-8" role="contentinfo">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground text-center md:text-start">
          {t.footer.rights[lang]}
          <span className="mx-2 opacity-40" aria-hidden="true">•</span>
          <span className="font-mono">{t.footer.built[lang]}</span>
        </p>
        <div className="flex items-center gap-2" role="list" aria-label={lang === "ar" ? "روابط التواصل الاجتماعي" : "Social links"}>
          {[
            { icon: Github, href: personal.github, label: "GitHub" },
            { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
            { icon: MessageCircle, href: personal.whatsapp, label: "WhatsApp" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              role="listitem"
              className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const [show, setShow] = useState(false);
  const { lang } = useAppPrefs();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div role="complementary" aria-label={lang === "ar" ? "إجراءات سريعة" : "Quick actions"}>
      <a
        href={personal.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 end-6 z-40 h-14 w-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-glow hover:scale-110 transition-transform"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={lang === "ar" ? "العودة للأعلى" : "Back to top"}
          className="cursor-pointer fixed bottom-24 end-6 z-40 h-11 w-11 grid place-items-center rounded-full glass hover:border-primary hover:text-primary transition-colors"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
