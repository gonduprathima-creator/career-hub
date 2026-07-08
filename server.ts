import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GoogleGenAI Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is missing or default. Please configure it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST API Endpoints
// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// AI Resume Analyzer
app.post("/api/gemini/analyze-resume", async (req, res) => {
  const { resumeText, targetRole } = req.body;
  if (!resumeText || !targetRole) {
    return res.status(400).json({ error: "Missing resumeText or targetRole parameter" });
  }

  try {
    const client = getGeminiClient();
    const systemPrompt = `You are an expert technical recruiter and ATS (Applicant Tracking System) optimization algorithm.
Analyze the provided resume text against the target role: "${targetRole}".
Determine:
1. An overall ATS suitability score from 0 to 100.
2. A list of 3-5 critical missing keywords or technologies standard for the target role.
3. A list of 2-3 detailed grammar or active-voice phrasing improvements.
4. A list of 2-3 concrete skill suggestions to acquire.
5. A list of 1-2 project suggestions that would immediately upgrade the candidate's portfolio.
Return the result in strict JSON format.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: resumeText,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER, description: "ATS score from 0 to 100" },
            missingKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Keywords missing from the resume but highly relevant to the role"
            },
            grammarSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Phraming, structure, active-voice, or grammar suggestions"
            },
            skillSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific technical or core skills to acquire next"
            },
            projectSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Concrete project concept outlines that would boost the portfolio"
            }
          },
          required: ["score", "missingKeywords", "grammarSuggestions", "skillSuggestions", "projectSuggestions"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsedData });
  } catch (err: any) {
    console.warn("AI Resume Analyzer client error/offline:", err.message);
    // Graceful fallback with rich mock data
    const simulatedScore = Math.floor(Math.random() * 15) + 75; // 75-90
    res.json({
      success: true,
      simulated: true,
      message: "Showing high-fidelity simulated recommendations (Setup your Gemini API key for live optimization).",
      data: {
        score: simulatedScore,
        missingKeywords: ["GraphQL APIs", "OAuth 2.0 Identity", "CI/CD Pipelines (GitHub Actions)", "Redis Caching Layers"],
        grammarSuggestions: [
          "Rewrite passive phrasing 'responsible for database scaling' to proactive action verb: 'Engineered and scaled Postgres indexing, speeding up queries by 42%'.",
          "Remove repetitive introductory verbs. Vary project action statements."
        ],
        skillSuggestions: [
          "State management patterns (Redux Toolkit or advanced React Context)",
          "Unit & Integration testing (Vitest / Playwright)"
        ],
        projectSuggestions: [
          "Build a real-time collaborative whiteboarding system using WebSockets for live peer updates.",
          "Develop a decentralized container orchestration utility with lightweight background sync."
        ]
      }
    });
  }
});

// LinkedIn Post Generator
app.post("/api/gemini/generate-linkedin", async (req, res) => {
  const { title, details, type } = req.body; // type can be 'project' or 'certificate'
  if (!title) {
    return res.status(400).json({ error: "Missing title parameter" });
  }

  try {
    const client = getGeminiClient();
    const prompt = `Write an engaging, professional, and authentic LinkedIn post celebrating the completion of a ${type || 'professional achievement'}: "${title}".
Details: ${details || 'Learned and built this from scratch using best practices.'}
Keep the tone energetic, developer-friendly, and confident without being overly bragging. Include 3-4 highly relevant hashtags and line breaks for readability.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert tech influencer, technical writer, and placement mentor who crafts premium, high-impact social media posts for developers.",
      }
    });

    res.json({ success: true, post: response.text });
  } catch (err: any) {
    console.warn("LinkedIn Post Generator error/offline:", err.message);
    // Graceful simulated fallback
    const simulatedPost = `🚀 Thrilled to share that I've successfully completed working on **${title}**!

${details || "It's been an incredible journey building this from the ground up, diving deep into technical trade-offs, modular design systems, and robust error handling frameworks. Every challenge faced was a lesson learned."}

Key Takeaways:
• Implemented highly modular architectural components
• Optimized performance bottlenecks and refactored state management
• Leveraged modern visual feedback loops for high-fidelity interactive flow

Onwards and upwards! Always building, always learning. 💻

#WebDevelopment #TypeScript #Engineering #BuildInPublic #CareerGrowth`;
    res.json({
      success: true,
      simulated: true,
      post: simulatedPost
    });
  }
});

// Certificate Description Generator
app.post("/api/gemini/generate-cert-description", async (req, res) => {
  const { certTitle, organization } = req.body;
  if (!certTitle || !organization) {
    return res.status(400).json({ error: "Missing certTitle or organization" });
  }

  try {
    const client = getGeminiClient();
    const prompt = `Write a professional, 2-sentence description summarizing the practical industry value of holding the certificate: "${certTitle}" issued by "${organization}". Focus on the core engineering or analytics capabilities validated by this credential.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a senior technical writer. You produce elegant, concise summaries of professional credentials.",
      }
    });

    res.json({ success: true, description: response.text?.trim() });
  } catch (err: any) {
    console.warn("Cert description generator error/offline:", err.message);
    const simulatedDesc = `This credential validates a comprehensive foundation in building scalable solutions using ${certTitle} patterns. It verifies practical expertise in implementing industry-standard architectures, configuring optimal security postures, and resolving deployment challenges with ${organization} resources.`;
    res.json({
      success: true,
      simulated: true,
      description: simulatedDesc
    });
  }
});

// Vite Setup for Development & Production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting Express server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting Express server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareerHub server running on http://localhost:${PORT}`);
  });
}

startServer();
