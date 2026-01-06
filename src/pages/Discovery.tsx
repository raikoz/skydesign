import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Discovery = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="heading-lg mb-4">Discovery</h1>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              Learn more about Sky Design Studio and how we can help transform your brand.
            </p>
          </div>
          
          <div className="w-full flex justify-center">
            <div className="w-full max-w-4xl aspect-[16/10] rounded-xl overflow-hidden border border-border/50 shadow-2xl">
              <iframe 
                src="https://gamma.app/embed/euoscpgih5tffvm" 
                className="w-full h-full"
                allow="fullscreen" 
                title="Welcome to Sky Design Studio"
              />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Discovery;
