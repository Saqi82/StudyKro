import { useState } from "react";
import { callAI } from "@/lib/ai";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageWrapper from "@/components/PageWrapper";
import Loader from "@/components/Loader";
import { toast } from "sonner";
import { ClipboardList, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRateLimit } from "@/hooks/useRateLimit";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface Question {
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

export default function Quiz() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [count, setCount] = useState("5");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [quizTitle, setQuizTitle] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");
  const checkRate = useRateLimit();
  const isOnline = useOnlineStatus();

  const handleGenerate = async () => {
    setError("");
    if (!topic.trim()) { setError("Enter a topic"); return; }
    if (topic.trim().length < 3) { setError("Topic must be at least 3 characters"); return; }
    if (!isOnline) { toast.error("You're offline"); return; }
    if (!checkRate()) return;
    setLoading(true);
    try {
      const data = await callAI("quiz", { topic, difficulty, count: parseInt(count) });
      if (data.questions) {
        setQuestions(data.questions);
        setQuizTitle(data.quiz_title || topic);
        setCurrentQ(0);
        setSelected(null);
        setScore(0);
        setFinished(false);
        toast.success("Quiz ready!");
      } else {
        toast.error("AI response unclear, try again");
      }
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const getCorrectIndex = (q: Question): number => {
    const ca = q.correct_answer.trim();
    const letterIndex = "ABCD".indexOf(ca.charAt(0).toUpperCase());
    if (ca.length <= 2 && letterIndex >= 0) return letterIndex;
    const fullMatch = q.options.findIndex(o => o === ca || o.replace(/^[A-D]\)\s*/, "") === ca);
    if (fullMatch >= 0) return fullMatch;
    return q.options.findIndex(o => o.charAt(0).toUpperCase() === ca.charAt(0).toUpperCase());
  };

  const handleSelect = (optIndex: number) => {
    if (selected !== null) return;
    setSelected(optIndex);
    const correctIdx = getCorrectIndex(questions[currentQ]);
    if (optIndex === correctIdx) setScore(score + 1);
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) { setCurrentQ(currentQ + 1); setSelected(null); }
    else setFinished(true);
  };

  const retake = () => { setCurrentQ(0); setSelected(null); setScore(0); setFinished(false); };

  const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;
  const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F";
  const feedback = pct >= 90 ? "Outstanding! 🌟" : pct >= 70 ? "Good job! Keep it up 💪" : pct >= 50 ? "Not bad, review the material 📚" : "More practice needed 🔁";
  const q = questions[currentQ];

  return (
    <PageWrapper>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
          <ClipboardList className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold">Quiz Generator</h1>
          <p className="text-sm text-muted-foreground">Test your knowledge with AI-generated quizzes</p>
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="space-y-4 max-w-md">
          <div>
            <Input
              placeholder="Topic (e.g., Photosynthesis)"
              value={topic}
              onChange={(e) => { setTopic(e.target.value); setError(""); }}
              maxLength={200}
              className={error ? "border-destructive" : ""}
            />
            {error && <p className="text-xs text-destructive mt-1">{error}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
              </SelectContent>
            </Select>
            <Select value={count} onValueChange={setCount}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 Questions</SelectItem>
                <SelectItem value="10">10 Questions</SelectItem>
                <SelectItem value="15">15 Questions</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleGenerate} disabled={loading} className="gradient-bg text-primary-foreground">Generate Quiz</Button>
          {loading && <Loader message="Creating quiz..." />}
        </div>
      ) : finished ? (
        <div className="text-center py-12 space-y-4">
          <div className="text-6xl font-display font-bold gradient-text">{pct}%</div>
          <div className="text-3xl font-display font-bold">Grade: {grade}</div>
          <p className="text-lg text-muted-foreground">{feedback}</p>
          <p className="text-sm text-muted-foreground">{score} / {questions.length} correct</p>
          <div className="flex gap-3 justify-center">
            <Button onClick={retake} variant="outline"><RotateCcw className="h-4 w-4 mr-1" /> Retake</Button>
            <Button onClick={() => setQuestions([])} className="gradient-bg text-primary-foreground">New Quiz</Button>
          </div>
        </div>
      ) : q && (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Question {currentQ + 1} of {questions.length}</span>
            <span>Score: {score}</span>
          </div>
          <div className="p-6 rounded-xl border bg-card">
            <h2 className="font-display font-semibold text-lg mb-6">{q.question}</h2>
            <div className="space-y-3">
              {q.options.map((opt, idx) => {
                const correctIdx = getCorrectIndex(q);
                const isCorrect = idx === correctIdx;
                const isSelected = idx === selected;
                return (
                  <button key={opt} onClick={() => handleSelect(idx)} disabled={selected !== null}
                    className={cn("w-full text-left p-4 rounded-lg border transition-all text-sm",
                      selected === null && "hover:border-primary/50 hover:bg-primary/5",
                      selected !== null && isCorrect && "border-success bg-success/10",
                      selected !== null && isSelected && !isCorrect && "border-destructive bg-destructive/10",
                      selected !== null && !isCorrect && !isSelected && "opacity-50"
                    )}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className="mt-4 p-4 rounded-lg bg-muted text-sm">
                <span className="font-semibold">Explanation:</span> {q.explanation}
              </div>
            )}
          </div>
          {selected !== null && (
            <Button onClick={nextQuestion} className="gradient-bg text-primary-foreground">
              {currentQ < questions.length - 1 ? "Next Question" : "See Results"}
            </Button>
          )}
        </div>
      )}
    </PageWrapper>
  );
}
