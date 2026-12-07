import { FaqSection } from "../../components/FaqSection";
import { FeatureSection } from "../../components/FeatureSection";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { HeroSection } from "../../components/HeroSection";

export default function Page() {
  return (
    <>
      <Header />
      {/* Subtle radial glow */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(82,180,230,0.08)_0%,_transparent_60%)]" />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <FeatureSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
