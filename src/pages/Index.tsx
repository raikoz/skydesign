import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Approach from "@/components/Approach";
import SelectedWorks from "@/components/SelectedWorks";
import Services from "@/components/Services";
import ServiceConfigurator from "@/components/ServiceConfigurator";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {

  return (
    <main className="min-h-screen bg-background text-foreground">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Marquee />
      <Approach />
      <SelectedWorks />
      <Services />
      <ServiceConfigurator />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
