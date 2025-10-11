import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const questions = [
  {
    id: 1,
    question: "What's your primary investment goal?",
    options: ["Wealth growth", "Passive income", "Retirement planning", "Short-term gains"],
  },
  {
    id: 2,
    question: "What's your investment time horizon?",
    options: ["Less than 1 year", "1-3 years", "3-5 years", "5+ years"],
  },
  {
    id: 3,
    question: "How would you describe your risk appetite?",
    options: ["Low - I prefer stability", "Medium - Balanced approach", "High - I can handle volatility"],
  },
  {
    id: 4,
    question: "What types of investments interest you?",
    options: ["Individual stocks", "ETFs", "Index funds", "Mixed portfolio"],
  },
  {
    id: 5,
    question: "What's your investment experience level?",
    options: ["Beginner", "Intermediate", "Advanced", "Expert"],
  },
];

const Quiz = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        toast({
          title: "Please sign in",
          description: "You need to be logged in to take the quiz.",
        });
        navigate("/auth");
      } else {
        setUserId(session.user.id);
      }
    });
  }, [navigate, toast]);

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion]: answer });
  };

  const saveQuizResponse = async () => {
    if (!userId) return;

    try {
      const { error } = await supabase.from("quiz_responses").insert({
        user_id: userId,
        goals: answers[0],
        time_horizon: answers[1],
        risk_appetite: answers[2],
        market_preferences: [answers[3]],
        experience_level: answers[4],
      });

      if (error) throw error;

      toast({
        title: "Quiz completed!",
        description: "Your preferences have been saved.",
      });
      navigate("/news");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed, save and redirect
      saveQuizResponse();
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Your Investment Style</h1>
            <p className="text-xl text-muted-foreground">
              Answer a few questions to personalize your experience
            </p>
          </div>

          <div className="mb-8">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent smooth-transition"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2 text-center">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>

          <Card className="p-8 animate-slide-up">
            <h2 className="text-2xl font-semibold mb-6">
              {questions[currentQuestion].question}
            </h2>

            <RadioGroup
              value={answers[currentQuestion] || ""}
              onValueChange={handleAnswer}
              className="space-y-4"
            >
              {questions[currentQuestion].options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:bg-muted/50 smooth-transition cursor-pointer"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={!answers[currentQuestion]}
                className="bg-accent hover:bg-accent/90 text-white"
              >
                {currentQuestion === questions.length - 1 ? "Complete" : "Next"}
              </Button>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Quiz;
