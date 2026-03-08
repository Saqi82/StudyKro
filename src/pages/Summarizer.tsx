import { useState } from "react";
import { askOllama } from "@/lib/ollama";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import PageWrapper from "@/components/PageWrapper";
import Loader from "@/components/Loader";
import { toast } from "sonner";
import { FileText, Lightbulb, BookOpen, AlertTriangle } from "lucide-react";

interface SummaryResult {
  title?: string;
  short_summary?: string;
  key_points?: string[];
  definitions?: { term: string; definition: string }[];
  important_formulas?: string[];
  remember_this?: string;
}

export default function Summarizer() {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SummaryResult | null>(null);

  const handleSubmit = async () => {
    if (!notes.trim()) { toast.error("Please paste some notes first"); return; }
    setLoading(true);
    setResult(null);
    try {
      const prompt = `You are an academic assistant. Analyze these student notes and return ONLY valid JSON (no extra text) in this exact format:
{
  "title": "detected topic title",
  "short_summary": "3 sentence summary",
  "key_points": ["point 1", "point 2", "point 3", "point 4", "point 5"],
  "definitions": [{"term": "...", "definition": "..."}],
  "important_formulas": ["formula if any"],
  "remember_this": "single most important takeaway"
}

Student Notes:
${notes}`;
      const data = await askOllama(prompt);
      if (data.error) { toast.error("AI response unclear, try again"); return; }
      setResult(data);
      toast.success("Notes summarized!");
    } catch (e: any) {
      toast.error(e.message || "Failed to connect to AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
          <FileText className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold">Notes Summarizer</h1>
          <p className="text-sm text-muted-foreground">Paste your lecture notes for an AI summary</p>
        </div>
      </div>

      <Textarea
        placeholder="Paste your lecture notes here..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="min-h-[200px] mb-4"
      />
      <Button onClick={handleSubmit} disabled={loading} className="gradient-bg text-primary-foreground">
        {loading ? "Summarizing..." : "Summarize Notes"}
      </Button>

      {loading && <Loader message="Summarizing your notes..." />}

      {result && (
        <div className="mt-8 space-y-6">
          {result.title && (
            <div className="p-6 rounded-xl border bg-card card-shadow">
              <h2 className="font-display font-bold text-xl mb-2">{result.title}</h2>
              <p className="text-muted-foreground">{result.short_summary}</p>
            </div>
          )}

          {result.key_points && result.key_points.length > 0 && (
            <div className="p-6 rounded-xl border bg-card">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-warning" /> Key Points
              </h3>
              <ol className="space-y-2 list-decimal list-inside text-sm">
                {result.key_points.map((p, i) => <li key={i}>{p}</li>)}
              </ol>
            </div>
          )}

          {result.definitions && result.definitions.length > 0 && (
            <div className="p-6 rounded-xl border bg-card">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-3">
                <BookOpen className="h-5 w-5 text-info" /> Definitions
              </h3>
              <div className="space-y-2">
                {result.definitions.map((d, i) => (
                  <div key={i} className="flex gap-2 text-sm">
                    <span className="font-semibold text-primary min-w-[120px]">{d.term}:</span>
                    <span className="text-muted-foreground">{d.definition}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.important_formulas && result.important_formulas.length > 0 && (
            <div className="p-6 rounded-xl border bg-card">
              <h3 className="font-display font-semibold mb-3">📐 Formulas</h3>
              <div className="space-y-1">
                {result.important_formulas.map((f, i) => (
                  <code key={i} className="block bg-muted px-3 py-2 rounded text-sm">{f}</code>
                ))}
              </div>
            </div>
          )}

          {result.remember_this && (
            <div className="p-6 rounded-xl border-2 border-warning/40 bg-warning/5">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-2">
                <AlertTriangle className="h-5 w-5 text-warning" /> Remember This!
              </h3>
              <p className="font-medium">{result.remember_this}</p>
            </div>
          )}
        </div>
      )}
    </PageWrapper>
  );
}
