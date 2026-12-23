import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Layers, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { fetchWorks } from "@/lib/worksStore";
import { defaultWorks } from "@/data/defaultWorks";
import { WorkBlockRenderer } from "@/components/WorkBlockRenderer";
import type { ClientWork, WorkCategory } from "@/types/works";

const categories: Array<"All" | WorkCategory> = [
  "All",
  "Motion & Video",
  "Web & UI/UX",
  "Branding & Social",
  "Marketing Collaterals",
];

const spanToClass: Record<number, string> = {
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  12: "md:col-span-12",
};

const SelectedWorks = () => {
  const [works, setWorks] = useState<ClientWork[]>(defaultWorks);
  const [activeCategory, setActiveCategory] = useState<"All" | WorkCategory>("All");
  const [selectedWork, setSelectedWork] = useState<ClientWork | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchWorks().then(({ works: loaded }) => {
      if (mounted) setWorks(loaded);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const visibleWorks = works
    .filter((w) => w.isPublished && w.showOnHome)
    .filter((w) => activeCategory === "All" || w.category === activeCategory);

  return (
    <section id="work" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
              //Primary Clients &amp; Selected Work
            </span>
            <h2 className="heading-lg mb-4">
              Trusted by <br />
              <span className="text-gradient">Industry Builders</span>
            </h2>
            <p className="body-lg max-w-2xl">
              From venture studios and enterprise AI platforms to global diaspora communities — explore
              our featured engagements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="outline" className="rounded-full border-border/60 hover:border-primary">
              <Link to="/clients">
                All Clients
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter client works">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-card/60 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {visibleWorks.map((work) => (
            <article
              key={work.id}
              className={`group relative rounded-2xl border border-border/50 bg-card/60 hover:border-primary/50 transition-all duration-300 p-6 md:p-7 flex flex-col justify-between gap-6 ${
                spanToClass[work.gridSpan] || "md:col-span-6"
              }`}
            >
              <div className="space-y-4">
                {/* Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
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

                {/* Title & Scope */}
                <div>
                  <h3 className="text-xl md:text-2xl font-display font-bold tracking-tight group-hover:text-primary transition-colors">
                    {work.clientName}
                  </h3>
                  <p className="text-sm font-medium text-primary/90 mt-1">{work.title}</p>
                </div>

                {/* Summary */}
                <p className="text-sm text-muted-foreground leading-relaxed">{work.summary}</p>

                {/* Service Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {work.services.map((service) => (
                    <span
                      key={service}
                      className="text-xs px-2.5 py-1 rounded-md bg-background/70 border border-border/50 text-muted-foreground"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cover or Compact Block Previews */}
              <div className="space-y-3">
                {work.coverImage && (
                  <div className="rounded-xl overflow-hidden border border-border/40">
                    <img
                      src={work.coverImage}
                      alt={work.clientName}
                      className="w-full h-40 object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                {work.blocks.slice(0, 2).map((block) => (
                  <WorkBlockRenderer key={block.id} block={block} compact />
                ))}

                {/* Card Actions */}
                <div className="pt-3 border-t border-border/40 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {work.linkedinUrl && (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="rounded-full h-8 px-3 text-xs border-border/60 hover:border-primary/60 hover:bg-primary/10"
                      >
                        <a
                          href={work.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${work.clientName} on LinkedIn`}
                        >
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
                        <a
                          href={work.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${work.clientName} website`}
                        >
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
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study / Modular Blocks Modal */}
      <Dialog open={!!selectedWork} onOpenChange={(open) => !open && setSelectedWork(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-card border-border">
          {selectedWork && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/15 text-primary">
                    {selectedWork.category}
                  </span>
                  {selectedWork.services.map((s) => (
                    <span key={s} className="text-xs text-muted-foreground">
                      • {s}
                    </span>
                  ))}
                </div>
                <DialogTitle className="text-2xl font-display">
                  {selectedWork.clientName} — {selectedWork.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground pt-1">
                  {selectedWork.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-2">
                {selectedWork.coverImage && (
                  <img
                    src={selectedWork.coverImage}
                    alt={selectedWork.clientName}
                    className="w-full max-h-72 object-cover rounded-xl border border-border/50"
                  />
                )}
                {selectedWork.blocks.map((block) => (
                  <WorkBlockRenderer key={block.id} block={block} />
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/50">
                {selectedWork.linkedinUrl && (
                  <Button asChild variant="outline" size="sm" className="rounded-full">
                    <a href={selectedWork.linkedinUrl} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-4 h-4 mr-2 text-primary" />
                      View LinkedIn
                    </a>
                  </Button>
                )}
                {selectedWork.websiteUrl && (
                  <Button asChild size="sm" className="rounded-full">
                    <a href={selectedWork.websiteUrl} target="_blank" rel="noopener noreferrer">
                      Visit Website
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default SelectedWorks;
