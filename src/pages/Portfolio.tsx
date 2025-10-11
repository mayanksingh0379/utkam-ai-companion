import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, PieChart } from "lucide-react";

const portfolioItems = [
  { symbol: "AAPL", name: "Apple Inc.", price: "$182.52", change: "+2.4%", positive: true },
  { symbol: "MSFT", name: "Microsoft Corp.", price: "$378.91", change: "+1.8%", positive: true },
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", price: "$447.23", change: "+0.9%", positive: true },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: "$495.22", change: "-1.2%", positive: false },
  { symbol: "TSLA", name: "Tesla Inc.", price: "$248.42", change: "+3.1%", positive: true },
];

const Portfolio = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-4">
              <PieChart className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Your AI-Crafted Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simulated portfolio created by Utkam based on your goals
            </p>
          </div>

          <div className="grid gap-4 mb-8">
            {portfolioItems.map((item, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-lg smooth-transition animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-lg font-bold">{item.symbol}</span>
                      <span className="text-muted-foreground">{item.name}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <span className="text-2xl font-semibold">{item.price}</span>
                    <div className={`flex items-center gap-1 ${item.positive ? 'text-green-600' : 'text-red-600'}`}>
                      {item.positive ? (
                        <TrendingUp className="w-5 h-5" />
                      ) : (
                        <TrendingDown className="w-5 h-5" />
                      )}
                      <span className="font-semibold">{item.change}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="flex flex-col items-center gap-4">
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8 rounded-full smooth-transition"
              onClick={() => window.location.href = "/chat"}
            >
              Refine My Portfolio
            </Button>
            <p className="text-sm text-muted-foreground">
              Paper trading only. For educational purposes.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
