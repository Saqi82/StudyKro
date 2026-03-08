import { useState } from "react";
import { askOllama } from "@/lib/ollama";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageWrapper from "@/components/PageWrapper";
import Loader from "@/components/Loader";
import { toast } from "sonner";
import { Target, AlertTriangle, Clock, Trophy } from "lucide-react";

interface ExamTipsResult {
  likely_questions: string[];
  must_study_topics: string[];
  common_mistakes: string[];
  last_minute_tips: string[];
  time_management: string;
  scoring_strategy: string;
}

export default function ExamTips() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [examType, setExamType] = useState("Midterm");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExamTipsResult | null>(null);

  const handleGenerate = async () => {
    if (!subject.trim()) { toast.error("Enter a subject"); return; }
    setLoading(true);
    try {
      const prompt = `You are an exam expert. Predict exam content. Return ONLY valid JSON:
{"likely_questions":["q1","q2","q3","q4","q5"],"must_study_topics":["t1","t2","t3"],"common_mistakes":["m1","m2","m3"],"last_minute_tips":["tip1","tip2","tip3","tip4"],"time_management":"advice","scoring_strategy":"strategy"}
Subject: ${subject}, Topic: ${topic || "general"}, Exam type: ${examType}`;
      const data = await askOllama(prompt);
      if (data.likely_questions) {
        setResult(data);
        toast.success("Exam predictions ready!");
      } else {
        toast.error("AI response unclear, try again");
      }
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
          <Target className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold">Exam Predictor</h1>
          <p className="text-sm text-muted-foreground">Predict likely questions and get exam strategies</p>
        </div>
      </div>

      {!result ? (
        <div className="space-y-4 max-w-md">
          <Input placeholder="Subject (e.g., Data Structures)" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <Input placeholder="Specific topic (optional)" value={topic} onChange={(e) => setTopic(e.target.value)} />
          <Select value={examType} onValueChange={setExamType}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Midterm">Midterm</SelectItem>
              <SelectItem value="Final">Final Exam</SelectItem>
              <SelectItem value="Semester">Semester Exam</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleGenerate} disabled={loading} className="gradient-bg text-primary-foreground">
            Predict Exam Content
          </Button>
          {loading && <Loader message="Analyzing exam patterns..." />}
        </div>
      ) : (
        <div className="space-y-6">
          <Button variant="outline" size="sm" onClick={() => setResult(null)}>New Prediction</Button>

          {/* Likely Questions */}
          <div className="p-6 rounded-xl border bg-card">
            <h3 className="font-display font-semibold mb-4">🎯 Likely Exam Questions</h3>
            <div className="space-y-3">
              {result.likely_questions.map((q, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-lg bg-muted/50">
                  <span className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm">{q}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Must Study Topics */}
          <div className="p-6 rounded-xl border bg-card">
            <h3 className="font-display font-semibold mb-3">📌 Must Study Topics</h3>
            <div className="flex flex-wrap gap-2">
              {result.must_study_topics.map((t, i) => (
                <span key={i} className="px-3 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Common Mistakes */}
          <div className="p-6 rounded-xl border-2 border-destructive/30 bg-destructive/5">
            <h3 className="font-display font-semibold flex items-center gap-2 mb-3">
              <AlertTriangle className="h-5 w-5 text-destructive" /> Common Mistakes
            </h3>
            <ul className="space-y-2 text-sm">
              {result.common_mistakes.map((m, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-destructive">✗</span> {m}
                </li>
              ))}
            </ul>
          </div>

          {/* Last Minute Tips */}
          <div className="p-6 rounded-xl border bg-card">
            <h3 className="font-display font-semibold mb-3">✅ Last Minute Tips</h3>
            <ul className="space-y-2 text-sm">
              {result.last_minute_tips.map((t, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-success">✓</span> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Time Management & Strategy */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl border bg-card">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-info" /> Time Management
              </h3>
              <p className="text-sm text-muted-foreground">{result.time_management}</p>
            </div>
            <div className="p-6 rounded-xl border bg-card">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-2">
                <Trophy className="h-5 w-5 text-warning" /> Scoring Strategy
              </h3>
              <p className="text-sm text-muted-foreground">{result.scoring_strategy}</p>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
}
