import { useMemo } from "react";
import { motion } from "framer-motion";
import { Brain } from "lucide-react";

const tips = [
  "Break study sessions into 25-minute chunks (Pomodoro)…",
  "Teaching someone else is the best way to learn…",
  "Spaced repetition beats cramming every time…",
  "Take a 5-minute walk to boost memory retention…",
  "Active recall is more effective than re-reading…",
];

export default function Loader({ message = "AI is thinking..." }: { message?: string }) {
  const tip = useMemo(() => tips[Math.floor(Math.random() * tips.length)], []);

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      >
        <Brain className="h-10 w-10 text-primary" />
      </motion.div>
      <p className="font-display font-medium text-lg">{message}</p>
      <p className="text-sm text-muted-foreground max-w-sm text-center italic">💡 {tip}</p>
    </div>
  );
}
