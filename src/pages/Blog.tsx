import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { Button } from "@/components/ui/button";
import {
    ArrowRight, Layout, Smartphone, Monitor, BookOpen
} from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

const Blog = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen bg-background text-foreground relative">
            <CustomCursor />
            <Navbar />

            <section className="pt-32 pb-16 md:pt-48 md:pb-24 px-6 md:px-12 lg:px-24">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 animate-fade-up">
                            <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                <span className="text-sm font-medium text-primary tracking-wide uppercase">Sky Design Insights</span>
                            </div>

                            <h1 className="heading-xl">
                                DESIGN <br />
                                <span className="text-gradient">MANIFESTO</span>
                            </h1>

                            <p className="body-lg max-w-xl">
                                Exploring the intersection of human creativity, artificial intelligence, and business strategy. We write about what's next in the world of digital experiences.
                            </p>

                            <div className="flex gap-4 pt-4">
                                <div className="flex items-center gap-3 px-6 py-3 text-sm text-muted-foreground border border-border rounded-full">
                                    <BookOpen className="w-4 h-4" />
                                    <span>25 min read total</span>
                                </div>
                            </div>
                        </div>

                        {/* Featured Visual */}
                        <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden animate-fade-up stagger-2 border border-border/50 bg-card/50">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20 opacity-50" />
                            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                                <div className="glass p-8 rounded-xl border-primary/20">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Layout className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold">Latest Deep Dive</h3>
                                            <p className="text-xs text-muted-foreground">Published Yesterday</p>
                                        </div>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-bold mb-4">The Future of Founder-Led Design Agencies</h2>
                                    <p className="text-muted-foreground mb-6 line-clamp-2">
                                        Why the personalized, high-touch approach of boutique design studios is defeating the generalized model of traditional large agencies in the AI era.
                                    </p>
                                    <Link to={`/blog/founder-led-design`}>
                                        <Button variant="outline" className="w-full rounded-full hover:bg-primary hover:text-white border-primary/30">
                                            Read Full Article
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Featured Visuals / Capabilities Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24 animate-fade-up stagger-3">
                        {[
                            { icon: Layout, title: "Visual Workflow", desc: "Crafting intuitive paths for complex user journeys." },
                            { icon: Smartphone, title: "Omnichannel", desc: "Seamless experiences across web, mobile, and spatial." },
                            { icon: Monitor, title: "Design Systems", desc: "Scalable UI kits that grow with your product." }
                        ].map((item, i) => (
                            <div key={i} className="bg-card border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                                <div className="mb-6 p-4 bg-background rounded-full w-fit border border-border group-hover:border-primary/50 transition-colors">
                                    <item.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Blog Grid */}
                    <h2 className="heading-lg mb-12 animate-fade-up">Latest <span className="text-primary">Articles</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                        {blogPosts.map((post, index) => (
                            <Link
                                to={`/blog/${post.id}`}
                                key={post.id}
                                className="group relative bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 animate-fade-up block"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {/* Card Header / Image Placeholder */}
                                <div className={`h-48 w-full bg-gradient-to-br ${post.color} relative overflow-hidden`}>
                                    <div className="absolute inset-0 bg-grid-white/[0.05]" />
                                    <post.icon className="absolute bottom-4 right-4 w-24 h-24 text-white/10 rotate-12 group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-background/50 backdrop-blur-md text-xs font-medium rounded-full border border-white/10">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8">
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 font-mono">
                                        <span className="w-2 h-2 rounded-full bg-primary/50" />
                                        {post.readTime}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                                        {post.description}
                                    </p>

                                    <div className="flex items-center justify-between mt-auto">
                                        <span className="text-sm font-semibold border-b border-primary/0 group-hover:border-primary/100 transition-colors">
                                            Read Article
                                        </span>
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                            <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default Blog;
