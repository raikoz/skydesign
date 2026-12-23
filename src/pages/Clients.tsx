import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  Coffee,
  Building2,
  FlaskConical,
  Briefcase,
  Zap,
  Globe,
  Users,
  ShoppingBag,
  Database,
  Linkedin,
  ExternalLink,
  Layers,
} from "lucide-react";
import { fetchWorks } from "@/lib/worksStore";
import { defaultWorks } from "@/data/defaultWorks";
import { WorkBlockRenderer } from "@/components/WorkBlockRenderer";
import type { ClientWork } from "@/types/works";

const partnerClients = [
  { name: "Koraput Coffee Development Trust", category: "Sustainability Partner", icon: Coffee, size: "large", className: "col-span-1 md:col-span-2 row-span-2" },
  { name: "Kunsquad", icon: Users, size: "small" },
  { name: "School of SDR", category: "Education Tech", icon: Building2, size: "wide", className: "col-span-1 md:col-span-2" },
  { name: "Soroco", category: "Enterprise AI", icon: Zap, size: "tall", className: "row-span-2" },
  { name: "Ibiza Spine", icon: FlaskConical, size: "small" },
  { name: "Cafe Sundowner", icon: Coffee, size: "small" },
  { name: "House of Polish", icon: Building2, size: "small" },
  { name: "Antbox", icon: Database, size: "small" },
  { name: "Cowbit", category: "Blockchain Solutions", icon: Globe, size: "wide", className: "col-span-1 md:col-span-2" },
  { name: "Azydo", category: "Scientific Data Analysis", icon: FlaskConical, size: "tall", className: "row-span-2 bg-primary/10 border-primary/20" },
  { name: "Emric", icon: Zap, size: "small" },
  { name: "Yamabuki", icon: Briefcase, size: "small" },
  { name: "Hewn", icon: Building2, size: "small" },
  { name: "Koko", icon: Users, size: "small" },
  { name: "Blank Can", icon: ShoppingBag, size: "small" },
  { name: "Promit Pattnaik", icon: Users, size: "small" },
  { name: "RapidXL", icon: Zap, size: "small" },
  { name: "PioneerIT Systems", icon: Database, size: "small" },
  { name: "TalentResources", icon: Users, size: "small" },
  { name: "Soods Press", icon: Briefcase, size: "small" },
  { name: "Prelooks", icon: ShoppingBag, size: "small" },
  { name: "The Secret Society", icon: Briefcase, size: "small" },
];

const spanToClass: Record<number, string> = {
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  12: "md:col-span-12",
};

const Clients = () => {
  const navigate = useNavigate();
  const [works, setWorks] = useState<ClientWork[]>(defaultWorks);
  const [selectedWork, setSelectedWork] = useState<ClientWork | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchWorks().then(({ works: loaded }) => setWorks(loaded));
  }, []);

  const handleStartProject = () => {
    navigate("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const publishedWorks = works.filter((w) => w.isPublished);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <CustomCursor />
      <Navbar />

      <section className="pt-32 pb-16 md:pt-44 md:pb-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:mb-20">
            <h1 className="heading-xl mb-6 animate-fade-up">
              TRUSTED <br />
              BY <span className="text-primary">VISIONARIES</span>
            </h1>
            <p className="body-lg max-w-2xl animate-fade-up stagger-1 pl-1 border-l-2 border-primary/50 ml-1">
              We collaborate with the avant-garde of the industry. From venture studios and AI
              platforms to established enterprises, our partners are unified by a desire to reshape
              the future through AI and design.
            </p>
          </div>

          {/* Primary Clients Showcase */}
          <div className="mb-20">
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-6 block">
              //Primary Clients &amp; Featured Engagements
            </span>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {publishedWorks.map((work) => (
                <article
                  key={work.id}
                  className={`group rounded-2xl border border-border/50 bg-card/70 hover:border-primary/50 transition-all duration-300 p-6 md:p-7 flex flex-col justify-between gap-5 ${
                    spanToClass[work.gridSpan] || "md:col-span-6"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                        {work.category}
                      </span>
                      {work.blocks.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Layers className="w-3.5 h-3.5 text-primary/80" />
                          {work.blocks.length} block{work.blocks.length === 1 ? "" : "s"}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-xl md:text-2xl font-display font-bold group-hover:text-primary transition-colors">
                        {work.clientName}
                      </h2>
                      <p className="text-sm font-medium text-primary/90 mt-1">{work.title}</p>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">{work.summary}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {work.services.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-2.5 py-1 rounded-md bg-background/70 border border-border/50 text-muted-foreground"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border/40 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {work.linkedinUrl && (
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="rounded-full h-8 px-3 text-xs border-border/60 hover:border-primary/60 hover:bg-primary/10"
                        >
                          <a href={work.linkedinUrl} target="_blank" rel="noopener noreferrer">
                            <Linkedin className="w-3.5 h-3.5 mr-1.5 text-primary" />
                            LinkedIn
                          </a>
                        </Button>
                      )}
                      {work.websiteUrl && (
                        <Button
                          asChild
                          variant="ghost"
                          size="sm"
                          className="rounded-full h-8 px-3 text-xs text-muted-foreground hover:text-foreground"
                        >
                          <a href={work.websiteUrl} target="_blank" rel="noopener noreferrer">
                            Website
                            <ExternalLink className="w-3 h-3 ml-1.5" />
                          </a>
                        </Button>
                      )}
                    </div>

                    {work.blocks.length > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedWork(work)}
                        className="rounded-full h-8 px-3 text-xs text-primary hover:bg-primary/10"
                      >
                        Inspect Work →
                      </Button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Broader Partner Network */}
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-6 block">
              //Extended Partner Network
            </span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {partnerClients.map((client, index) => (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-6 md:p-8 hover:border-primary/50 transition-all duration-300 ${
                    client.className || ""
                  }`}
                >
                  <div className="h-full flex flex-col justify-between relative z-10">
                    <div className={`mb-4 ${client.size === "large" ? "mb-auto" : ""}`}>
                      <client.icon
                        className="w-8 h-8 md:w-10 md:h-10 text-primary/80 group-hover:text-primary transition-colors duration-300"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-display font-semibold tracking-tight group-hover:text-primary transition-colors duration-300 ${
                          client.size === "large" || client.size === "tall"
                            ? "text-2xl md:text-3xl"
                            : "text-lg md:text-xl"
                        }`}
                      >
                        {client.name}
                      </h3>
                      {client.category && (
                        <p className="text-sm text-muted-foreground mt-2">{client.category}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 border-t border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="heading-lg">
            READY TO <br />
            BUILD THE <span className="text-gradient">FUTURE?</span>
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Join the visionaries transforming their industries with Sky Design Studio.
          </p>
          <div>
            <Button
              size="lg"
              onClick={handleStartProject}
              className="rounded-full px-8 py-6 text-lg group"
            >
              Start a Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Work Details Modal */}
      <Dialog open={!!selectedWork} onOpenChange={(open) => !open && setSelectedWork(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-card border-border">
          {selectedWork && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display">
                  {selectedWork.clientName} — {selectedWork.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground pt-1">
                  {selectedWork.summary}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                {selectedWork.blocks.map((block) => (
                  <WorkBlockRenderer key={block.id} block={block} />
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  );
};

export default Clients;
