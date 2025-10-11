import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Mail } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    // Placeholder for backend integration
    setIsSubscribed(true);
    toast({
      title: "You're in!",
      description: "Expect smarter insights soon.",
    });
    setEmail("");
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-4">
            <Mail className="w-8 h-8 text-accent" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold">
            Stay Ahead with{" "}
            <span className="gradient-text">Personalized AI Insights</span>
          </h2>
          
          <p className="text-xl text-muted-foreground">
            Subscribe to Utkam's custom AI newsletter — delivered to your inbox, tailored to your portfolio and goals.
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto pt-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 rounded-full px-6 text-base"
              />
              <Button 
                type="submit" 
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white px-8 rounded-full smooth-transition"
              >
                Subscribe
              </Button>
            </form>
          ) : (
            <div className="bg-accent/10 border border-accent/20 rounded-2xl p-6 max-w-xl mx-auto">
              <p className="text-accent font-medium text-lg">
                ✓ You're in! Expect smarter insights soon.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
