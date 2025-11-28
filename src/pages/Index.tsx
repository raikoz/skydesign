import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import ServiceConfigurator from "@/components/ServiceConfigurator";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ElevenLabsWidget from "@/components/ElevenLabsWidget";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Marquee />
      <Approach />
      <Services />
      <ServiceConfigurator />
      <Stats />
      <Contact />
      <Footer />
      <ElevenLabsWidget />
    </main>
  );
};

export default Index;
