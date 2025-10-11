import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Sparkles className="w-6 h-6 text-accent group-hover:rotate-12 smooth-transition" />
            <span className="text-2xl font-semibold tracking-tight">Utkam</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`text-sm smooth-transition ${isActive('/') ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Home
            </Link>
            <Link 
              to="/chat" 
              className={`text-sm smooth-transition ${isActive('/chat') ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Chat
            </Link>
            <Link 
              to="/news" 
              className={`text-sm smooth-transition ${isActive('/news') ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
            >
              News
            </Link>
            <Link 
              to="/portfolio" 
              className={`text-sm smooth-transition ${isActive('/portfolio') ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Portfolio
            </Link>
            <Link 
              to="/about" 
              className={`text-sm smooth-transition ${isActive('/about') ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
            >
              About
            </Link>
          </div>
          
          <Link to="/quiz">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground smooth-transition">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
