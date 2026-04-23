import HeroSection from "@/components/sections/HeroSection";
import WhatWeDoSection from "@/components/sections/WhatWeDoSection";
import CapabilitiesGrid from "@/components/sections/CapabilitiesGrid";
import KaatruSection from "@/components/sections/KaatruSection";
import ImpactMetrics from "@/components/sections/ImpactMetrics";
import CTASection from "@/components/sections/CTASection";
import ClientBanner from "@/components/sections/ClientBanner";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full relative overflow-x-hidden">
      <HeroSection />
      <WhatWeDoSection />
      <CapabilitiesGrid />
      <KaatruSection />
      <ImpactMetrics />
      <CTASection />
      <ClientBanner />
    </main>
  );
}
