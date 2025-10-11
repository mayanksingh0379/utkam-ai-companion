import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Target, Brain, BookOpen } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-4xl space-y-24">
          {/* Purpose Section */}
          <section className="animate-fade-in">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                We're Building the Future of{" "}
                <span className="gradient-text">Intelligent Investing</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Utkam aims to make advanced financial intelligence accessible to everyone — from beginners to seasoned investors. We believe investing should be personal, educational, and AI-driven.
              </p>
            </div>
          </section>

          {/* How We Work Section */}
          <section className="animate-slide-up">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
                <Brain className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-4xl font-bold mb-6">How We Work</h2>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8">
                Using advanced AI models and curated data, Utkam learns your preferences and generates insights built around your goals.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Personalized Insights", desc: "Every recommendation is tailored to your unique financial situation and goals." },
                { title: "Transparent Logic", desc: "We explain our reasoning so you understand every investment decision." },
                { title: "AI Explainability", desc: "Know exactly how our AI reaches its conclusions." },
                { title: "Education First", desc: "Learn as you invest with contextual guidance and resources." },
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="p-6 bg-muted/30 border border-border rounded-2xl hover:shadow-lg smooth-transition"
                >
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Founder Section */}
          <section className="animate-fade-in">
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-full mb-6">
                <span className="text-4xl font-bold text-primary-foreground">M</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">About the Founder</h2>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Utkam is created by <span className="font-semibold text-foreground">Mayank Singh</span>, a passionate builder and learner focused on blending finance and AI to simplify investing for everyone.
              </p>
            </div>
          </section>

          {/* Vision Section */}
          <section className="animate-slide-up">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6">
                <Sparkles className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-2xl text-foreground leading-relaxed max-w-3xl mx-auto font-medium">
                In a world where financial knowledge is power, Utkam's mission is to make AI your most trusted investment guide.
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
