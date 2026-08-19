import { lazy, Suspense } from "react";
import { AppPrefsProvider, useAppPrefs } from "@/hooks/use-app-prefs";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Preloader } from "@/components/portfolio/Preloader";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { CursorGlow } from "@/components/portfolio/CursorGlow";

const About = lazy(() => import("@/components/portfolio/About").then((m) => ({ default: m.About })));
const Skills = lazy(() => import("@/components/portfolio/Skills").then((m) => ({ default: m.Skills })));
const Experience = lazy(() => import("@/components/portfolio/Experience").then((m) => ({ default: m.Experience })));
const Projects = lazy(() => import("@/components/portfolio/Projects").then((m) => ({ default: m.Projects })));
const Education = lazy(() => import("@/components/portfolio/EducationCourses").then((m) => ({ default: m.Education })));
const Courses = lazy(() => import("@/components/portfolio/EducationCourses").then((m) => ({ default: m.Courses })));
const Contact = lazy(() => import("@/components/portfolio/Contact").then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import("@/components/portfolio/Footer").then((m) => ({ default: m.Footer })));
const FloatingActions = lazy(() => import("@/components/portfolio/Footer").then((m) => ({ default: m.FloatingActions })));
const SiteReader = lazy(() => import("@/components/portfolio/SiteReader").then((m) => ({ default: m.SiteReader })));

const fallback = <div className="min-h-[30vh]" aria-hidden="true" />;

function SkipLinks() {
  const { lang } = useAppPrefs();
  return (
    <div className="sr-only focus-within:fixed focus-within:top-0 focus-within:left-0 focus-within:z-[9999] focus-within:w-full focus-within:bg-background focus-within:p-4 focus-within:shadow-lg">
      <a
        href="#main-content"
        className="sr-only-focusable block px-4 py-2 text-sm font-semibold rounded-lg bg-primary text-primary-foreground"
      >
        {lang === "ar" ? "تخطي إلى المحتوى الرئيسي" : "Skip to main content"}
      </a>
      <a
        href="#contact"
        className="sr-only-focusable block px-4 py-2 text-sm font-semibold rounded-lg bg-primary text-primary-foreground mt-2"
      >
        {lang === "ar" ? "تخطي إلى التواصل" : "Skip to contact"}
      </a>
    </div>
  );
}

function ScreenReaderAnnouncer() {
  return (
    <>
      <div
        id="lang-announce"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      />
      <div
        id="page-announcer"
        role="log"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      />
    </>
  );
}

export default function App() {
  return (
    <AppPrefsProvider>
      <SkipLinks />
      <ScreenReaderAnnouncer />
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <main id="main-content" className="relative overflow-x-hidden">
        <Navbar />
        <Hero />
        <Suspense fallback={fallback}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Courses />
          <Contact />
          <Footer />
          <FloatingActions />
          <SiteReader />
        </Suspense>
      </main>
      <Toaster richColors position="top-center" />
    </AppPrefsProvider>
  );
}
