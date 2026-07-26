import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { articles } from "./src/data/articles";
import { aiTools } from "./src/data/aiTools";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured.");
    }
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };

  // API Route: Health Check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "AI Daily Hub API", timestamp: new Date().toISOString() });
  });

  // API Route: Gemini Summarize Article / Content
  app.post("/api/gemini/summarize", async (req, res) => {
    try {
      const { text, title } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Missing text to summarize" });
      }

      const ai = getGeminiClient();
      const prompt = `You are AI Daily Hub's Senior Executive Editor. Provide a crisp 3-bullet key takeaway executive summary for the following AI article titled "${title || 'AI Insights'}":\n\n${text.substring(0, 4000)}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a concise, world-class AI research analyst. Format output as 3 clear, high-impact bullet points with bold key concepts."
        }
      });

      res.json({ summary: response.text });
    } catch (err: any) {
      console.error("Gemini Summarize Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI summary." });
    }
  });

  // API Route: Gemini Prompt Builder / Optimizer
  app.post("/api/gemini/prompt-builder", async (req, res) => {
    try {
      const { userGoal, modelTarget } = req.body;
      if (!userGoal) {
        return res.status(400).json({ error: "Missing userGoal" });
      }

      const ai = getGeminiClient();
      const prompt = `Optimize and expand this prompt for ${modelTarget || 'Gemini/Claude/GPT-4o'} foundation models using modern prompt engineering best practices (role persona, constraints, XML delimiters, and step-by-step reasoning triggers):\n\nUser Goal: ${userGoal}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are AI Daily Hub's Chief Prompt Architect. Provide a production-ready, beautifully structured optimized prompt template ready for copy-pasting."
        }
      });

      res.json({ optimizedPrompt: response.text });
    } catch (err: any) {
      console.error("Gemini Prompt Builder Error:", err);
      res.status(500).json({ error: err.message || "Failed to optimize prompt." });
    }
  });

  // API Route: Gemini AI Assistant Q&A
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, context } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Missing user message" });
      }

      const ai = getGeminiClient();
      const promptContext = context ? `Context Article: ${context}\n\n` : '';
      const fullPrompt = `${promptContext}User Question: ${message}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: fullPrompt,
        config: {
          systemInstruction: "You are AI Daily Hub's interactive AI Intelligence Assistant. Answer queries accurately, concisely, and with high technical authority regarding AI news, tools, models, and tutorials."
        }
      });

      res.json({ reply: response.text });
    } catch (err: any) {
      console.error("Gemini Assistant Chat Error:", err);
      res.status(500).json({ error: err.message || "Failed to communicate with AI Assistant." });
    }
  });

  // Static image directory with 1-year caching and ETag support
  app.use('/images', express.static(path.join(process.cwd(), 'public/images'), {
    maxAge: '1y',
    etag: true,
    lastModified: true
  }));

  // Dynamic Route: robots.txt
  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain");
    res.send(`User-agent: *
Allow: /

Sitemap: https://aidailyhub.com/sitemap.xml
RSS: https://aidailyhub.com/rss.xml
`);
  });

  // Dynamic Route: RSS Feed (/rss.xml)
  app.get("/rss.xml", (_req, res) => {
    const rssItems = articles.map(art => `
    <item>
      <title><![CDATA[${art.title}]]></title>
      <link>https://aidailyhub.com/article/${art.slug}</link>
      <guid>https://aidailyhub.com/article/${art.slug}</guid>
      <pubDate>${new Date(art.publishDate).toUTCString()}</pubDate>
      <description><![CDATA[${art.summary}]]></description>
      <category>${art.category}</category>
    </item>`).join('');

    const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AI Daily Hub – Production AI News & Educational Hub</title>
    <link>https://aidailyhub.com</link>
    <description>Fresh Artificial Intelligence news, ChatGPT, Gemini, Claude updates, and AI tutorials every day.</description>
    <language>en-us</language>
    <atom:link href="https://aidailyhub.com/rss.xml" rel="self" type="application/rss+xml" />
    ${rssItems}
  </channel>
</rss>`;

    res.set("Content-Type", "text/xml");
    res.send(rssXml);
  });

  // Dynamic Route: Sitemap XML (/sitemap.xml)
  app.get("/sitemap.xml", (_req, res) => {
    const articleUrls = articles.map(art => `
  <url>
    <loc>https://aidailyhub.com/article/${art.slug}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`).join('');

    const toolUrls = aiTools.map(tool => `
  <url>
    <loc>https://aidailyhub.com/tool/${tool.slug}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://aidailyhub.com/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>always</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://aidailyhub.com/blog</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://aidailyhub.com/tools</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://aidailyhub.com/news</loc>
    <changefreq>always</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://aidailyhub.com/tutorials</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://aidailyhub.com/comparisons</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  ${articleUrls}
  ${toolUrls}
</urlset>`;

    res.set("Content-Type", "text/xml");
    res.send(sitemapXml);
  });

  // Alias route for main.index.html if directly requested
  app.get("/main.index.html", (_req, res, next) => {
    if (process.env.NODE_ENV === "production") {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    } else {
      next(); // let Vite middleware handle it
    }
  });

  // Vite Middleware integration in dev mode, static serving in production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Daily Hub Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
