import { defineConfig, loadEnv } from "vite";
import type { IncomingMessage, ServerResponse } from "node:http";
import react from "@vitejs/plugin-react";
import { GoogleGenAI } from "@google/genai";

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk: Buffer) => {
      raw += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

function localChatApiPlugin(apiKey: string) {
  const middleware = async (
    req: IncomingMessage,
    res: ServerResponse,
    next: () => void
  ) => {
    if (!req.url || !req.url.startsWith("/api/chat")) {
      return next();
    }

    if (req.method !== "POST") {
      return sendJson(res, 405, { error: "Method Not Allowed" });
    }

    if (!apiKey) {
      return sendJson(res, 500, {
        error: "Server configuration error: missing GEMINI_API_KEY in .env.",
      });
    }

    try {
      const body = await readJsonBody(req);
      const { contents, systemInstruction } = body;

      if (!contents || !Array.isArray(contents)) {
        return sendJson(res, 400, {
          error: "Missing or invalid chat contents in request body.",
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents as any,
        config: {
          systemInstruction:
            typeof systemInstruction === "string"
              ? systemInstruction
              : undefined,
          temperature: 0.3,
        },
      });

      return sendJson(res, 200, { text: response.text });
    } catch (error: any) {
      console.error("Local /api/chat Error:", error);
      return sendJson(res, 500, {
        error: error?.message || "Internal server error processing chat.",
      });
    }
  };

  return {
    name: "local-chat-api",
    configureServer(server: any) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server: any) {
      server.middlewares.use(middleware);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const geminiApiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || "";

  return {
    plugins: [react(), localChatApiPlugin(geminiApiKey)],
  };
});
