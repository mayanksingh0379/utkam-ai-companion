import { MessageCircle, ClipboardList, PieChart, Newspaper } from "lucide-react";
import FeatureCard from "./FeatureCard";

const Features = () => {
  const features = [
    {
      icon: MessageCircle,
      title: "Conversational AI Chat",
      description: "Talk naturally about your goals and get personalized insights powered by advanced AI.",
      delay: 0,
    },
    {
      icon: ClipboardList,
      title: "Goal Quiz",
      description: "Discover your investment style and risk appetite through our intelligent questionnaire.",
      delay: 100,
    },
    {
      icon: PieChart,
      title: "Personal Portfolio",
      description: "Track a simulated AI-curated portfolio tailored to your goals and preferences.",
      delay: 200,
    },
    {
      icon: Newspaper,
      title: "AI-Powered News",
      description: "See the top financial news and ask what it means for your portfolio.",
      delay: 300,
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Intelligent Features for Every Investor
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From beginners to seasoned traders, Utkam adapts to your journey
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
