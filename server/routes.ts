import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { GoogleGenAI } from "@google/genai";
import { autoSuggestionRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI-powered autosuggestion endpoint
  app.post("/api/suggest", async (req, res) => {
    try {
      // Check for API key
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "GEMINI_API_KEY not configured" });
      }

      const parsed = autoSuggestionRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request" });
      }

      const { context, cursorPosition } = parsed.data;
      
      // Extract text before cursor for context
      const textBeforeCursor = context.substring(0, cursorPosition);
      const lastLines = textBeforeCursor.split('\n').slice(-5).join('\n');
      
      // Generate suggestion using Gemini
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `You are a writing assistant helping complete markdown text. Given the context below, suggest a brief, natural continuation (1-2 sentences max). Only provide the suggestion text, no explanations or quotes.

Context:
${lastLines}

Suggestion:`;

      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-exp",
        contents: prompt,
        config: {
          maxOutputTokens: 100,
          temperature: 0.7,
        },
      });

      const suggestion = response.text?.trim() || "";
      
      res.json({ suggestion });
    } catch (error) {
      console.error("Suggestion error:", error);
      res.status(500).json({ error: "Failed to generate suggestion" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
