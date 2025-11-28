import { Search, Palette, Rocket } from "lucide-react";

const phases = [
  {
    number: "01",
    title: "Discover & Analyze",
    description:
      "We immerse ourselves in your story, vision, and goals. Through collaborative brainstorming, we uncover the unique elements that make you stand out.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design & Implement",
    description:
      "Creativity meets precision. We transform concepts into visually striking designs that capture your essence with carefully considered typography, colors, and layouts.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Deliver & Monitor",
    description:
      "We focus on precision execution, ensuring your project is fully functional, optimized, and ready to make an impact with lasting impression.",
    icon: Rocket,
  },
];

const Approach = () => {
  return (
    <section className="section-padding bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            //Approach
          </span>
          <h2 className="heading-lg mb-6">
            Three Phases to
            <br />
            <span className="text-gradient">Transform Your Vision</span>
          </h2>
          <p className="body-lg max-w-2xl">
            Emerging from the creative heart of Macedonia and merging seamlessly with the vibrant
            novelty from India, we amalgamate the essence of two cultural dynamos.
          </p>
        </div>

        {/* Phases grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {phases.map((phase, index) => (
            <div
              key={phase.number}
              className="group relative p-8 rounded-2xl border border-border/50 bg-card/50 hover:border-primary/50 hover:bg-card transition-all duration-500"
            >
              {/* Number */}
              <span className="absolute -top-4 -left-2 text-7xl font-bold text-primary/10 font-display">
                {phase.number}
              </span>

              {/* Icon */}
              <div className="relative z-10 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <phase.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-4 relative z-10">{phase.title}</h3>
              <p className="text-muted-foreground relative z-10 leading-relaxed">
                {phase.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;
