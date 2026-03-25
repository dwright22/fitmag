import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeatureSections from "@/components/FeatureSections";
import StatSection from "@/components/StatSection";
import WatchGallery from "@/components/WatchGallery";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Marquee />
      <FeatureSections />
      <StatSection />
      <WatchGallery />
      <CtaSection />
      <Footer />
    </main>
  );
}
