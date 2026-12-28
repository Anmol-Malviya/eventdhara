import HeroSection from "@/components/HeroSection";
import CategoryShowcaseSection from "@/components/CategoryShowcaseSection";
import WeddingServicesSection from "@/components/WeddingServicesSection";
import EventPackagesSection from "@/components/EventPackagesSection";
import PreviousWorkSection from "@/components/PreviousWorkSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <CategoryShowcaseSection />
        <WeddingServicesSection />
        <EventPackagesSection />
        <PreviousWorkSection />
        <TestimonialsSection />
        <HowItWorksSection />
      </main>
      <Footer />
    </>
  );
}
