import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  Linkedin,
  Send,
  Loader2,
  CheckCircle2,
  User,
  AlertCircle,
  MapPin,
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { useAppPrefs } from "@/hooks/use-app-prefs";
import { personal, t } from "@/lib/content";
import { Section, SectionHeader } from "./Section";

// ─── Schema ────────────────────────────────────────────────────────────────────
const getContactSchema = (lang: "en" | "ar") =>
  z.object({
    name: z
      .string()
      .trim()
      .min(2, { message: lang === "ar" ? "الاسم قصير جداً (2 حروف على الأقل)" : "Name must be at least 2 characters" })
      .max(80, { message: lang === "ar" ? "الاسم طويل جداً" : "Name is too long" })
      .regex(/^[a-zA-Z\s\u0600-\u06FF]+$/, {
        message: lang === "ar" ? "الاسم يجب أن يحتوي على حروف فقط" : "Name should only contain letters",
      }),
    email: z
      .string()
      .trim()
      .min(1, { message: lang === "ar" ? "البريد الإلكتروني مطلوب" : "Email is required" })
      .email({ message: lang === "ar" ? "صيغة البريد الإلكتروني غير صحيحة" : "Invalid email address" })
      .max(120),
    phone: z
      .string()
      .trim()
      .min(10, { message: lang === "ar" ? "رقم الهاتف غير مكتمل (10 أرقام على الأقل)" : "Phone number is too short" })
      .max(30)
      .regex(/^[\d\+\-\s\(\)]+$/, {
        message: lang === "ar" ? "رقم الهاتف يجب أن يحتوي على أرقام فقط" : "Phone must contain numbers only",
      }),
    message: z
      .string()
      .trim()
      .min(10, { message: lang === "ar" ? "الرسالة قصيرة جداً (10 حروف على الأقل)" : "Message must be at least 10 characters" })
      .max(1000, { message: lang === "ar" ? "الرسالة طويلة جداً (1000 حرف كحد أقصى)" : "Message is too long (max 1000 characters)" }),
  });

type FieldName = "name" | "email" | "phone" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Touched = Partial<Record<FieldName, boolean>>;

const GOOGLE_SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbxEL2Uwr_4b_TmLFSx0rUMkoSdIC0QEGCAk_uO3Ad5F4ChELZIqJZL0oRZVsp5FRS-PsA/exec";

