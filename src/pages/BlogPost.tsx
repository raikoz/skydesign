import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { Button } from "@/components/ui/button";
import {
    Play, Pause, Volume2, ArrowLeft, Brain, Sparkles, Clock
} from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
} from "@/components/ui/dialog";
import { blogPosts } from "@/data/blogPosts";
import NotFound from "./NotFound";

const BlogPost = () => {
    const { id } = useParams();
    const post = blogPosts.find(p => p.id === id);

    const [isPlaying, setIsPlaying] = useState(false);
    const [rate, setRate] = useState(1);
    const [progress, setProgress] = useState(0);
    const [speechSynthesis, setSpeechSynthesis] = useState<SpeechSynthesis | null>(null);
    const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        setSpeechSynthesis(window.speechSynthesis);

        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setProgress(Math.min(100, Math.max(0, progress)));
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (speechSynthesis && post) {
            // Read title, description and summary since content is complex React components
            const textToRead = `${post.title}. ${post.description}. Key takeaways: ${post.summary}`;

            const newUtterance = new SpeechSynthesisUtterance(textToRead);
            newUtterance.rate = rate;
            newUtterance.onend = () => setIsPlaying(false);
            setUtterance(newUtterance);
        }
    }, [speechSynthesis, post]);

    useEffect(() => {
        if (utterance) {
            utterance.rate = rate;
        }
    }, [rate, utterance]);

    // Cleanup speech on unmount
    useEffect(() => {
        return () => {
            if (speechSynthesis) {
                speechSynthesis.cancel();
            }
        };
    }, [speechSynthesis]);

    const togglePlay = () => {
        if (!speechSynthesis || !utterance) return;

        if (isPlaying) {
            speechSynthesis.cancel();
        } else {
            speechSynthesis.speak(utterance);
        }
        setIsPlaying(!isPlaying);
    };

    const handleRateChange = () => {
        const newRate = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1;
        setRate(newRate);
        if (isPlaying && utterance) {
            // Restart to apply new rate smoothly if needed, or just let it catch up
            speechSynthesis?.cancel();
            utterance.rate = newRate;
            speechSynthesis?.speak(utterance);
        }
    };

    if (!post) return <NotFound />;

    return (
        <main className="min-h-screen bg-background text-foreground relative">
            <CustomCursor />
            <Navbar />

            {/* Reading Progress Bar (Top) */}
            <div className="fixed top-0 left-0 h-1 bg-primary z-[60] transition-all duration-300" style={{ width: `${progress}%` }} />

            {/* Floating Audio Controls */}
            <div className="fixed bottom-8 right-8 z-40 bg-card/80 backdrop-blur-xl border border-primary/20 p-4 rounded-full shadow-lg shadow-primary/10 flex items-center gap-4 animate-fade-in border-l-4 border-l-primary">
                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-primary/20 hover:text-primary"
                    onClick={togglePlay}
                >
                    {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </Button>

                <div className="flex items-center gap-2">
                    <Volume2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs font-mono w-12">
                        {isPlaying ? "Reading" : "Listen"}
                    </span>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full text-xs font-mono h-8 w-12 hover:bg-primary/20 hover:text-primary"
                    onClick={handleRateChange}
                >
                    {rate}x
                </Button>
            </div>

            <article className="pt-32 pb-16 md:pt-48 md:pb-24 px-6 md:px-12 lg:px-24">
                <div className="max-w-4xl mx-auto">
                    {/* Back Link */}
                    <Link to="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors group">
                        <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Insights
                    </Link>

                    {/* Header */}
                    <div className="mb-12 animate-fade-up">
                        <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium border mb-6
              bg-primary/5 text-primary border-primary/20`}>
                            {post.icon && <post.icon className="w-3 h-3" />}
                            <span>{post.category}</span>
                        </div>

                        <h1 className="heading-lg mb-6 leading-tight">{post.title}</h1>

                        <div className="flex items-center gap-6 text-sm text-muted-foreground border-b border-border/50 pb-8">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                {post.readTime}
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-primary" />
                                Sky Design Team
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary animate-fade-up stagger-1">
                        {post.content}
                    </div>

                    {/* Summary Dialog Button */}
                    <div className="mt-16 pt-8 border-t border-border flex justify-center animate-fade-up stagger-2">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                                    <Sparkles className="mr-2 h-5 w-5" />
                                    Summarize Key Insights
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-xl bg-card border-primary/20">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl font-bold mb-4 flex items-center gap-2">
                                        <Brain className="w-6 h-6 text-primary" />
                                        TL;DR
                                    </DialogTitle>
                                    <DialogDescription className="text-base pt-4 text-foreground/90 leading-relaxed">
                                        {post.summary}
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
};

export default BlogPost;
