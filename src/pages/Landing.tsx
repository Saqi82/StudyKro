import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Layers, ClipboardList, Calendar, Target, Brain, Download, BookOpen, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import OllamaStatus from "@/components/OllamaStatus";
import PageWrapper from "@/components/PageWrapper";

const features = [
  { icon: FileText, title: "Notes Summarizer", desc: "Paste lecture notes and get structured summaries with key points, definitions, and formulas.", to: "/summarizer", emoji: "📄" },
  { icon: Layers, title: "Flashcard Generator", desc: "Auto-generate 3D flip flashcards from any topic with difficulty levels.", to: "/flashcards", emoji: "🃏" },
  { icon: ClipboardList, title: "Quiz Generator", desc: "Create multiple-choice quizzes with scoring, explanations, and AI feedback.", to: "/quiz", emoji: "📝" },
  { icon: Calendar, title: "Study Plan", desc: "Generate day-by-day study plans based on your exam date and schedule.", to: "/studyplan", emoji: "📅" },
  { icon: Target, title: "Exam Predictor", desc: "Predict likely exam questions, must-study topics, and scoring strategies.", to: "/examtips", emoji: "🎯" },
];

const steps = [
  { icon: Download, title: "Install Ollama", desc: "One-time local setup — free and private" },
  { icon: BookOpen, title: "Paste Your Notes", desc: "Or type any topic you're studying" },
  { icon: Rocket, title: "Get AI Study Tools", desc: "Instant summaries, quizzes, flashcards & more" },
];

export default function Landing() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="text-center py-16 md:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="inline-flex items-center gap-2 mb-6">
            <OllamaStatus />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            StudyMind AI <span className="text-4xl md:text-5xl">🧠</span>
          </h1>
          <p className="gradient-text text-xl md:text-2xl font-display font-semibold mb-3">
            Your Smart Study Companion
          </p>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
            100% Free • No API Keys • Runs Locally on Your Machine
          </p>
          <div className="flex gap-3 justify-center">
            <Button asChild size="lg" className="gradient-bg text-primary-foreground font-semibold px-8">
              <Link to="/summarizer">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://ollama.ai" target="_blank" rel="noreferrer">Install Ollama</a>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-12">
        <h2 className="text-2xl font-display font-bold text-center mb-8">Powerful Study Tools</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.to}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <Link
                to={f.to}
                className="block p-6 rounded-xl border bg-card hover:elevated-shadow hover:border-primary/30 transition-all group"
              >
                <div className="text-3xl mb-3">{f.emoji}</div>
                <h3 className="font-display font-semibold mb-1 group-hover:text-primary transition-colors">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-12">
        <h2 className="text-2xl font-display font-bold text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4">
                <s.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="text-xs font-semibold text-primary mb-1">Step {i + 1}</div>
              <h3 className="font-display font-semibold mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
