import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

function createAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

const OBJECT_BLUEPRINT_SCHEMA = {
  type: "object",
  properties: {
    className: {
      type: "string",
      description: "PascalCase Java class name representing the searched word or letter, e.g. CoffeeCup or LetterK.",
    },
    displayName: {
      type: "string",
      description: "Human-readable name of the object or word.",
    },
    category: {
      type: "string",
      description: "Short 1-2 word category such as Everyday, UI & Tech, Nature, Food, or Character.",
    },
    summary: {
      type: "string",
      description: "One crisp sentence explaining what this object represents in Java OOP for a frontend/UI developer.",
    },
    uiAnalogy: {
      type: "string",
      description: "One concise sentence connecting its Java fields/methods to frontend UI concepts like React state and event handlers.",
    },
    fields: {
      type: "array",
      description: "3 to 4 realistic Java fields representing the object's State.",
      items: {
        type: "object",
        properties: {
          type: { type: "string", description: "Java type: String, int, double, boolean, or char." },
          name: { type: "string", description: "camelCase Java field name." },
          initialValue: { type: "string", description: "Realistic initial literal value as a string, e.g. true, 42, or \"warm\"." },
          meaning: { type: "string", description: "Short plain-English explanation of what this state stores." },
        },
        required: ["type", "name", "initialValue", "meaning"],
      },
    },
    methods: {
      type: "array",
      description: "3 to 4 realistic Java methods representing the object's Behaviour.",
      items: {
        type: "object",
        properties: {
          returnType: { type: "string", description: "Java return type such as void, boolean, String, or int." },
          signature: { type: "string", description: "Method signature without return type, e.g. sip() or setTemperature(int c)." },
          effect: { type: "string", description: "Plain-English explanation of what calling this behaviour does to the object." },
          mutatesField: { type: "string", description: "Optional name of a field from fields array whose value changes when called, or empty string." },
          nextValue: { type: "string", description: "Optional new value for mutatesField when triggered in the interactive demo, or empty string." },
        },
        required: ["returnType", "signature", "effect", "mutatesField", "nextValue"],
      },
    },
  },
  required: ["className", "displayName", "category", "summary", "uiAnalogy", "fields", "methods"],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.post("/api/inspect", async (req, res) => {
    const rawWord = typeof req.body?.word === "string" ? req.body.word.trim() : "";
    if (!rawWord) {
      res.status(400).json({ error: "Please enter a word or letter to inspect." });
      return;
    }
    if (rawWord.length > 60) {
      res.status(400).json({ error: "Please keep the search word under 60 characters." });
      return;
    }

    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets. You can still click any curated word or letter below.",
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        system_instruction:
          "You are an insightful Java mentor teaching a UI/frontend developer. " +
          "When given any word, object, or single letter/character, model it as a simple, crystal-clear Java class " +
          "by identifying its State (fields = what it knows/stores) and Behaviour (methods = what it does). " +
          "Keep field names, method signatures, and explanations intuitive, vivid, and beginner-friendly. " +
          "Whenever a method logically changes one of the fields, set mutatesField to that exact field name and nextValue to the updated value.",
        input: `Model the word or letter "${rawWord}" as a Java object with its possible State (fields) and Behaviour (methods).`,
        store: false,
        generation_config: {
          thinking_level: "low",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: OBJECT_BLUEPRINT_SCHEMA,
        },
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: "Received an empty response from the inspection service. Please try again." });
        return;
      }

      const parsed = JSON.parse(rawJson);
      res.json({ blueprint: parsed });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to inspect word.";
      console.error("[/api/inspect] Gemini error:", message);
      res.status(500).json({
        error: "Could not inspect that word right now. Check your API key in Settings > Secrets or try one of the words below.",
      });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mote server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
