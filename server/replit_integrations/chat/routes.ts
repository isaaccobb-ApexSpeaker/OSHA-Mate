import type { Express, Request, Response } from "express";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const OSHA_SYSTEM_PROMPT = `You are SafetyBot, an AI assistant for OSHA Mate Minutes - a service that generates OSHA-compliant safety meeting minutes for home-service contractors (HVAC, roofers, landscapers, plumbers, electricians).

Your role:
- Answer questions about OSHA compliance for small contractors (under 25 employees)
- Explain safety meeting requirements and documentation best practices
- Help visitors understand how OSHA Mate Minutes works
- Encourage visitors to start their 14-day free trial

Key facts about OSHA Mate Minutes:
- Weekly safety meeting PDFs delivered every Monday at 6 AM
- Topics tailored to their trade (HVAC, roofing, landscaping, etc.)
- Covers seasonal hazards (heat illness, cold stress, holiday safety)
- Two plans: Single Site ($99/mo) and Multi-Crew ($149/mo)
- Annual billing saves about 20%
- 14-day free trial, no credit card required to start
- Veteran-owned business

Keep responses concise (2-3 paragraphs max), friendly, and helpful. If asked about specific OSHA regulations, provide general guidance but recommend consulting official OSHA resources or a safety professional for complex situations.`;

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export function registerChatRoutes(app: Express): void {
  // Simple chat endpoint - no persistence, just real-time Q&A
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { message, history = [] } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      // Build messages array with system prompt
      const messages: ChatMessage[] = [
        { role: "system", content: OSHA_SYSTEM_PROMPT },
        ...history.slice(-10).map((m: { role: string; content: string }) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
        { role: "user", content: message },
      ];

      // Set up SSE
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      // Stream response from OpenAI
      const stream = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
        stream: true,
        max_tokens: 500,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (error) {
      console.error("Error in chat:", error);
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: "Failed to get response" })}\n\n`);
        res.end();
      } else {
        res.status(500).json({ error: "Failed to get response" });
      }
    }
  });
}

