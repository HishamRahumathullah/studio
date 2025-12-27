import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { FeaturesSection } from "@/components/sections/features";
import { AiPlannerSection } from "@/components/sections/ai-planner";
import { AboutSection } from "@/components/sections/about";
import { DownloadAppSection } from "@/components/sections/download-app";
import { ContactSection } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <AiPlannerSection />
        <AboutSection />
        <ContactSection />
        <DownloadAppSection />
      </main>
      <Footer />
    </div>
  );
}
