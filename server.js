// Season Guard - Lightweight Static Server + Secure Gemini AI Proxy (Zero Dependencies)
const http = require("http");
const fs = require("fs");
const path = require("path");

// Load .env manually without external dependencies
function loadEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();

const PORT = process.env.PORT || 4173;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const urlPath = req.url.split("?")[0];

  // Health / AI status endpoint
  if (req.method === "GET" && urlPath === "/api/ai-status") {
    return sendJson(res, 200, { configured: Boolean(GEMINI_API_KEY) });
  }

  // Gemini AI Proxy endpoint
  if (req.method === "POST" && urlPath === "/api/ai") {
    if (!GEMINI_API_KEY) {
      return sendJson(res, 503, { error: "GEMINI_API_KEY is not configured in .env" });
    }

    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      try {
        const { systemPrompt, contents } = JSON.parse(body || "{}");
        const upstream = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemPrompt || "" }] },
              contents: contents || []
            })
          }
        );

        const data = await upstream.json();
        if (!upstream.ok) {
          return sendJson(res, upstream.status, { error: data?.error?.message || "Gemini API error" });
        }

        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
        return sendJson(res, 200, { reply });
      } catch (err) {
        return sendJson(res, 500, { error: err.message });
      }
    });
    return;
  }

  // Static file serving
  const safePath = path.normalize(urlPath === "/" ? "/index.html" : urlPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(__dirname, safePath);

  if (!filePath.startsWith(__dirname) || safePath.includes(".env")) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not Found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Season Guard running at http://localhost:${PORT} (Gemini Proxy: ${GEMINI_API_KEY ? "Active" : "Not Set"})`);
});
