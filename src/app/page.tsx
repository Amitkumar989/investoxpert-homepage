import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedDevelopers } from "@/components/sections/TrustedDevelopers";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ExploreMarkets } from "@/components/sections/ExploreMarkets";
import { MarketIntelligence } from "@/components/sections/MarketIntelligence";
import { AwardsRecognition } from "@/components/sections/AwardsRecognition";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";
import { WhyInvestoXpert } from "@/components/sections/WhyInvestoXpert";
import { OurPresence } from "@/components/sections/OurPresence";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { PastEvents } from "@/components/sections/PastEvents";
import { InvestmentJourney } from "@/components/sections/InvestmentJourney";
import { CoreValues } from "@/components/sections/CoreValues";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="w-full min-h-screen flex flex-col bg-white overflow-x-hidden">
      <HeroSection />
      <TrustedDevelopers />
      <FeaturedProjects />
      <ExploreMarkets />
      <MarketIntelligence />
      <AwardsRecognition />
      <ConsultationBanner />
      <WhyInvestoXpert />
      <OurPresence />
      <VideoTestimonials />
      <PastEvents />
      <InvestmentJourney />
      <CoreValues />
      <CtaBanner />
      <FaqSection />
      <Footer />
    </main>
  );
}
