import { useState } from "react";
import { 
  Palette, 
  Video, 
  FileText, 
  Share2, 
  Layout, 
  Globe, 
  Code, 
  Bot, 
  Cpu, 
  Sparkles,
  ChevronRight 
} from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";

// Prices stored as [minINR, maxINR] for conversion
const services = [
  {
    id: "graphic-design",
    icon: Palette,
    title: "Graphic Design",
    subtitle: "Brand Identity & Marketing",
    items: [
      { name: "Logo Design", priceRange: [8000, 25000] },
      { name: "Complete Brand Package", priceRange: [20000, 60000] },
      { name: "Brochure/Flyer Design", priceRange: [3000, 8000] },
      { name: "Packaging Design", priceRange: [12000, 40000] },
    ],
  },
  {
    id: "video-production",
    icon: Video,
    title: "Video Production",
    subtitle: "Motion Graphics & Promo",
    items: [
      { name: "Promotional Video (30-60 sec)", priceRange: [15000, 35000] },
      { name: "Product Demo Video", priceRange: [20000, 40000] },
      { name: "Logo Animation", priceRange: [5000, 15000] },
      { name: "Explainer Video (60-90 sec)", priceRange: [32000, 64000] },
    ],
  },
  {
    id: "content-services",
    icon: FileText,
    title: "Content Services",
    subtitle: "Writing & Strategy",
    items: [
      { name: "Website Content (per page)", priceRange: [1500, 3000] },
      { name: "Blog Writing (per article)", priceRange: [1000, 2500] },
      { name: "SEO Content Package", priceRange: [15000, 30000], suffix: "/mo" },
      { name: "Content Strategy", priceRange: [20000, 50000] },
    ],
  },
  {
    id: "social-media",
    icon: Share2,
    title: "Social Media",
    subtitle: "Design & Management",
    items: [
      { name: "Post Designs (10 posts)", priceRange: [5000, 12000] },
      { name: "Social Media Branding Kit", priceRange: [15000, 35000] },
      { name: "Basic Management (2 platforms)", priceRange: [12000, 20000], suffix: "/mo" },
      { name: "Premium Management (4+ platforms)", priceRange: [35000, 60000], suffix: "/mo" },
    ],
  },
  {
    id: "ui-ux-design",
    icon: Layout,
    title: "UI/UX Design",
    subtitle: "Web & Mobile Apps",
    items: [
      { name: "Website UI/UX (Basic)", priceRange: [15000, 30000] },
      { name: "Website UI/UX (Premium)", priceRange: [60000, 120000] },
      { name: "Mobile App UI/UX", priceRange: [25000, 200000] },
      { name: "Dashboard Design", priceRange: [40000, 80000] },
    ],
  },
  {
    id: "web-design",
    icon: Globe,
    title: "Web Design",
    subtitle: "Development & E-commerce",
    items: [
      { name: "Static Business Website", priceRange: [25000, 45000] },
      { name: "WordPress Website", priceRange: [35000, 65000] },
      { name: "Corporate Website", priceRange: [65000, 125000] },
      { name: "E-commerce Website", priceRange: [85000, 150000] },
    ],
  },
  {
    id: "web-apps",
    icon: Code,
    title: "Web Applications",
    subtitle: "Custom Development",
    items: [
      { name: "Basic Web App", priceRange: [75000, 150000] },
      { name: "Standard Web App", priceRange: [120000, 280000] },
      { name: "Enterprise Web App", priceRange: [280000, 640000] },
      { name: "SaaS Platform Design", priceRange: [80000, 150000] },
    ],
  },
  {
    id: "ai-chatbots",
    icon: Bot,
    title: "AI Chatbots",
    subtitle: "SKYE AI Wing",
    items: [
      { name: "Basic Chatbot", priceRange: [25000, 50000] },
      { name: "AI-Powered Chatbot", priceRange: [40000, 100000] },
      { name: "Enterprise AI Assistant", priceRange: [100000, 240000] },
      { name: "Custom AI Model Training", priceRange: null },
    ],
  },
  {
    id: "automation",
    icon: Cpu,
    title: "Process Automation",
    subtitle: "AI-Powered Workflows",
    items: [
      { name: "Basic Automation", priceRange: [30000, 75000] },
      { name: "Advanced Automation", priceRange: [60000, 120000] },
      { name: "Enterprise Automation", priceRange: [120000, 320000] },
      { name: "Predictive Analytics", priceRange: null },
    ],
  },
];

const Services = () => {
  const [activeService, setActiveService] = useState(services[0].id);
  const { formatPrice } = useCurrency();

  const active = services.find((s) => s.id === activeService)!;

  const formatPriceRange = (item: { priceRange: number[] | null; suffix?: string }) => {
    if (!item.priceRange) return "Custom Quote";
    const [min, max] = item.priceRange;
    const suffix = item.suffix || "";
    return `${formatPrice(min)} - ${formatPrice(max)}${suffix}`;
  };

  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            //Services
          </span>
          <h2 className="heading-lg mb-6">
            What We
            <br />
            <span className="text-gradient">Offer</span>
          </h2>
          <p className="body-lg max-w-2xl">
            Comprehensive design and AI solutions tailored to elevate your brand to the next level.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Service tabs */}
          <div className="lg:col-span-5 space-y-2" role="tablist" aria-label="Service categories">
            {services.map((service) => (
              <button
                key={service.id}
                role="tab"
                aria-selected={activeService === service.id}
                onClick={() => setActiveService(service.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 group flex items-center gap-4 ${
                  activeService === service.id
                    ? "border-primary bg-primary/10"
                    : "border-border/50 hover:border-primary/50 bg-card/30"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    activeService === service.id ? "bg-primary text-background" : "bg-muted"
                  }`}
                >
                  <service.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.subtitle}</p>
                </div>
                <ChevronRight
                  className={`w-5 h-5 transition-transform ${
                    activeService === service.id ? "text-primary rotate-90" : "text-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Service details */}
          <div className="lg:col-span-7">
            <div className="sticky top-8 p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                  <active.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{active.title}</h3>
                  <p className="text-muted-foreground">{active.subtitle}</p>
                </div>
              </div>

              <div className="space-y-4">
                {active.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-border/30 hover:border-primary/30 transition-colors"
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="text-primary font-semibold">{formatPriceRange(item)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-xl bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-semibold">Custom Requirements?</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Every project is unique. Scroll down to configure your custom package.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
