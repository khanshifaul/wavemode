import HeroSection from "@/components/hero-section";
import TimelineSection from "@/components/timeline-section";
import DiscographyCarousel from "@/components/discography-carousel";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import TourSection from "@/components/tour-section";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <div className="snap-start min-h-screen">
        <HeroSection />
      </div>

      <div className="snap-start min-h-screen">
        <AboutSection />
      </div>

      <div className="snap-start min-h-screen">
        <TimelineSection />
      </div>

      <div className="snap-start min-h-screen">
        <DiscographyCarousel />
      </div>

      <div className="snap-start min-h-screen">
        <TourSection />
      </div>

      <div className="snap-start min-h-screen">
        <ContactSection />
      </div>
    </main>
  );
}
