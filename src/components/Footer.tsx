import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import skyLogo from "@/assets/sky-logo.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-6 md:px-12 lg:px-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={skyLogo} alt="Sky Design Studio" className="h-10 w-10 object-contain" />
            <div>
              <p className="font-bold font-display">SKY DESIGN STUDIO</p>
              <p className="text-xs text-muted-foreground">Build your story.</p>
            </div>
          </div>

          {/* Copyright & Studio Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Sky Design Studio. All rights reserved.</p>
            <span className="text-border">•</span>
            <Link to="/clients" className="hover:text-primary transition-colors">
              Clients
            </Link>
            <Link to="/blog" className="hover:text-primary transition-colors">
              Insights
            </Link>
            <Link to="/admin" className="hover:text-primary transition-colors">
              Studio Admin
            </Link>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <span>Back to top</span>
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-colors">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
