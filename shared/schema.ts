import { z } from "zod";

export const autoSuggestionRequestSchema = z.object({
  context: z.string(),
  cursorPosition: z.number(),
});

export type AutoSuggestionRequest = z.infer<typeof autoSuggestionRequestSchema>;

export const autoSuggestionResponseSchema = z.object({
  suggestion: z.string(),
});

export type AutoSuggestionResponse = z.infer<typeof autoSuggestionResponseSchema>;
