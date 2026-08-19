import { lazy, Suspense } from "react";
import { AppPrefsProvider } from "@/hooks/use-app-prefs";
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

const fallback = <div className="min-h-[30vh]" />;

export default function App() {
  return (
    <AppPrefsProvider>
      <a
        href="#main-content"
        className="sr-only sr-only-focusable"
      >
        Skip to main content
      </a>
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <main id="main-content" className="relative overflow-x-hidden" role="main">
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
        </Suspense>
      </main>
      <Toaster richColors position="top-center" />
    </AppPrefsProvider>
  );
}
