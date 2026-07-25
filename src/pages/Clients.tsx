import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { Button } from "@/components/ui/button";
import { ArrowRight, Coffee, Building2, FlaskConical, Briefcase, Zap, Globe, Users, ShoppingBag, Database } from "lucide-react";

const clients = [
    { name: "Koraput Coffee Development Trust", category: "Sustainability Partner", icon: Coffee, size: "large", className: "col-span-1 md:col-span-2 row-span-2" },
    { name: "Kunsquad", icon: Users, size: "small" },
    { name: "HB+/HOP", icon: ShoppingBag, size: "small" }, // Assuming retail/product for HOP
    { name: "School of SDR", category: "Education Tech", icon: Building2, size: "wide", className: "col-span-1 md:col-span-2" },
    { name: "Soroco", category: "Enterprise AI", icon: Zap, size: "tall", className: "row-span-2" },
    { name: "Ibiza Spine", icon: FlaskConical, size: "small" }, // Assuming medical/health
    { name: "3frames", icon: Briefcase, size: "small" },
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
    { name: "Rite.digital", category: "Digital Wellbeing Solutions", icon: Users, size: "large", className: "col-span-1 md:col-span-2 row-span-2 bg-gradient-to-br from-card to-primary/5" },
    { name: "Promit Pattnaik", icon: Users, size: "small" },
    { name: "RapidXL", icon: Zap, size: "small" },
    { name: "PioneerIT Sytems", icon: Database, size: "small" },
    { name: "TalentResources", icon: Users, size: "small" },
    { name: "Soods Press", icon: Briefcase, size: "small" },
    { name: "Prelooks", icon: ShoppingBag, size: "small" },
    { name: "The Secret Society", icon: Briefcase, size: "small" },
];

const Clients = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <CustomCursor />
            <Navbar />

            <section className="pt-32 pb-16 md:pt-48 md:pb-24 px-6 md:px-12 lg:px-24">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 md:mb-24">
                        <h1 className="heading-xl mb-6 animate-fade-up">
                            TRUSTED <br />
                            BY <span className="text-primary">VISIONARIES</span>
                        </h1>
                        <p className="body-lg max-w-2xl animate-fade-up stagger-1 pl-1 border-l-2 border-primary/50 ml-1">
                            We collaborate with the avant-garde of the industry. From high-growth startups to established enterprises, our partners are unified by a desire to reshape the future through AI and design.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 animate-fade-up stagger-2">
                        {clients.map((client, index) => (
                            <div
                                key={index}
                                className={`
                  group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-6 md:p-8 hover:border-primary/50 transition-all duration-300
                  ${client.className || ""}
                `}
                            >
                                <div className="h-full flex flex-col justify-between relative z-10">
                                    <div className={`mb-4 ${client.size === "large" ? "mb-auto" : ""}`}>
                                        <client.icon className={`w-8 h-8 md:w-10 md:h-10 text-primary/80 group-hover:text-primary transition-colors duration-300`} strokeWidth={1.5} />
                                    </div>

                                    <div>
                                        <h3 className={`font-display font-semibold tracking-tight group-hover:text-primary transition-colors duration-300
                      ${client.size === "large" || client.size === "tall" ? "text-2xl md:text-3xl" : "text-lg md:text-xl"}
                    `}>
                                            {client.name}
                                        </h3>
                                        {client.category && (
                                            <p className="text-sm text-muted-foreground mt-2">{client.category}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Hover Effect */}
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6 md:px-12 lg:px-24 border-t border-border/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 -z-10" />
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="heading-lg animate-fade-up">
                        READY TO <br />
                        BUILD THE <span className="text-gradient">FUTURE?</span>
                    </h2>
                    <p className="body-lg text-muted-foreground max-w-2xl mx-auto animate-fade-up stagger-1">
                        Join the visionaries transforming their industries with Sky Design Studio.
                    </p>
                    <div className="animate-fade-up stagger-2">
                        <Button size="lg" className="rounded-full px-8 py-6 text-lg group">
                            Start a Project
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </div>

                {/* Background Decorative Elements */}
                <div className="absolute top-1/2 left-10 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 right-10 w-96 h-96 bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
            </section>

            <Footer />
        </main>
    );
};

export default Clients;
