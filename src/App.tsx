import { LanguageProvider } from "@/i18n/language-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ImpactSection } from "@/components/sections/impact-section";
import { WorkSection } from "@/components/sections/work-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { HowSection } from "@/components/sections/how-section";
import { StackSection } from "@/components/sections/stack-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";

export function App() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-night font-sans text-ink">
        <div className="noise-overlay pointer-events-none fixed inset-0 z-[1] opacity-5" />
        <div className="hero-glow pointer-events-none fixed -top-[20%] left-1/2 z-[1] h-[600px] w-[900px] -translate-x-1/2" />
        <div className="relative z-[2]">
          <Navbar />
          <main id="top">
            <HeroSection />
            <ImpactSection />
            <WorkSection />
            <ProjectsSection />
            <HowSection />
            <StackSection />
            <ExperienceSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </LanguageProvider>
  );
}
