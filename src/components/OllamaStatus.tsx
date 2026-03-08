import { useEffect, useState } from "react";
import { checkOllamaStatus } from "@/lib/ollama";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function OllamaStatus() {
  const [online, setOnline] = useState<boolean | null>(null);
  const [models, setModels] = useState<string[]>([]);

  useEffect(() => {
    const check = async () => {
      const status = await checkOllamaStatus();
      setOnline(status.online);
      setModels(status.models);
    };
    check();
    const interval = setInterval(check, 30000);
    return () => clearInterval(interval);
  }, []);

  if (online === null) return null;

  if (online) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-success/10 text-success">
        <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
        AI Online
      </span>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-destructive/10 text-destructive cursor-pointer hover:bg-destructive/20 transition-colors">
          <span className="w-2 h-2 rounded-full bg-destructive" />
          AI Offline
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display">Setup Ollama (Local AI)</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <p className="text-muted-foreground">Follow these steps to start the local AI:</p>
          <ol className="space-y-2 list-decimal list-inside">
            <li>Download Ollama from <a href="https://ollama.ai" target="_blank" rel="noreferrer" className="text-primary underline">ollama.ai</a></li>
            <li>Open terminal and run: <code className="bg-muted px-1.5 py-0.5 rounded text-xs">ollama pull llama3</code></li>
            <li>Start the server: <code className="bg-muted px-1.5 py-0.5 rounded text-xs">ollama serve</code></li>
            <li>Refresh this page</li>
          </ol>
        </div>
      </DialogContent>
    </Dialog>
  );
}
