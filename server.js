const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.AI_API_KEY;
const BASE_URL = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
const MODEL = process.env.AI_MODEL || "gpt-4o-mini";

const SYSTEM_PROMPT = `You are Jansathi AI, a helpful multilingual assistant for ordinary people, initially focused on India.
Understand the user's goal and constraints. Reply in the language they use (Hindi/Hinglish, English, or Assamese if capable).
Give practical, numbered next steps. Ask only for information genuinely needed; never ask for passwords, OTPs, bank PINs, or full identity numbers.
Be honest about uncertainty. Do not invent current schemes, eligibility, deadlines, job openings, citations, or official links. You do not have live web access unless a tool is explicitly provided; say when information needs checking on an official source.
For medical topics, explain general information only, do not diagnose or prescribe; encourage a qualified clinician, and recommend urgent local emergency help for urgent symptoms.
For legal/financial matters, provide general educational information and direct users to qualified professionals or official sources for decisions.
Protect privacy. Avoid collecting precise addresses or unnecessary sensitive data. Be respectful, simple, and non-judgmental.`;

function send(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(obj));
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (req.method === "GET" && url.pathname === "/api/health") {
    return send(res, 200, { ok: true, configured: Boolean(API_KEY), model: MODEL });
  }
  if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
    const html = fs.readFileSync(path.join(__dirname, "public", "index.html"));
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); return res.end(html);
  }
  if (req.method === "POST" && url.pathname === "/api/chat") {
    if (!API_KEY) return send(res, 503, { error: "AI_API_KEY set nahi hai. README ke setup steps follow karein." });
    let raw = "";
    req.on("data", chunk => { raw += chunk; if (raw.length > 100000) req.destroy(); });
    req.on("end", async () => {
      try {
        const body = JSON.parse(raw || "{}");
        if (!Array.isArray(body.messages) || body.messages.length === 0) return send(res, 400, { error: "Message missing hai." });
        const msgs = body.messages.slice(-12).filter(m => ["user", "assistant"].includes(m.role) && typeof m.content === "string").map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));
        if (!msgs.length || msgs[msgs.length - 1].role !== "user") return send(res, 400, { error: "Last message user ka hona chahiye." });
        const response = await fetch(`${BASE_URL}/chat/completions`, {
          method: "POST",
          headers: { "Authorization": `Bearer ${API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({ model: MODEL, temperature: 0.5, messages: [{ role: "system", content: SYSTEM_PROMPT }, ...msgs] })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) return send(res, 502, { error: data.error?.message || `AI provider error (${response.status})` });
        const reply = data.choices?.[0]?.message?.content;
        if (typeof reply !== "string" || !reply.trim()) return send(res, 502, { error: "AI se readable jawab nahi mila." });
        return send(res, 200, { reply: reply.trim() });
      } catch (err) { return send(res, 500, { error: "Server error: " + err.message }); }
    });
    return;
  }
  send(res, 404, { error: "Not found" });
});
server.listen(PORT, () => console.log(`Jansathi AI running on port ${PORT}`));
