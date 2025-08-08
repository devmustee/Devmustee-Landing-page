import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PassionsSection from "@/components/PassionsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <PassionsSection />
      <Footer />
    </div>
  );
};

export default Index;