// ─── Component ─────────────────────────────────────────────────────────────────
export function Contact() {
  const { lang } = useAppPrefs();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Touched>({});
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });

  const schema = getContactSchema(lang);

  // Validate a single field on blur/change
  const validateField = useCallback(
    (field: FieldName, value: string) => {
      const partial = schema.pick({ [field]: true } as Record<FieldName, true>).safeParse({ [field]: value });
      if (!partial.success) {
        const msg = partial.error.issues.find((i) => i.path[0] === field)?.message ?? "";
        setErrors((prev) => ({ ...prev, [field]: msg }));
      } else {
        setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
      }
    },
    [schema]
  );

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) validateField(field, value);
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, values[field]);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Mark all as touched & validate all
    const allTouched: Touched = { name: true, email: true, phone: true, message: true };
    setTouched(allTouched);

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const newErrors: Errors = {};
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as FieldName;
        if (!newErrors[field]) newErrors[field] = issue.message;
      });
      setErrors(newErrors);
      // Scroll to first error field
      const firstField = parsed.error.issues[0].path[0] as string;
      document.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      toast.success(t.contact.form.success[lang]);
      setDone(true);
      setValues({ name: "", email: "", phone: "", message: "" });
      setTouched({});
      setTimeout(() => setDone(false), 5000);
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(t.contact.form.error[lang]);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    { icon: Mail, title: t.contact.cards.email[lang], value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, title: t.contact.cards.phone[lang], value: personal.phone, href: `tel:${personal.phoneRaw}` },
    { icon: MessageCircle, title: t.contact.cards.whatsapp[lang], value: personal.phone, href: personal.whatsapp },
    { icon: Linkedin, title: t.contact.cards.linkedin[lang], value: "ashour-ali", href: personal.linkedin },
  ];

  const msgLen = values.message.length;
  const msgPercent = Math.min((msgLen / 1000) * 100, 100);
  const msgColor = msgLen > 900 ? "text-red-400" : msgLen > 700 ? "text-amber-400" : "text-muted-foreground";

  return (
    <Section id="contact">
      <SectionHeader eyebrow={t.contact.eyebrow[lang]} title={t.contact.title[lang]} />

      {/* Badge + subtitle */}
      <div className="flex flex-col items-start mb-10 gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            {t.contact.badge[lang]}
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-secondary/60 text-muted-foreground border border-border">
            <MapPin className="h-3.5 w-3.5 accent-text" />
            {t.contact.location[lang]}
          </span>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl">{t.contact.subtitle[lang]}</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* ── Form ── */}
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-3 glass rounded-2xl p-6 md:p-8 space-y-5"
          noValidate
        >
          <div className="grid sm:grid-cols-2 gap-5">
            {/* Name */}
            <InputField
              name="name"
              label={t.contact.form.name[lang]}
              icon={<User className="h-4 w-4" />}
              value={values.name}
              error={touched.name ? errors.name : undefined}
              onChange={(v) => handleChange("name", v)}
              onBlur={() => handleBlur("name")}
              lang={lang}
            />
            {/* Email */}
            <InputField
              name="email"
              label={t.contact.form.email[lang]}
              type="email"
              icon={<Mail className="h-4 w-4" />}
              value={values.email}
              error={touched.email ? errors.email : undefined}
              onChange={(v) => handleChange("email", v)}
              onBlur={() => handleBlur("email")}
              lang={lang}
            />
          </div>

          {/* Phone */}
          <InputField
            name="phone"
            label={t.contact.form.phone[lang]}
            type="tel"
            icon={<Phone className="h-4 w-4" />}
            value={values.phone}
            error={touched.phone ? errors.phone : undefined}
            onChange={(v) => handleChange("phone", v)}
            onBlur={() => handleBlur("phone")}
            lang={lang}
          />

          {/* Message */}
          <div className="relative">
            <InputField
              name="message"
              label={t.contact.form.message[lang]}
              textarea
              value={values.message}
              error={touched.message ? errors.message : undefined}
              onChange={(v) => handleChange("message", v)}
              onBlur={() => handleBlur("message")}
              lang={lang}
            />
            {/* Character counter */}
            <div className={`flex items-center justify-between mt-1 px-1 text-[11px] ${msgColor}`}>
              <span />
              <span>
                {msgLen}
                <span className="opacity-50"> / 1000</span>
              </span>
            </div>
            {/* Progress bar */}
            {msgLen > 0 && (
              <div className="mt-0.5 h-0.5 rounded-full bg-border overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${
                    msgLen > 900 ? "bg-red-400" : msgLen > 700 ? "bg-amber-400" : "bg-primary"
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${msgPercent}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            )}
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={loading || done}
            whileHover={{ scale: loading || done ? 1 : 1.02 }}
            whileTap={{ scale: loading || done ? 1 : 0.98 }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-glow transition-all disabled:opacity-60"
          >
            <AnimatePresence mode="wait" initial={false}>
              {loading ? (
                <motion.span key="loading" className="inline-flex items-center gap-2"
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t.contact.form.sending[lang]}
                </motion.span>
              ) : done ? (
                <motion.span key="done" className="inline-flex items-center gap-2"
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <CheckCircle2 className="h-4 w-4" />
                  {lang === "ar" ? "تم الإرسال!" : "Sent!"}
                </motion.span>
              ) : (
                <motion.span key="send" className="inline-flex items-center gap-2"
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <Send className="h-4 w-4" />
                  {t.contact.form.send[lang]}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.form>

        {/* ── Contact Cards ── */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {cards.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="glass rounded-xl p-5 flex items-center gap-4 hover:border-primary/50 transition-colors group"
            >
              <div className="h-11 w-11 rounded-lg bg-primary/15 text-primary grid place-items-center shrink-0 group-hover:bg-primary/25 transition-colors">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{c.title}</div>
                <div className="font-semibold truncate">{c.value}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── InputField ────────────────────────────────────────────────────────────────
function InputField({
  name,
  label,
  type = "text",
  textarea,
  icon,
  value,
  error,
  onChange,
  onBlur,
  lang,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  icon?: React.ReactNode;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  lang: "en" | "ar";
}) {
  const hasError = !!error;
  const isRtl = lang === "ar";

  const baseClass = [
    "peer w-full bg-transparent border rounded-lg px-4 text-sm transition-all outline-none",
    "focus:ring-2 focus:ring-primary/30",
    icon && !textarea ? "pl-10" : "",
    hasError
      ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/20"
      : "border-border focus:border-primary",
    textarea ? "pt-5 pb-2 resize-none" : "pt-5 pb-2 h-12",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="relative">
      <div className="relative">
        {/* Icon */}
        {icon && !textarea && (
          <span
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground/60 peer-focus:text-primary transition-colors ${
              isRtl ? "right-3" : "left-3"
            }`}
          >
            {icon}
          </span>
        )}

        {textarea ? (
          <textarea
            name={name}
            id={`field-${name}`}
            rows={5}
            placeholder=" "
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${name}-error` : undefined}
            className={baseClass}
          />
        ) : (
          <input
            name={name}
            id={`field-${name}`}
            type={type}
            placeholder=" "
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${name}-error` : undefined}
            className={baseClass}
          />
        )}

        {/* Floating label */}
        <span
          className={`pointer-events-none absolute top-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors ${
            hasError ? "text-red-400" : "text-muted-foreground peer-focus:text-primary"
          } ${icon && !textarea ? (isRtl ? "right-10" : "left-10") : isRtl ? "right-4" : "left-4"}`}
        >
          {label}
        </span>

        {/* Error icon */}
        {hasError && (
          <span className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-red-400 ${isRtl ? "left-3" : "right-3"}`}>
            <AlertCircle className="h-4 w-4" />
          </span>
        )}
      </div>

      {/* Inline error message */}
      <AnimatePresence>
        {hasError && (
          <motion.p
            id={`${name}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`mt-1 px-1 text-xs text-red-400 flex items-center gap-1 overflow-hidden ${isRtl ? "flex-row-reverse text-right" : ""}`}
          >
            <AlertCircle className="h-3 w-3 shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}