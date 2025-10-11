import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi, I'm Utkam — your AI investment companion. Let's talk about your goals. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    
    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        role: "assistant",
        content: "That's a great question! I'm here to help you understand your investment options. Could you tell me more about your financial goals and timeline?",
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);

    setInput("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20 pb-6 px-6">
        <div className="container mx-auto max-w-4xl h-full flex flex-col">
          <div className="flex-1 space-y-6 py-8 overflow-y-auto">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              >
                <div
                  className={`max-w-[80%] rounded-3xl px-6 py-4 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted border border-border"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <span className="text-xs font-medium text-accent">Utkam AI</span>
                    </div>
                  )}
                  <p className="leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-4"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about investing..."
                className="flex-1 h-14 rounded-full px-6 text-base"
              />
              <Button
                type="submit"
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 smooth-transition"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
            
            <div className="flex items-center justify-center gap-4 mt-6 text-sm text-muted-foreground">
              <Button variant="ghost" size="sm" className="rounded-full" onClick={() => window.location.href = "/portfolio"}>
                View Portfolio
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full" onClick={() => window.location.href = "/news"}>
                Read Today's News
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full" onClick={() => window.location.href = "/quiz"}>
                Retake Quiz
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Chat;
