import { supabase } from "@/integrations/supabase/client";

export async function callAI(functionName: string, body: Record<string, any>) {
  const { data, error } = await supabase.functions.invoke(functionName, { body });

  if (error) {
    throw new Error(error.message || "AI request failed");
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return data;
}
