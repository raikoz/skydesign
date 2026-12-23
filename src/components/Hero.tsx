import { MapPin, Globe, Palette, Instagram, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden section-padding">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      {/* Floating elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-40 left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Main headline */}
        <div className="mb-12">
          <h1 className="heading-xl font-display opacity-0 animate-fade-up">
            <span className="block">SKY DESIGN</span>
            <span className="block text-gradient">STUDIO</span>
          </h1>
        </div>

        {/* Divider line */}
        <div className="w-full h-px bg-border mb-8 opacity-0 animate-fade-in stagger-2" />

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="flex items-center gap-3 opacity-0 animate-fade-up stagger-2">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <p className="font-semibold uppercase tracking-wider text-sm">Bhubaneswar</p>
              <p className="text-muted-foreground text-sm">India</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 opacity-0 animate-fade-up stagger-3">
            <Globe className="w-5 h-5 text-primary" />
            <div>
              <p className="font-semibold uppercase tracking-wider text-sm">200+ Clients Served</p>
              <p className="text-muted-foreground text-sm">Worldwide</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 opacity-0 animate-fade-up stagger-4">
            <Palette className="w-5 h-5 text-primary" />
            <div>
              <p className="font-semibold uppercase tracking-wider text-sm">Design, Branding & AI</p>
              <p className="text-muted-foreground text-sm">One Stop Solution</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-4 items-center justify-start opacity-0 animate-fade-up stagger-5">
          <Button
            onClick={() => scrollToSection("work")}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 px-8 h-12 text-base font-medium rounded-full flex-shrink-0 group"
          >
            Explore Our Work
            <ArrowDownRight className="w-5 h-5 ml-2 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </Button>
          <Button
            onClick={() => scrollToSection("contact")}
            variant="outline"
            size="lg"
            className="border-border/70 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300 px-7 h-12 text-base font-medium rounded-full flex-shrink-0"
          >
            Start a Project
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="text-muted-foreground hover:text-foreground transition-all duration-300 px-5 h-12 text-base font-medium rounded-full flex-shrink-0"
          >
            <a
              href="https://www.instagram.com/helloskydesign/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-5 h-5 mr-2" />
              @helloskydesign
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in" style={{ animationDelay: "1.5s" }}>
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
