import { useState } from "react";
import { Check, ChevronDown, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Currency = "INR" | "USD" | "EUR" | "GBP";

const currencyRates: Record<Currency, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
};

const currencySymbols: Record<Currency, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

const serviceCategories = [
  {
    id: "design",
    name: "Design Services",
    services: [
      { id: "logo", name: "Logo Design", basePrice: 8000 },
      { id: "brand", name: "Complete Branding", basePrice: 20000 },
      { id: "brochure", name: "Brochure/Flyer", basePrice: 3000 },
      { id: "packaging", name: "Packaging Design", basePrice: 12000 },
    ],
  },
  {
    id: "video",
    name: "Video Production",
    services: [
      { id: "promo", name: "Promotional Video", basePrice: 15000 },
      { id: "demo", name: "Product Demo", basePrice: 20000 },
      { id: "logo-anim", name: "Logo Animation", basePrice: 5000 },
      { id: "explainer", name: "Explainer Video", basePrice: 32000 },
    ],
  },
  {
    id: "web",
    name: "Web Solutions",
    services: [
      { id: "website-basic", name: "Basic Website (1-5 pages)", basePrice: 25000 },
      { id: "website-corp", name: "Corporate Website", basePrice: 65000 },
      { id: "ecommerce", name: "E-commerce Website", basePrice: 85000 },
      { id: "webapp", name: "Web Application", basePrice: 75000 },
    ],
  },
  {
    id: "uiux",
    name: "UI/UX Design",
    services: [
      { id: "ui-web", name: "Website UI/UX", basePrice: 15000 },
      { id: "ui-mobile", name: "Mobile App UI/UX", basePrice: 25000 },
      { id: "ui-dashboard", name: "Dashboard Design", basePrice: 40000 },
      { id: "ui-saas", name: "SaaS Platform", basePrice: 80000 },
    ],
  },
  {
    id: "content",
    name: "Content & Social",
    services: [
      { id: "content-web", name: "Website Content (5 pages)", basePrice: 7500 },
      { id: "seo-pkg", name: "SEO Content Package", basePrice: 15000 },
      { id: "social-design", name: "Social Media Kit", basePrice: 15000 },
      { id: "social-mgmt", name: "Social Media Management/mo", basePrice: 12000 },
    ],
  },
  {
    id: "ai",
    name: "AI & Automation",
    services: [
      { id: "chatbot-basic", name: "Basic Chatbot", basePrice: 25000 },
      { id: "chatbot-ai", name: "AI-Powered Chatbot", basePrice: 40000 },
      { id: "automation", name: "Process Automation", basePrice: 30000 },
      { id: "ai-enterprise", name: "Enterprise AI Solution", basePrice: 100000 },
    ],
  },
];

const ServiceConfigurator = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [expandedCategory, setExpandedCategory] = useState<string | null>("design");
  const [currency, setCurrency] = useState<Currency>("INR");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    let total = 0;
    serviceCategories.forEach((cat) => {
      cat.services.forEach((service) => {
        if (selectedServices.includes(service.id)) {
          total += service.basePrice;
        }
      });
    });
    return total;
  };

  const getSelectedServiceNames = () => {
    const names: string[] = [];
    serviceCategories.forEach((cat) => {
      cat.services.forEach((service) => {
        if (selectedServices.includes(service.id)) {
          names.push(service.name);
        }
      });
    });
    return names;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      toast({
        title: "Please select at least one service",
        variant: "destructive",
      });
      return;
    }
    if (!formData.name || !formData.email) {
      toast({
        title: "Please fill in required fields",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Quote Request Sent!",
      description: "We'll get back to you within 24 hours.",
    });
  };

  const formatPrice = (price: number) => {
    const convertedPrice = price * currencyRates[currency];
    const locale = currency === "INR" ? "en-IN" : "en-US";
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(convertedPrice);
  };

  return (
    <section id="configurator" className="section-padding bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            //Configure Your Package
          </span>
          <h2 className="heading-lg mb-6">
            Build Your
            <br />
            <span className="text-gradient">Custom Solution</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto mb-6">
            Select the services you need and get an instant estimate. Our team will reach out with a
            detailed proposal.
          </p>
          
          {/* Currency Selector */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-sm text-muted-foreground">Currency:</span>
            <Select value={currency} onValueChange={(value: Currency) => setCurrency(value)}>
              <SelectTrigger className="w-32 bg-card/50 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="INR">🇮🇳 INR (₹)</SelectItem>
                <SelectItem value="USD">🇺🇸 USD ($)</SelectItem>
                <SelectItem value="EUR">🇪🇺 EUR (€)</SelectItem>
                <SelectItem value="GBP">🇬🇧 GBP (£)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Service selector */}
          <div className="lg:col-span-7 space-y-4">
            {serviceCategories.map((category) => (
              <div
                key={category.id}
                className="border border-border/50 rounded-xl overflow-hidden bg-card/50"
              >
                <button
                  onClick={() =>
                    setExpandedCategory(expandedCategory === category.id ? null : category.id)
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
                >
                  <span className="font-semibold">{category.name}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform ${
                      expandedCategory === category.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedCategory === category.id && (
                  <div className="p-4 pt-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          selectedServices.includes(service.id)
                            ? "border-primary bg-primary/10"
                            : "border-border/50 hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm">{service.name}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              From {formatPrice(service.basePrice)}
                            </p>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                              selectedServices.includes(service.id)
                                ? "bg-primary border-primary"
                                : "border-muted-foreground"
                            }`}
                          >
                            {selectedServices.includes(service.id) && (
                              <Check className="w-3 h-3 text-background" />
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quote summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-8 p-6 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg">Your Custom Package</h3>
              </div>

              {selectedServices.length > 0 ? (
                <div className="space-y-3 mb-6">
                  {getSelectedServiceNames().map((name, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-primary" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm mb-6">
                  Select services from the left to build your package.
                </p>
              )}

              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mb-6">
                <p className="text-sm text-muted-foreground">Estimated Starting Price</p>
                <p className="text-3xl font-bold text-primary">{formatPrice(calculateTotal())}</p>
                <p className="text-xs text-muted-foreground mt-1">Final price varies based on requirements</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background/50 border-border/50"
                />
                <Input
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background/50 border-border/50"
                />
                <Input
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-background/50 border-border/50"
                />
                <Textarea
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background/50 border-border/50 min-h-[100px]"
                />
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Request Quote
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceConfigurator;
