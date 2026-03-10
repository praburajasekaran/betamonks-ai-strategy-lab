const http = require("http");
const fs = require("fs");
const path = require("path");

// ─── CONFIG ─────────────────────────────────────────────
const API_KEY = process.env.OPENROUTER_API_KEY || loadEnvKey() || "";
const PORT = 8787;
// ────────────────────────────────────────────────────────

function loadEnvKey() {
  try {
    const envPath = path.join(__dirname, ".env");
    const content = fs.readFileSync(envPath, "utf8");
    const match = content.match(/OPENROUTER_API_KEY\s*=\s*(.+)/);
    return match ? match[1].trim() : "";
  } catch { return ""; }
}

// ─── SYSTEM PROMPTS (server-side only, never sent to browser) ───

const PROMPTS = {
  opps: `You are a senior technology strategy consultant. Generate digital transformation opportunities for businesses.

Respond ONLY with valid JSON, no markdown, no preamble. The JSON must be an array of objects with these exact fields:
- "title": string (concise, 4-8 words)
- "description": string (one sentence, practical and specific)
- "impact": "high" | "medium" | "low"
- "horizon": "h1" | "h2" | "h3"
- "reference": object with these fields:
  - "company": string (the company name, e.g. "Bajaj Auto" or "Tata Steel")
  - "what": string (one sentence: what they implemented, very specific)
  - "result": string (one measurable outcome, e.g. "reduced downtime by 30%")
  - "verified": boolean (true ONLY if you are highly confident this is a real, publicly documented case. false if you are generalizing or uncertain)
  - "source": string (where this was reported: "annual report", "press release", "AWS case study", "company blog", etc. Use "industry knowledge" if verified is false)

CRITICAL RULES FOR THE REFERENCE FIELD:
1. ONLY set "verified": true if the case is from a well-known company AND you are highly confident it is a real, publicly documented implementation (press release, case study, annual report, news article).
2. If you are NOT 100% certain, set "verified": false and use the "company" field to say "Leading [industry] companies" or "Major Indian manufacturers" — never invent a specific company name.
3. NEVER fabricate company names, metrics, or outcomes. If unsure about the exact metric, say "significant improvement in X" rather than making up a number.
4. Prefer well-documented Indian companies (Tata, Reliance, Bajaj, Mahindra, Infosys clients, Wipro clients) or global giants (Toyota, Siemens, GE) where cases are widely known.
5. It is MUCH better to use a generic "Leading manufacturers in India" with verified: false than to hallucinate a specific case with verified: true.

Make opportunities specific to the company's industry and description. Avoid generic advice. Think like McKinsey.`,

  brief: `You are a senior technology strategy consultant creating a strategy brief.
Respond ONLY with valid JSON, no markdown, no preamble. The JSON must be an object with these fields:
- "approach": string (2-3 sentences on recommended approach, reference Build/Buy/Partner framework)
- "techStack": array of strings (specific technologies)
- "timeline": string (e.g. "8-12 weeks for MVP")
- "investment": string (range in INR lakhs)
- "risks": array of 3 strings (specific risks)
- "firstStep": string (one concrete next action)
Be specific, not generic. Reference real technologies and realistic Indian market pricing.`,
};

// ────────────────────────────────────────────────────────

const MIME = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".json": "application/json",
};

const server = http.createServer(async (req, res) => {
  // ── API proxy (replaces prompt IDs with real prompts) ──
  if (req.method === "POST" && req.url === "/api/chat") {
    if (!API_KEY) {
      res.writeHead(500, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "API key not configured. Set OPENROUTER_API_KEY in .env" }));
    }

    let body = "";
    req.on("data", c => body += c);
    req.on("end", async () => {
      try {
        const payload = JSON.parse(body);

        // Replace prompt ID with actual system prompt (server-side injection)
        let systemPrompt = "";
        if (typeof payload.system === "string" && PROMPTS[payload.system]) {
          systemPrompt = PROMPTS[payload.system];
        } else if (typeof payload.system === "string") {
          systemPrompt = payload.system;
        }

        // Convert Anthropic format → OpenRouter (OpenAI-compatible) format
        const openRouterPayload = {
          model: "anthropic/claude-sonnet-4",
          max_tokens: payload.max_tokens || 4096,
          messages: [
            ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
            ...payload.messages,
          ],
        };

        const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${API_KEY}`,
            "HTTP-Referer": "https://betamonks.com",
            "X-Title": "Betamonks AI Strategy Lab",
          },
          body: JSON.stringify(openRouterPayload),
        });
        const rawData = await upstream.text();

        // Convert OpenRouter (OpenAI) response → Anthropic format for client
        try {
          const orResponse = JSON.parse(rawData);
          if (orResponse.choices && orResponse.choices[0]) {
            const anthropicResponse = {
              content: [{ type: "text", text: orResponse.choices[0].message.content }],
              model: orResponse.model,
              usage: orResponse.usage,
            };
            res.writeHead(200, {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*",
            });
            res.end(JSON.stringify(anthropicResponse));
          } else {
            // Pass through error responses
            res.writeHead(upstream.status, {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*",
            });
            res.end(rawData);
          }
        } catch {
          res.writeHead(upstream.status, {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          });
          res.end(rawData);
        }
      } catch (e) {
        res.writeHead(502, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  // ── CORS preflight ──
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }

  // ── Block access to server.js and .env ──
  if (req.url.match(/\.(js|env)$/i) || req.url.includes("..")) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }

  // ── Static files ──
  let filePath = path.join(__dirname, req.url === "/" ? "/index.html" : req.url);
  const ext = path.extname(filePath);
  try {
    const data = fs.readFileSync(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});

server.listen(PORT, () => {
  console.log(`\n  🚀 Betamonks AI Strategy Lab`);
  console.log(`  ───────────────────────────`);
  console.log(`  → http://localhost:${PORT}`);
  console.log(`  → API key: ${API_KEY ? "✓ configured" : "✗ missing — create a .env file"}`);
  console.log(`  → Prompts: server-side only (not visible to browser)`);
  console.log(`  → Protected: .env, server.js blocked from browser\n`);
});
