import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 gradient-bg opacity-50" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
            Your AI Partner for{" "}
            <span className="gradient-text">Smarter Investing</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Chat with Utkam to understand your goals, explore insights, and build your personal investment plan.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/chat" className="w-full max-w-2xl">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Ask me about your investment goals..."
                  className="w-full px-6 py-5 text-lg rounded-full border-2 border-border bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent smooth-transition hover:border-accent/50"
                  onFocus={(e) => {
                    e.preventDefault();
                    e.currentTarget.blur();
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                />
                <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </Link>
          </div>
          <div className="flex items-center justify-center gap-4 pt-4">
            <Link to="/quiz">
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 rounded-full smooth-transition border-2"
              >
                Take the Quiz
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
