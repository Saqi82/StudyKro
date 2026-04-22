// ========== STUDYBUDDY AI OFFICIAL API INTEGRATION ==========
// Using Supabase Edge Functions for official AI backend calls.
// Local model API support is left commented for reference.

import { supabase } from "@/integrations/supabase/client";

export async function callAI(functionName: string, body: Record<string, any>) {
  const { data, error } = await supabase.functions.invoke(functionName, { body });

  if (error) {
    throw new Error(error.message || "AI request failed");
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  if (!data) {
    throw new Error("Empty response from AI service");
  }

  return data;
}

// ========== LEGACY LOCAL API ==========
// Previous local API implementation uses a StudyBuddy server on localhost.
// Keep it here commented out for debugging or fallback.
/*
import { callAI as callLocalAI } from "./aiLocal";

export async function callAI(functionName: string, body: Record<string, any>) {
  try {
    const result = await callLocalAI(functionName, body);
    if (!result) {
      throw new Error("Empty response from AI service");
    }
    return result;
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("timeout") || error.message.includes("API server")) {
        throw new Error(
          "StudyBuddy AI API server is not running. Please start it with: python api.py in Model folder"
        );
      }
      throw error;
    }
    throw new Error("Unknown error occurred during AI request");
  }
}
*/
