import type { Express } from "express";
import { createServer, type Server } from "http";
import { autoSuggestionRequestSchema } from "@shared/schema";
import TrieSearch from "trie-search";
import words from "an-array-of-english-words";

// Document-aware autocomplete class
class DocumentAwareAutoComplete {
  private baseTrie: TrieSearch<{ word: string; frequency: number }>;
  private documentTrie: TrieSearch<{ word: string; frequency: number }>;
  private wordFrequency = new Map<string, number>();

  constructor() {
    // Initialize with 275k English words
    this.baseTrie = new TrieSearch("word", {
      min: 1,
      ignoreCase: true,
    });

    this.documentTrie = new TrieSearch("word", {
      min: 1,
      ignoreCase: true,
    });

    // Add all English words to base trie
    console.log(`Loading ${words.length} English words...`);
    words.forEach((word) => {
      this.baseTrie.map(word, { word, frequency: 1 });
    });
    console.log("Dictionary loaded successfully");
  }

  learnFromDocument(text: string) {
    const docWords = text.toLowerCase().match(/\b[\p{L}\p{N}]+\b/gu) || [];

    // Count word frequencies in document
    docWords.forEach((word) => {
      if (word.length < 2) return; // Skip single letters

      const freq = this.wordFrequency.get(word) || 0;
      this.wordFrequency.set(word, freq + 1);

      // Add to document trie with higher weight (prioritize user's vocabulary)
      this.documentTrie.map(word, { word, frequency: freq + 10 });
    });
  }

  suggest(prefix: string, limit = 5): string[] {
    if (!prefix || prefix.length < 1) return [];

    // Get suggestions from both tries
    const docResults = this.documentTrie.search(prefix) || [];
    const baseResults = this.baseTrie.search(prefix) || [];

    // Combine and prioritize document words
    const combined = [
      ...docResults.map((r) => ({ word: r.word, score: r.frequency })),
      ...baseResults.map((r) => ({ word: r.word, score: r.frequency })),
    ];

    // Remove duplicates, keeping highest score
    const uniqueWords = new Map<string, number>();
    combined.forEach(({ word, score }) => {
      const currentScore = uniqueWords.get(word) || 0;
      uniqueWords.set(word, Math.max(currentScore, score));
    });

    // Sort by score (document words will rank higher) and return top results
    return Array.from(uniqueWords.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([word]) => word);
  }
}

// Initialize autocomplete (singleton)
const autoComplete = new DocumentAwareAutoComplete();

// Simple cache for suggestions
const suggestionCache = new Map<
  string,
  { suggestion: string; timestamp: number }
>();
const CACHE_TTL = 30 * 1000; // 30 seconds (shorter cache since it's fast)

// Rate limiting (higher limits since it's local processing)
const userRequests = new Map<string, number[]>();
const RATE_LIMIT = 100; // requests per minute
const RATE_WINDOW = 60 * 1000; // 1 minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const requests = userRequests.get(ip) || [];
  const recentRequests = requests.filter((time) => now - time < RATE_WINDOW);

  if (recentRequests.length >= RATE_LIMIT) {
    return false;
  }

  recentRequests.push(now);
  userRequests.set(ip, recentRequests);
  return true;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/suggest", async (req, res) => {
    try {
      // Rate limiting
      const clientIp = req.ip || "unknown";
      if (!checkRateLimit(clientIp)) {
        return res.status(429).json({
          error: "Too many requests. Please wait a moment.",
        });
      }

      const parsed = autoSuggestionRequestSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request" });
      }

      const { context, cursorPosition } = parsed.data;

      // Learn from the user's document
      autoComplete.learnFromDocument(context);

      // Get the word being typed
      const textBeforeCursor = context.substring(0, cursorPosition);
      const match = textBeforeCursor.match(/[\p{L}\p{N}]+$/u);
      const currentWord = match ? match[0] : "";

      if (!currentWord || currentWord.length < 1) {
        return res.json({ suggestion: "" });
      }

      // Check cache
      const cacheKey = currentWord.toLowerCase();
      const cached = suggestionCache.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        return res.json({ suggestion: cached.suggestion });
      }

      // Get suggestions from trie
      const suggestions = autoComplete.suggest(currentWord, 1);
      const topSuggestion = suggestions[0] || "";

      // Return only the completion part (not the prefix user already typed)
      const completion = topSuggestion
        .toLowerCase()
        .startsWith(currentWord.toLowerCase())
        ? topSuggestion.substring(currentWord.length)
        : "";

      // Cache the result
      if (completion) {
        suggestionCache.set(cacheKey, {
          suggestion: completion,
          timestamp: Date.now(),
        });
      }

      res.json({ suggestion: completion });
    } catch (error: any) {
      console.error("Suggestion error:", error);
      res.status(500).json({ error: "Failed to generate suggestion" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
