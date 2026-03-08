const OLLAMA_URL = "http://localhost:11434";

export async function askOllama(prompt: string, model = "llama3") {
  const response = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      prompt,
      stream: false,
      format: "json",
    }),
  });

  if (!response.ok) throw new Error("Ollama is not running. Please start Ollama first.");

  const data = await response.json();

  try {
    return JSON.parse(data.response);
  } catch {
    return { error: "Could not parse AI response", raw: data.response };
  }
}

export async function checkOllamaStatus(): Promise<{ online: boolean; models: string[] }> {
  try {
    const res = await fetch(`${OLLAMA_URL}/api/tags`);
    const data = await res.json();
    return { online: true, models: data.models?.map((m: any) => m.name) || [] };
  } catch {
    return { online: false, models: [] };
  }
}
