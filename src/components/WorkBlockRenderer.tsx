import { ExternalLink, Figma, Instagram, Play, Quote, Sparkles } from "lucide-react";
import type { WorkBlock } from "@/types/works";

function getFigmaEmbedUrl(url: string): string {
  if (!url) return "";
  if (url.includes("figma.com/embed")) return url;
  return `https://www.figma.com/embed?embed_host=skydesign&url=${encodeURIComponent(url)}`;
}

function getInstagramEmbedUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!match?.[1]) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

export const WorkBlockRenderer = ({
  block,
  compact = false,
}: {
  block: WorkBlock;
  compact?: boolean;
}) => {
  if (block.type === "figma") {
    const embedUrl = block.url ? getFigmaEmbedUrl(block.url) : "";
    if (compact) {
      return (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/5 px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0">
              <Figma className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground truncate">
                {block.title || "Interactive Figma Prototype"}
              </p>
              <p className="text-muted-foreground truncate">{block.caption || "Click card to inspect live canvas"}</p>
            </div>
          </div>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-primary/15 text-primary shrink-0">
            Figma
          </span>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border border-primary/30 bg-card/80 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-background/40">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Figma className="w-4 h-4 text-primary" />
            <span>{block.title || "Figma Prototype"}</span>
          </div>
          {block.url && (
            <a
              href={block.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
            >
              Open in Figma
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
        {embedUrl ? (
          <iframe
            title={block.title || "Figma Embed"}
            src={embedUrl}
            className="w-full h-[380px] bg-black"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <div className="p-6 text-xs text-muted-foreground">No Figma URL provided.</div>
        )}
        {block.caption && (
          <p className="px-4 py-2.5 text-xs text-muted-foreground border-t border-border/40">
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "instagram_reel") {
    const embedUrl = block.url ? getInstagramEmbedUrl(block.url) : null;
    if (compact) {
      return (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-pink-500/30 bg-gradient-to-r from-pink-500/10 via-primary/10 to-transparent px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
              <Play className="w-3.5 h-3.5 fill-current" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground truncate">
                {block.title || "Instagram Reel Showcase"}
              </p>
              <p className="text-muted-foreground truncate">{block.caption || "9:16 Vertical Reel"}</p>
            </div>
          </div>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-300 shrink-0">
            Reel
          </span>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border border-pink-500/30 bg-card/80 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-background/40">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Instagram className="w-4 h-4 text-pink-400" />
            <span>{block.title || "Instagram Reel"}</span>
          </div>
          {block.url && (
            <a
              href={block.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-pink-400 hover:underline"
            >
              Watch on Instagram
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
        {embedUrl ? (
          <div className="flex justify-center bg-black/60 p-4">
            <iframe
              title={block.title || "Instagram Reel"}
              src={embedUrl}
              className="w-full max-w-[340px] h-[520px] rounded-xl border border-border/40 bg-black"
              allowTransparency
              loading="lazy"
            />
          </div>
        ) : (
          <div className="p-6 text-xs text-muted-foreground">
            Invalid Reel URL.{" "}
            {block.url && (
              <a href={block.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                Open link
              </a>
            )}
          </div>
        )}
        {block.caption && (
          <p className="px-4 py-2.5 text-xs text-muted-foreground border-t border-border/40">
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "metrics") {
    const items = block.metrics || [];
    if (items.length === 0) return null;
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-border/50 bg-background/60 px-3 py-2.5"
          >
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              {item.label}
            </p>
            <p className="text-sm font-semibold text-foreground mt-0.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="truncate">{item.value}</span>
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "media" && block.url) {
    if (compact) {
      return (
        <div className="rounded-xl overflow-hidden border border-border/50 bg-background/40">
          {block.mediaType === "video" ? (
            <video
              src={block.url}
              className="w-full h-36 object-cover"
              muted
              playsInline
              loop
              autoPlay
            />
          ) : (
            <img
              src={block.url}
              alt={block.title || block.caption || "Project media"}
              className="w-full h-36 object-cover"
              loading="lazy"
            />
          )}
        </div>
      );
    }

    return (
      <figure className="rounded-2xl overflow-hidden border border-border/50 bg-card/80">
        {block.mediaType === "video" ? (
          <video src={block.url} controls playsInline className="w-full max-h-[460px] bg-black" />
        ) : (
          <img
            src={block.url}
            alt={block.title || block.caption || "Project media"}
            className="w-full max-h-[460px] object-cover"
          />
        )}
        {(block.title || block.caption) && (
          <figcaption className="px-4 py-3 text-xs text-muted-foreground border-t border-border/40">
            {block.title && <span className="font-semibold text-foreground mr-2">{block.title}</span>}
            {block.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (block.type === "quote" && block.quoteText) {
    return (
      <blockquote className="rounded-xl border border-primary/25 bg-primary/5 p-4 space-y-2">
        <div className="flex items-start gap-2.5">
          <Quote className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-foreground italic leading-relaxed">“{block.quoteText}”</p>
        </div>
        {block.quoteAuthor && (
          <p className="text-xs text-muted-foreground pl-6">— {block.quoteAuthor}</p>
        )}
      </blockquote>
    );
  }

  if (block.type === "link" && block.url) {
    return (
      <a
        href={block.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/60 hover:border-primary/60 px-4 py-3 text-sm font-medium transition-colors"
      >
        <span>{block.title || "View Live Deliverable"}</span>
        <ExternalLink className="w-4 h-4 text-primary shrink-0" />
      </a>
    );
  }

  return null;
};
