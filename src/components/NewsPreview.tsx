import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const newsItems = [
  {
    title: "Tech Stocks Rally on AI Optimism",
    summary: "Major technology companies see gains as investors bet on artificial intelligence growth prospects for 2025.",
    date: "2 hours ago",
    category: "Markets",
  },
  {
    title: "Federal Reserve Signals Gradual Rate Adjustments",
    summary: "Central bank indicates a measured approach to monetary policy amid cooling inflation data.",
    date: "5 hours ago",
    category: "Economy",
  },
  {
    title: "Sustainable Investing Reaches Record Highs",
    summary: "ESG funds attract unprecedented capital as investors prioritize environmental and social factors.",
    date: "1 day ago",
    category: "Trends",
  },
  {
    title: "Emerging Markets Show Strong Q1 Performance",
    summary: "Developing economies outpace expectations, drawing increased attention from global investors.",
    date: "1 day ago",
    category: "Global",
  },
];

const NewsPreview = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-4">
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Today's Financial Insights</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay informed with AI-curated news that matters to your portfolio
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {newsItems.map((item, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-xl smooth-transition animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4 flex-1">
                  {item.summary}
                </p>
                
                <Button 
                  variant="ghost" 
                  className="group w-full justify-between hover:bg-accent/5"
                  onClick={() => navigate("/chat")}
                >
                  <span>What this means for you</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 smooth-transition" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => navigate("/news")}
            variant="outline"
            size="lg"
            className="rounded-full px-8"
          >
            View All News
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsPreview;