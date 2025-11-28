const items = [
  "DESIGN",
  "BRANDING",
  "UI/UX",
  "WEB DEVELOPMENT",
  "AI SOLUTIONS",
  "AUTOMATION",
  "CONTENT",
  "SOCIAL MEDIA",
];

const Marquee = () => {
  return (
    <div className="py-8 border-y border-border/30 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <span
            key={index}
            className="mx-8 text-2xl md:text-3xl font-bold font-display text-muted-foreground/30 hover:text-primary/50 transition-colors cursor-default"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
