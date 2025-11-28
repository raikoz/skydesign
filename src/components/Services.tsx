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

const services = [
  {
    id: "graphic-design",
    icon: Palette,
    title: "Graphic Design",
    subtitle: "Brand Identity & Marketing",
    items: [
      { name: "Logo Design", price: "₹8,000 - ₹25,000" },
      { name: "Complete Brand Package", price: "₹20,000 - ₹60,000" },
      { name: "Brochure/Flyer Design", price: "₹3,000 - ₹8,000" },
      { name: "Packaging Design", price: "₹12,000 - ₹40,000" },
    ],
  },
  {
    id: "video-production",
    icon: Video,
    title: "Video Production",
    subtitle: "Motion Graphics & Promo",
    items: [
      { name: "Promotional Video (30-60 sec)", price: "₹15,000 - ₹35,000" },
      { name: "Product Demo Video", price: "₹20,000 - ₹40,000" },
      { name: "Logo Animation", price: "₹5,000 - ₹15,000" },
      { name: "Explainer Video (60-90 sec)", price: "₹32,000 - ₹64,000" },
    ],
  },
  {
    id: "content-services",
    icon: FileText,
    title: "Content Services",
    subtitle: "Writing & Strategy",
    items: [
      { name: "Website Content (per page)", price: "₹1,500 - ₹3,000" },
      { name: "Blog Writing (per article)", price: "₹1,000 - ₹2,500" },
      { name: "SEO Content Package", price: "₹15,000 - ₹30,000/mo" },
      { name: "Content Strategy", price: "₹20,000 - ₹50,000" },
    ],
  },
  {
    id: "social-media",
    icon: Share2,
    title: "Social Media",
    subtitle: "Design & Management",
    items: [
      { name: "Post Designs (10 posts)", price: "₹5,000 - ₹12,000" },
      { name: "Social Media Branding Kit", price: "₹15,000 - ₹35,000" },
      { name: "Basic Management (2 platforms)", price: "₹12,000 - ₹20,000/mo" },
      { name: "Premium Management (4+ platforms)", price: "₹35,000 - ₹60,000/mo" },
    ],
  },
  {
    id: "ui-ux-design",
    icon: Layout,
    title: "UI/UX Design",
    subtitle: "Web & Mobile Apps",
    items: [
      { name: "Website UI/UX (Basic)", price: "₹15,000 - ₹30,000" },
      { name: "Website UI/UX (Premium)", price: "₹60,000 - ₹1,20,000" },
      { name: "Mobile App UI/UX", price: "₹25,000 - ₹2,00,000" },
      { name: "Dashboard Design", price: "₹40,000 - ₹80,000" },
    ],
  },
  {
    id: "web-design",
    icon: Globe,
    title: "Web Design",
    subtitle: "Development & E-commerce",
    items: [
      { name: "Static Business Website", price: "₹25,000 - ₹45,000" },
      { name: "WordPress Website", price: "₹35,000 - ₹65,000" },
      { name: "Corporate Website", price: "₹65,000 - ₹1,25,000" },
      { name: "E-commerce Website", price: "₹85,000 - ₹1,50,000" },
    ],
  },
  {
    id: "web-apps",
    icon: Code,
    title: "Web Applications",
    subtitle: "Custom Development",
    items: [
      { name: "Basic Web App", price: "₹75,000 - ₹1,50,000" },
      { name: "Standard Web App", price: "₹1,20,000 - ₹2,80,000" },
      { name: "Enterprise Web App", price: "₹2,80,000 - ₹6,40,000" },
      { name: "SaaS Platform Design", price: "₹80,000 - ₹1,50,000" },
    ],
  },
  {
    id: "ai-chatbots",
    icon: Bot,
    title: "AI Chatbots",
    subtitle: "SKYE AI Wing",
    items: [
      { name: "Basic Chatbot", price: "₹25,000 - ₹50,000" },
      { name: "AI-Powered Chatbot", price: "₹40,000 - ₹1,00,000" },
      { name: "Enterprise AI Assistant", price: "₹1,00,000 - ₹2,40,000" },
      { name: "Custom AI Model Training", price: "Custom Quote" },
    ],
  },
  {
    id: "automation",
    icon: Cpu,
    title: "Process Automation",
    subtitle: "AI-Powered Workflows",
    items: [
      { name: "Basic Automation", price: "₹30,000 - ₹75,000" },
      { name: "Advanced Automation", price: "₹60,000 - ₹1,20,000" },
      { name: "Enterprise Automation", price: "₹1,20,000 - ₹3,20,000" },
      { name: "Predictive Analytics", price: "Custom Quote" },
    ],
  },
];

const Services = () => {
  const [activeService, setActiveService] = useState(services[0].id);

  const active = services.find((s) => s.id === activeService)!;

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
          <div className="lg:col-span-5 space-y-2">
            {services.map((service) => (
              <button
                key={service.id}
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
                    <span className="text-primary font-semibold">{item.price}</span>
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
