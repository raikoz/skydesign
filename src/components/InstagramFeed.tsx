import { useState } from "react";
import { Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const INSTAGRAM_USERNAME = "helloskydesign";
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;

// Mock posts data - these would be replaced with real Instagram API data
const instagramPosts = [
  { id: "1", shortcode: "DJB_example1" },
  { id: "2", shortcode: "DJB_example2" },
  { id: "3", shortcode: "DJB_example3" },
  { id: "4", shortcode: "DJB_example4" },
  { id: "5", shortcode: "DJB_example5" },
  { id: "6", shortcode: "DJB_example6" },
  { id: "7", shortcode: "DJB_example7" },
  { id: "8", shortcode: "DJB_example8" },
  { id: "9", shortcode: "DJB_example9" },
  { id: "10", shortcode: "DJB_example10" },
  { id: "11", shortcode: "DJB_example11" },
  { id: "12", shortcode: "DJB_example12" },
];

const InstagramFeed = () => {
  const [visiblePosts, setVisiblePosts] = useState(9);

  const handleLoadMore = () => {
    window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
  };

  const handlePostClick = (shortcode: string) => {
    window.open(`https://www.instagram.com/p/${shortcode}/`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            //Follow Our Journey
          </span>
          <h2 className="heading-lg mb-6">
            Design Stories on
            <br />
            <span className="text-gradient">Instagram</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto text-muted-foreground">
            Behind every pixel lies a story. Explore our creative process, latest projects, 
            and design inspirations as we craft digital experiences that leave lasting impressions.
          </p>
        </div>

        {/* Instagram handle */}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 mb-8 text-primary hover:text-primary/80 transition-colors group"
        >
          <Instagram className="w-5 h-5" />
          <span className="font-medium">@{INSTAGRAM_USERNAME}</span>
          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>

        {/* Posts grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {instagramPosts.slice(0, visiblePosts).map((post, index) => (
            <button
              key={post.id}
              onClick={() => handlePostClick(post.shortcode)}
              className="group relative aspect-square overflow-hidden rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              {/* Placeholder gradient background */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-primary/20 via-card to-primary/10"
                style={{
                  backgroundPosition: `${(index * 20) % 100}% ${(index * 30) % 100}%`,
                }}
              />
              
              {/* Instagram icon placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Instagram className="w-8 h-8 md:w-12 md:h-12 text-muted-foreground/30" />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300 flex items-center justify-center">
                <ExternalLink className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </button>
          ))}
        </div>

        {/* Load more button */}
        <div className="mt-10 text-center">
          <Button
            onClick={handleLoadMore}
            variant="outline"
            size="lg"
            className="group border-primary/50 hover:border-primary hover:bg-primary/10"
          >
            <Instagram className="w-4 h-4 mr-2" />
            View More on Instagram
            <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
