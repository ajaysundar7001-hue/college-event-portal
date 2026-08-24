import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint for Cloud Run container probes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Optional AI Mascot Companion API route
  app.post("/api/ask-mascot", async (req, res) => {
    try {
      const { prompt, mascot = "tora" } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          reply: `Hey! 🐯 Welcome to MSEC! Our cartoon mascots are always ready to guide you around campus labs, fests, and cafeteria perks!`,
          mode: "fallback",
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt || "Give a brief cheer and welcome to MSEC campus!",
        config: {
          systemInstruction: `You are ${mascot.toUpperCase()} the cheerful MSEC Cartoon Campus Mascot. Answer briefly in 1-2 friendly, energetic cartoon sentences with emojis.`,
        },
      });

      res.json({
        reply: response.text || "Let's explore MSEC events! 🎉",
        mode: "live",
      });
    } catch (error) {
      console.error("AI Mascot chat error:", error);
      res.json({
        reply: "Campus Wi-Fi blip! But no worries, your mascots are here to guide you! 🚀",
        mode: "fallback",
      });
    }
  });

  // Vite middleware for development, or static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MSEC Campus Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
