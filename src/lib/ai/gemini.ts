import { GoogleGenAI } from "@google/genai";

let cachedClient: GoogleGenAI | null = null;

/**
 * Lazily instantiate the Gemini client so missing configuration
 * throws inside request handlers rather than at module load time.
 */
export function getGeminiClient(): GoogleGenAI {
  if (cachedClient) {
    return cachedClient;
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  cachedClient = new GoogleGenAI({
    apiKey,
  });

  return cachedClient;
}
