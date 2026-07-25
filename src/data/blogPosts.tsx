import {
    Palette, Brain, Rocket, Code, Sparkles, Users,
    Layers, Workflow, CheckCircle, Zap, Monitor, Smartphone,
    BarChart, ArrowRight, Layout, LayoutTemplate, Box, Type, MousePointer,
    Search
} from "lucide-react";
import { BentoGrid, BentoCard, ComparisonTable, QuoteBlock, VisualCard } from "@/components/blog/BlogVisuals";
import type { LucideIcon } from "lucide-react";

interface BlogPost {
    id: string;
    category: string;
    title: string;
    description: string;
    icon: LucideIcon;
    color: string;
    readTime: string;
    content: React.ReactNode;
    summary: string;
}

export const blogPosts: BlogPost[] = [
    {
        id: "founder-led-design",
        category: "Design Philosophy",
        title: "The Era of Founder-Led Design",
        description: "Why the most successful modern startups have design at their core, driven by founders who obsess over pixel-perfect experiences.",
        icon: Palette,
        color: "from-purple-500/20 to-blue-500/20",
        readTime: "8 min read",
        summary: "Modern startups succeed by placing design at the core of their strategy. Founder-led design ensures that user experience is a primary differentiator, not an afterthought, creating products with soul and high fidelity.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">The Shift in Startup Culture</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    In the early 2010s, "Move fast and break things" was the mantra. Engineering led the charge, and design was often an afterthought—a coat of paint applied before shipping. Today, that playbook is obsolete. We are witnessing the rise of the founder-designer: leaders like Brian Chesky (Airbnb) and Dylan Field (Figma) who understand that design isn't just how it looks, but how it works.
                </p>

                <QuoteBlock
                    text="Design is not just what it looks like and feels like. Design is how it works."
                    author="Steve Jobs"
                />

                <div className="my-12 p-8 bg-card border border-border rounded-xl">
                    <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <Zap className="text-primary" /> Why Speed Matters
                    </h3>
                    <p className="text-muted-foreground mb-4">
                        Founders who prioritize design ship faster because they clarify intent *before* writing code. A high-fidelity prototype answers questions that would otherwise take weeks of development to uncover.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <div className="p-4 bg-muted/50 rounded-lg">
                            <h4 className="font-semibold text-foreground mb-2">Traditional Method</h4>
                            <p className="text-sm">Idea → Spec → Code → QA → Design Polish → Ship</p>
                        </div>
                        <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                            <h4 className="font-semibold text-primary mb-2">Founder-Led Design</h4>
                            <p className="text-sm text-foreground">Idea → High-Fidelity Prototype → Code → Ship</p>
                        </div>
                    </div>
                </div>

                <h3 className="text-2xl font-bold mb-6">The Anatomy of Founder-Led Design</h3>
                <p className="mb-6 text-muted-foreground">
                    It's about the micro-interactions. The way a button feels when clicked. The typography scaling. These aren't trivial details; they signal quality and care to the user. When a founder obsesses over these details, it permeates the entire company culture.
                </p>

                <BentoGrid className="max-w-4xl mx-auto my-12">
                    <BentoCard
                        title="Visual Hierarchy"
                        description="Guiding the user's eye naturally through layout and contrast."
                        className="md:col-span-2 bg-gradient-to-br from-card to-muted"
                        icon={LayoutTemplate}
                        cta="Learn more"
                        href="#"
                    >
                        <div className="absolute right-0 bottom-0 w-32 h-32 bg-primary/10 rounded-tl-3xl" />
                    </BentoCard>
                    <BentoCard
                        title="Typography"
                        description="Using type as a structural element, not just text."
                        className="md:col-span-1 bg-card"
                        icon={Type}
                    />
                    <BentoCard
                        title="Micro-interactions"
                        description="Delightful feedback loops that make software feel alive."
                        className="md:col-span-1 bg-card"
                        icon={MousePointer}
                    />
                    <BentoCard
                        title="Consistency"
                        description="A shared language across every touchpoint."
                        className="md:col-span-2 bg-gradient-to-bl from-card to-accent/10"
                        icon={Box}
                    />
                </BentoGrid>

                <h3 className="text-2xl font-bold mb-6">Why Design is the Moat</h3>
                <p className="mb-6 text-muted-foreground">
                    In an era where AI can generate code and commoditize backend infrastructure, the user interface remains the primary differentiator. Founder-led design agencies aren't just vendors; they are strategic partners who help visionary founders translate abstract ideas into tangible, high-fidelity products.
                </p>

                <ComparisonTable
                    headers={["Feature", "Engineering-Led", "Design-Led"]}
                    rows={[
                        ["Primary Focus", "Functionality & Scale", "User Experience & Emotion"],
                        ["Iteration Cycle", "Weeks (Code-heavy)", "Days (Prototype-heavy)"],
                        ["User Feedback", "Post-launch metrics", "Pre-code usability testing"],
                        ["differentiation", "Feature set", "Brand feel & usability"]
                    ]}
                />

                <h2 className="text-3xl font-display font-bold mt-12 mb-6">Conclusion</h2>
                <p className="text-lg/relaxed text-muted-foreground">
                    The next unicorn won't just have clean code; it will have a soul. That soul is crafted through design. As we move forward, the most valuable skill for a founder won't just be writing the check or code, but envisioning the experience.
                </p>
            </>
        )
    },
    {
        id: "generative-interfaces",
        category: "AI & Creativity",
        title: "Generative Interfaces",
        description: "Moving beyond static UI to adaptive, AI-generated layouts that respond to user intent in real-time.",
        icon: Brain,
        color: "from-emerald-500/20 to-teal-500/20",
        readTime: "7 min read",
        summary: "Generative UI moves us from static screens to real-time, adaptive interfaces based on user intent. Designers shift from crafting individual screens to defining the systems and visual languages that AI uses to build these experiences.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">Beyond Static Screens</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    For decades, we've designed static screens. A dashboard looks the same for User A as it does for User B. Generative UI changes this paradigm. Imagine an interface that constructs itself in real-time based on what the user needs <em>right now</em>. This isn't just personalization; it's architectural fluidity.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
                    {[
                        { title: "Static UI", desc: "Pre-defined layouts. One size fits all.", icon: Layout },
                        { title: "Adaptive UI", desc: "Responsive breakpoints. Mobile vs Desktop.", icon: Smartphone },
                        { title: "Generative UI", desc: "AI-composed layouts based on intent.", icon: Sparkles }
                    ].map((item, i) => (
                        <div key={i} className="bg-card border border-border p-6 rounded-xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                            <item.icon className="w-8 h-8 text-primary mb-4" />
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <h3 className="text-2xl font-bold mb-4">Intent-Based Design</h3>
                <p className="mb-6 text-muted-foreground">
                    Instead of clicking through menus, a user expresses an intent: "Show me my sales performance for Q3 compared to last year." The AI doesn't just fetch data; it generates a unique chart and layout specifically optimized to answer that question.
                </p>

                <VisualCard title="Contextual Adaptation" subtitle="An interface that learns" className="h-64 my-8 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-32 h-32">
                            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
                            <Brain className="w-full h-full text-primary relative z-10" />
                        </div>
                    </div>
                </VisualCard>

                <h3 className="text-2xl font-bold mb-6">The Role of the Designer</h3>
                <p className="mb-6 text-muted-foreground">
                    Does this replace designers? No. It elevates them. We stop designing screens and start designing systems and constraints. We define the visual language that the AI uses to compose the interface.
                </p>

                <QuoteBlock
                    text="AI will not replace designers. Designers who use AI will replace designers who don't."
                    author="Industry Maxim"
                />
            </>
        )
    },
    {
        id: "roi-of-aesthetics",
        category: "Business of Design",
        title: "ROI of Aesthetics",
        description: "Quantifying the impact of premium design on conversion rates, brand perception, and customer lifetime value.",
        icon: Rocket,
        color: "from-orange-500/20 to-red-500/20",
        readTime: "9 min read",
        summary: "Premium design directly boosts business metrics. The aesthetic-usability effect increases user trust and adoption, leading to higher conversion rates and reduced churn. Good design is a high-ROI investment.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">The Aesthetic-Usability Effect</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    Users perceive attractive products as more usable. This psychological phenomenon means that investing in high-end visuals actually reduces friction in user adoption. It buoys trust. When a user lands on a site that feels premium, they subconsciously infer that the underlying technology is robust and secure.
                </p>

                <div className="grid md:grid-cols-2 gap-8 my-12">
                    <div className="bg-card p-8 rounded-2xl border border-border">
                        <h3 className="text-4xl font-bold text-primary mb-2">+40%</h3>
                        <p className="font-medium text-lg mb-4">Conversion Rate</p>
                        <p className="text-muted-foreground text-sm">Average increase seen in enterprise clients after a complete visual overhaul focusing on typography and spacing.</p>
                    </div>
                    <div className="bg-card p-8 rounded-2xl border border-border">
                        <h3 className="text-4xl font-bold text-primary mb-2">-25%</h3>
                        <p className="font-medium text-lg mb-4">Churn Rate</p>
                        <p className="text-muted-foreground text-sm">Reduction in user drop-off for SaaS platforms that simplify their dashboard UX and improve visual feedback.</p>
                    </div>
                </div>

                <h3 className="text-2xl font-bold mb-6">Trust Metrics</h3>
                <p className="mb-6 text-muted-foreground">
                    We've analyzed data across 50+ enterprise clients. Those who underwent a "premium refresh"—updating typography, spacing, and micro-interactions—saw tangible business results. Why? Because premium design implies a premium product. Just as you trust a well-tailored suit over ill-fitting clothes, users trust a well-designed interface.
                </p>

                <BentoGrid className="my-12">
                    <BentoCard
                        title="First Impressions"
                        description="50ms is all it takes for a user to form an opinion."
                        className="md:col-span-2 bg-gradient-to-r from-orange-500/10 to-red-500/10"
                        icon={CheckCircle}
                    />
                    <BentoCard
                        title="Perceived Value"
                        description="Higher aesthetics justify higher price points."
                        className="bg-card"
                        icon={BarChart}
                    />
                </BentoGrid>

                <h3 className="text-2xl font-bold mb-6">Lifetime Value (LTV)</h3>
                <p className="mb-6 text-muted-foreground">
                    Delightful experiences reduce churn. When software is a joy to use, users stick around. The ROI of aesthetics isn't just in acquisition; it's in retention. Design debt accumulates interest just like technical debt—eventually, users will leave for a cleaner, more modern competitor.
                </p>
            </>
        )
    },
    {
        id: "no-code-revolution",
        category: "Tech & Dev",
        title: "The No-Code Revolution",
        description: "How designers are reclaiming the build process through advanced visual development tools.",
        icon: Code,
        color: "from-blue-500/20 to-indigo-500/20",
        readTime: "6 min read",
        summary: "No-code tools empower designers to build and ship production-ready sites, eliminating the handover gap with developers. This leads to faster iteration, higher fidelity implementation, and a more seamless design-to-product workflow.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">Designers as Builders</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    The gap between Figma and production is vanishing. Tools like Webflow, Framer, and others allow designers to ship pixel-perfect websites without writing a line of CSS. This is the "No-Code" revolution. It's not about avoiding code; it's about abstracting the complexity so creativity can flow unimpeded.
                </p>

                <div className="bg-gradient-to-br from-blue-500/5 to-indigo-500/5 border border-indigo-500/20 rounded-2xl p-8 my-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <h3 className="text-2xl font-bold mb-4 relative z-10">The New Workflow</h3>
                    <ul className="space-y-4 relative z-10">
                        {[
                            "Design in production-ready environments.",
                            "Instant deployment cycles.",
                            "Zero translation loss between mockups and live site.",
                            "Empowered creative teams owning the full stack."
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-indigo-500" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <h3 className="text-2xl font-bold mb-6">Velocity of Iteration</h3>
                <p className="mb-6 text-muted-foreground">
                    When the designer controls the build, the feedback loop tightens effectively to zero. There is no "handover" friction. Changes happen instantly. This velocity allows for rapid experimentation and higher quality final products.
                </p>

                <ComparisonTable
                    headers={["Metric", "Traditional Workflow", "No-Code Workflow"]}
                    rows={[
                        ["Time to Market", "3-6 Months", "2-6 Weeks"],
                        ["Team Size", "Designers + Frontend Devs + QA", "Designers + Webflow Experts"],
                        ["Cost", "$$$$", "$$"],
                        ["Fidelity", "Often compromised", "Pixel-perfect"]
                    ]}
                />
            </>
        )
    },
    {
        id: "scaling-creativity",
        category: "Agency Life",
        title: "Scaling Creativity",
        description: "Maintaining boutique quality while scaling agency operations for enterprise clients.",
        icon: Sparkles,
        color: "from-pink-500/20 to-rose-500/20",
        readTime: "8 min read",
        summary: "Scaling an agency without losing creativity requires a 'pod' structure—small, autonomous teams. We also systemize mundane tasks through design systems, freeing up talent to focus on high-impact creative work.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">The Agency Paradox</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    Ideally, an agency provides bespoke creativity. But as an agency grows, processes become rigid, and creativity often suffers. Scaling requires a new operational model. We believe in the "anti-agency" model: structure that liberates rather than constrains.
                </p>

                <BentoGrid className="my-12">
                    <BentoCard
                        title="Pod Structure"
                        description="Small, autonomous units acting as mini-agencies."
                        className="md:col-span-2 bg-gradient-to-tr from-pink-500/10 to-rose-500/10"
                        icon={Users}
                    />
                    <BentoCard
                        title="Knowledge Sharing"
                        description="Cross-pollination of ideas across pods."
                        className="bg-card"
                        icon={Workflow}
                    />
                </BentoGrid>

                <h3 className="text-2xl font-bold mb-6">Pods over Departments</h3>
                <p className="mb-6 text-muted-foreground">
                    We structure our teams in "pods"—small, autonomy-first units. Each pod has a lead designer, a strategist, and a developer. This keeps the "boutique" feel even as the overall headcount grows. The client never feels like a small fish in a big pond; they feel like the sole focus of their dedicated pod.
                </p>

                <h3 className="text-2xl font-bold mb-6">Systemizing Magic</h3>
                <p className="mb-6 text-muted-foreground">
                    You can't automate creativity, but you can automate the mundane. By building robust internal design systems and asset libraries, we free up our creative minds to focus on the 10% of the work that truly requires magic.
                </p>
            </>
        )
    },
    {
        id: "empathy-at-scale",
        category: "UX Research",
        title: "Empathy at Scale",
        description: "Leveraging big data and qualitative insights to build deeply human-centric digital products.",
        icon: Users,
        color: "from-yellow-500/20 to-amber-500/20",
        readTime: "7 min read",
        summary: "Human-centric design combines big data (what) with qualitative research (why). By monitoring frustration signals and designing for emotion, we build products that not only function well but make users feel robust and capable.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">Data vs. Humanity</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    Big data tells you <em>what</em> is happening. Qualitative research tells you <em>why</em>. Building truly human-centric products at scale requires synthesizing both. We often see companies drowning in dashboards, yet starving for insight.
                </p>

                <VisualCard title="The User Journey Map" subtitle="Mapping emotion, not just clicks" className="h-64 my-8 bg-gradient-to-r from-yellow-500/5 to-amber-500/5 border-yellow-500/20">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full max-w-md h-32 bg-background/50 backdrop-blur-sm rounded-lg border border-border/50 p-4 flex items-end justify-between">
                            {[20, 45, 30, 60, 75, 50, 80].map((h, i) => (
                                <div key={i} style={{ height: `${h}%` }} className="w-8 bg-amber-500/50 rounded-t-md hover:bg-amber-500 transition-colors" />
                            ))}
                        </div>
                    </div>
                </VisualCard>

                <h3 className="text-2xl font-bold mb-6">The Feedback Loop</h3>
                <p className="mb-6 text-muted-foreground">
                    We integrate analytics early. But we don't just look at bounce rates; we look for frustration signals. Rage clicks. Rapid scrolling. These are digital cries for help. By identifying these pain points, we can surgically intervene with design solutions that ease cognitive load.
                </p>

                <h3 className="text-2xl font-bold mb-6">Design for Emotion</h3>
                <p className="mb-6 text-muted-foreground">
                    Ultimately, software is used by humans. Humans are emotional. A product that solves a problem is good; a product that makes you feel capable and calm is great. That difference is empathy.
                </p>
            </>
        )
    },
    {
        id: "evolution-of-storytelling",
        category: "Branding",
        title: "The Evolution of Digital Storytelling",
        description: "How brands are moving from static messaging to interactive narratives that invite the user into the story.",
        icon: Sparkles,
        color: "from-pink-500/20 to-rose-500/20",
        readTime: "7 min read",
        summary: "Digital storytelling has evolved from linear narratives to immersive, interactive experiences. Brands today succeed by inviting users to participate in the story, creating a deeper emotional connection and lasting brand loyalty.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">Beyond the Landing Page</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    The era of the static "About Us" page is over. Modern branding is about movement, interaction, and narrative flow. We design experiences where the user isn't just a spectator, but an active participant in the brand's unfolding story.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                    <div className="p-8 bg-card border border-border rounded-xl">
                        <h3 className="text-xl font-bold mb-4">Linear Narratives</h3>
                        <p className="text-muted-foreground text-sm">Traditional approach: Heading → Subheading → Image → Text. Pre-determined and rigid.</p>
                    </div>
                    <div className="p-8 bg-primary/10 border border-primary/20 rounded-xl">
                        <h3 className="text-xl font-bold mb-4 text-primary">Interactive Stories</h3>
                        <p className="text-foreground text-sm">Modern approach: Scroll-triggered animations → Branching paths → Real-time feedback. Dynamic and personal.</p>
                    </div>
                </div>

                <h3 className="text-2xl font-bold mb-6">Emotion through Motion</h3>
                <p className="mb-6 text-muted-foreground">
                    Animation isn't just "eye candy." It's a storytelling tool. A subtle fade or a gentle scroll-parallax can guide the user's attention and evoke specific emotional responses. We call this "emotional engineering"—designing for the heart as much as the eye.
                </p>

                <QuoteBlock
                    text="The story is the bridge between data and emotion."
                    author="Branding Director"
                />
            </>
        )
    },
    {
        id: "ai-first-customer-experience",
        category: "AI & Automation",
        title: "AI-First Customer Experiences",
        description: "Designing support and sales funnels where AI isn't just an add-on, but the core architect of the user journey.",
        icon: Brain,
        color: "from-cyan-500/20 to-blue-500/20",
        readTime: "9 min read",
        summary: "AI-first design integrates intelligence at every touchpoint. From predictive search to autonomous support agents, we build systems that anticipate needs and provide instant, high-fidelity solutions without human intervention.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">The Proactive Interface</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    Wait-times are a relic of the past. In an AI-first world, systems are proactive. They analyze user behavior in real-time to offer solutions before the user even realizes they have a problem. This is the shift from reactive support to predictive empowerment.
                </p>

                <BentoGrid className="my-12">
                    <BentoCard
                        title="Predictive Search"
                        description="Understanding intent beyond keywords to show relevant results instantly."
                        className="md:col-span-2 bg-gradient-to-br from-cyan-500/10 to-blue-500/10"
                        icon={Search}
                    />
                    <BentoCard
                        title="24/7 Support"
                        description="Autonomous agents that resolve 80% of queries with high fidelity."
                        className="bg-card"
                        icon={Zap}
                    />
                </BentoGrid>

                <h3 className="text-2xl font-bold mb-6">Maintaining the Human Touch</h3>
                <p className="mb-6 text-muted-foreground">
                    Being AI-first doesn't mean being robotic. Paradoxically, AI allows us to be MORE human at scale. By handling the repetitive tasks, AI frees up human creativity for the high-nuance, high-empathy interactions that truly move the needle.
                </p>

                <ComparisonTable
                    headers={["Feature", "Traditional UX", "AI-First UX"]}
                    rows={[
                        ["Support", "Ticket-based (hours/days)", "Instant resolve (seconds)"],
                        ["Personalization", "Segment-based", "Individualized real-time"],
                        ["Search", "Keyword matching", "Intent-based understanding"],
                        ["Workflow", "Manual steps", "Automated orchestration"]
                    ]}
                />
            </>
        )
    },
    {
        id: "design-systems-at-scale",
        category: "Tech & Dev",
        title: "High-Performance Design Systems",
        description: "Why the most successful digital products are built on living, breathing design systems that evolve with the product.",
        icon: Layers,
        color: "from-indigo-500/20 to-purple-500/20",
        readTime: "10 min read",
        summary: "Design systems are the foundation of scalable products. By moving from disconnected components to a unified design language, teams increase velocity, maintain consistency, and ensure a high-fidelity experience across all platforms.",
        content: (
            <>
                <h2 className="text-3xl font-display font-bold mb-6">The Living Library</h2>
                <p className="mb-6 text-lg/relaxed text-muted-foreground">
                    A design system isn't a PDF guide; it's code. It's a shared library of components, tokens, and rules that ensure every pixel aligns with the brand vision. When design and engineering speak the same language, magic happens.
                </p>

                <div className="bg-gradient-to-br from-indigo-500/5 to-purple-500/5 border border-purple-500/20 rounded-2xl p-8 my-12 relative overflow-hidden">
                    <h3 className="text-2xl font-bold mb-4">Core Benefits</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { title: "Velocity", desc: "Ship features 2x faster with pre-built components." },
                            { title: "Consistency", desc: "Eradicate design debt and visual inconsistencies." },
                            { title: "Scalability", desc: "Easily update global styles with a single change." },
                            { title: "Accessibility", desc: "In-built compliance for inclusive experiences." }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-3">
                                <CheckCircle className="w-5 h-5 text-purple-500 shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold">{item.title}</h4>
                                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <h3 className="text-2xl font-bold mb-6">Tokens: The Single Source of Truth</h3>
                <p className="mb-6 text-muted-foreground">
                    Design tokens are the atomic units of our system. Colors, typography, spacing—all stored as variables. This allows us to push a brand update across multiple platforms (web, iOS, Android) almost instantly.
                </p>

                <VisualCard title="Component Reusability" subtitle="Build once, use everywhere" className="h-48 my-8 bg-card border border-border">
                    <div className="absolute inset-0 flex items-center justify-center gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-lg animate-pulse" />
                        <ArrowRight className="text-muted-foreground" />
                        <div className="w-12 h-12 bg-primary/40 rounded-lg animate-pulse" />
                        <ArrowRight className="text-muted-foreground" />
                        <div className="w-12 h-12 bg-primary/60 rounded-lg animate-pulse" />
                    </div>
                </VisualCard>
            </>
        )
    }
];
