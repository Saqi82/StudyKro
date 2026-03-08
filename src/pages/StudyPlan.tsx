import { useState, useEffect } from "react";
import { callAI } from "@/lib/ai";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import PageWrapper from "@/components/PageWrapper";
import Loader from "@/components/Loader";
import { toast } from "sonner";
import { Calendar, AlertTriangle } from "lucide-react";
import { useRateLimit } from "@/hooks/useRateLimit";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface DailyPlan { day: number; date?: string; focus_topic: string; tasks: string[]; hours: number; tip: string; }
interface StudyPlanResult { total_days: number; overall_strategy: string; daily_plans: DailyPlan[]; resources: string[]; warning?: string | null; }

export default function StudyPlan() {
  const [subject, setSubject] = useState("");
  const [examDate, setExamDate] = useState("");
  const [hours, setHours] = useState("3");
  const [level, setLevel] = useState("Intermediate");
  const [weakAreas, setWeakAreas] = useState("");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<StudyPlanResult | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const checkRate = useRateLimit();
  const isOnline = useOnlineStatus();

  useEffect(() => {
    const saved = localStorage.getItem("studyplan-checked");
    if (saved) setChecked(JSON.parse(saved));
  }, []);

  const toggleTask = (key: string) => {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    localStorage.setItem("studyplan-checked", JSON.stringify(next));
  };

  const handleGenerate = async () => {
    const newErrors: Record<string, string> = {};
    if (!subject.trim()) newErrors.subject = "Subject is required";
    if (!examDate) newErrors.examDate = "Exam date is required";
    else if (new Date(examDate) <= new Date()) newErrors.examDate = "Exam date must be in the future";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    if (!isOnline) { toast.error("You're offline"); return; }
    if (!checkRate()) return;
    setLoading(true);
    try {
      const data = await callAI("studyplan", { subject, examDate, hours, level, weakAreas });
      if (data.daily_plans) {
        setPlan(data);
        setChecked({});
        localStorage.removeItem("studyplan-checked");
        toast.success("Study plan created!");
      } else toast.error("AI response unclear, try again");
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
          <Calendar className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold">Study Plan Generator</h1>
          <p className="text-sm text-muted-foreground">AI-powered day-by-day study schedule</p>
        </div>
      </div>

      {!plan ? (
        <div className="space-y-4 max-w-md">
          <div>
            <Input
              placeholder="Subject (e.g., Organic Chemistry)"
              value={subject}
              onChange={(e) => { setSubject(e.target.value); setErrors(prev => ({ ...prev, subject: "" })); }}
              maxLength={200}
              className={errors.subject ? "border-destructive" : ""}
            />
            {errors.subject && <p className="text-xs text-destructive mt-1">{errors.subject}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Exam Date</label>
              <Input
                type="date"
                value={examDate}
                onChange={(e) => { setExamDate(e.target.value); setErrors(prev => ({ ...prev, examDate: "" })); }}
                className={errors.examDate ? "border-destructive" : ""}
              />
              {errors.examDate && <p className="text-xs text-destructive mt-1">{errors.examDate}</p>}
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Hours/Day</label>
              <Select value={hours} onValueChange={setHours}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{[1,2,3,4,5,6,7,8].map(h => <SelectItem key={h} value={String(h)}>{h} hours</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          <Textarea placeholder="Weak areas (optional)" value={weakAreas} onChange={(e) => setWeakAreas(e.target.value)} maxLength={2000} className="min-h-[80px]" />
          <p className="text-xs text-muted-foreground">{weakAreas.length.toLocaleString()} / 2,000 characters</p>
          <Button onClick={handleGenerate} disabled={loading} className="gradient-bg text-primary-foreground">Generate Study Plan</Button>
          {loading && <Loader message="Building your study plan..." />}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <p className="text-sm text-muted-foreground">{plan.total_days} days • {plan.overall_strategy}</p>
            <Button variant="outline" size="sm" onClick={() => setPlan(null)}>New Plan</Button>
          </div>
          {plan.warning && (
            <div className="p-4 rounded-xl border-2 border-destructive/40 bg-destructive/5 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
              <p className="text-sm">{plan.warning}</p>
            </div>
          )}
          <Accordion type="multiple" className="space-y-2">
            {plan.daily_plans.map((day) => (
              <AccordionItem key={day.day} value={`day-${day.day}`} className="border rounded-xl px-4">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3 text-left">
                    <span className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-xs font-bold text-primary-foreground">{day.day}</span>
                    <div>
                      <div className="font-display font-semibold text-sm">{day.focus_topic}</div>
                      <div className="text-xs text-muted-foreground">{day.date} • {day.hours}h</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="space-y-2 ml-11">
                    {day.tasks.map((task, ti) => {
                      const key = `${day.day}-${ti}`;
                      return (
                        <label key={key} className="flex items-center gap-2 text-sm cursor-pointer">
                          <Checkbox checked={!!checked[key]} onCheckedChange={() => toggleTask(key)} />
                          <span className={checked[key] ? "line-through text-muted-foreground" : ""}>{task}</span>
                        </label>
                      );
                    })}
                    {day.tip && <p className="text-xs text-primary mt-2 italic">💡 {day.tip}</p>}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          {plan.resources && plan.resources.length > 0 && (
            <div className="p-6 rounded-xl border bg-card">
              <h3 className="font-display font-semibold mb-3">📚 Recommended Resources</h3>
              <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                {plan.resources.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </PageWrapper>
  );
}
