import { useState } from "react";
import { callAI } from "@/lib/ai";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import PageWrapper from "@/components/PageWrapper";
import Loader from "@/components/Loader";
import { toast } from "sonner";
import { Layers, ChevronLeft, ChevronRight, Shuffle, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRateLimit } from "@/hooks/useRateLimit";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface Flashcard {
  question: string;
  answer: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

const diffColors: Record<string, string> = {
  Easy: "bg-success/10 text-success border-success/30",
  Medium: "bg-warning/10 text-warning border-warning/30",
  Hard: "bg-destructive/10 text-destructive border-destructive/30",
};

export default function Flashcards() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [learned, setLearned] = useState<Set<number>>(new Set());
  const [error, setError] = useState("");
  const checkRate = useRateLimit();
  const isOnline = useOnlineStatus();

  const activeCards = cards.filter((_, i) => !learned.has(i));

  const handleGenerate = async () => {
    setError("");
    if (!input.trim()) { setError("Enter a topic or paste your notes"); return; }
    if (input.trim().length < 5) { setError("Input must be at least 5 characters"); return; }
    if (!isOnline) { toast.error("You're offline"); return; }
    if (!checkRate()) return;
    setLoading(true);
    try {
      const data = await callAI("flashcards", { content: input });
      if (data.flashcards) {
        setCards(data.flashcards);
        setCurrent(0);
        setFlipped(false);
        setLearned(new Set());
        toast.success(`${data.flashcards.length} flashcards generated!`);
      } else {
        toast.error("AI response unclear, try again");
      }
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const shuffleCards = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrent(0);
    setFlipped(false);
    setLearned(new Set());
  };

  const markLearned = () => {
    const realIndex = cards.indexOf(activeCards[current]);
    const next = new Set(learned);
    next.add(realIndex);
    setLearned(next);
    if (current >= activeCards.length - 1) setCurrent(Math.max(0, current - 1));
    setFlipped(false);
    toast.success("Marked as learned!");
  };

  const card = activeCards[current];

  return (
    <PageWrapper>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
          <Layers className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold">Flashcard Generator</h1>
          <p className="text-sm text-muted-foreground">Generate 3D flip flashcards from any topic</p>
        </div>
      </div>

      {cards.length === 0 ? (
        <>
          <Textarea
            placeholder="Paste notes or type a topic..."
            value={input}
            onChange={(e) => { setInput(e.target.value); setError(""); }}
            maxLength={10000}
            className={`min-h-[150px] mb-1 ${error ? "border-destructive" : ""}`}
          />
          {error && <p className="text-xs text-destructive mb-1">{error}</p>}
          <p className="text-xs text-muted-foreground mb-4">{input.length.toLocaleString()} / 10,000 characters</p>
          <Button onClick={handleGenerate} disabled={loading} className="gradient-bg text-primary-foreground">Generate Flashcards</Button>
          {loading && <Loader message="Creating flashcards..." />}
        </>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{activeCards.length} cards remaining • {learned.size} learned</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={shuffleCards}><Shuffle className="h-4 w-4 mr-1" /> Shuffle</Button>
              <Button variant="outline" size="sm" onClick={() => { setCards([]); setCurrent(0); setLearned(new Set()); }}>New Deck</Button>
            </div>
          </div>
          <Progress value={(learned.size / cards.length) * 100} className="h-2" />
          {activeCards.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="font-display font-bold text-xl mb-2">All Cards Learned!</h2>
              <Button variant="outline" onClick={() => setLearned(new Set())}>Review Again</Button>
            </div>
          ) : card && (
            <>
              <div className="flip-card mx-auto cursor-pointer" style={{ width: "100%", maxWidth: 480, height: 280 }} onClick={() => setFlipped(!flipped)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped(!flipped); } }} tabIndex={0} role="button" aria-label={flipped ? "Flip to question" : "Flip to answer"}>
                <div className={cn("flip-card-inner relative w-full h-full", flipped && "flipped")}>
                  <div className="flip-card-front absolute inset-0 rounded-2xl border bg-card p-8 flex flex-col items-center justify-center card-shadow">
                    <span className={cn("text-xs px-2.5 py-1 rounded-full border mb-4", diffColors[card.difficulty])}>{card.difficulty}</span>
                    <p className="text-center font-display font-semibold text-lg">{card.question}</p>
                    <p className="text-xs text-muted-foreground mt-4">Click to flip</p>
                  </div>
                  <div className="flip-card-back absolute inset-0 rounded-2xl border gradient-bg p-8 flex flex-col items-center justify-center">
                    <p className="text-center text-primary-foreground font-medium">{card.answer}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" size="icon" disabled={current === 0} onClick={() => { setCurrent(current - 1); setFlipped(false); }}><ChevronLeft className="h-4 w-4" /></Button>
                <span className="text-sm font-medium">{current + 1} / {activeCards.length}</span>
                <Button variant="outline" size="icon" disabled={current >= activeCards.length - 1} onClick={() => { setCurrent(current + 1); setFlipped(false); }}><ChevronRight className="h-4 w-4" /></Button>
                <Button variant="outline" size="sm" onClick={markLearned} className="ml-2"><Check className="h-4 w-4 mr-1" /> Learned</Button>
              </div>
            </>
          )}
        </div>
      )}
    </PageWrapper>
  );
}
