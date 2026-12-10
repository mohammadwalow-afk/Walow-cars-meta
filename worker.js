/* Walow AI Proxy — Cloudflare Worker
   يخبّئ مفتاح Gemini بعيداً عن الصفحة. Built with Walow AI Code · © Mohammad Walow
   المتغيرات (Settings → Variables and Secrets):
     GEMINI_API_KEY  (Secret)  مفتاحك من Google AI Studio
     ALLOWED_ORIGIN  (Text)    مثال: https://mohammadwalow-afk.github.io  (يمكن فصل أكثر من واحد بفاصلة)
     APP_TOKEN       (Secret)  كلمة سر اختيارية تضعها أيضاً في التطبيق
     MODEL           (Text)    اختياري، الافتراضي gemini-2.5-flash                        */
const MAX_BODY = 6 * 1024 * 1024;   // 6MB (صورة مضغوطة + نص)

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(s => s.trim()).filter(Boolean);
    const cors = {
      "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : (allowed[0] || "null"),
      "Access-Control-Allow-Headers": "Content-Type, X-Walow-Token",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin"
    };
    const out = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return out({ error: "method" }, 405);
    if (!env.GEMINI_API_KEY) return out({ error: "server not configured" }, 500);
    if (allowed.length && !allowed.includes(origin)) return out({ error: "origin" }, 403);
    if (env.APP_TOKEN && request.headers.get("X-Walow-Token") !== env.APP_TOKEN) return out({ error: "token" }, 401);

    const len = Number(request.headers.get("Content-Length") || 0);
    if (len > MAX_BODY) return out({ error: "too large" }, 413);
    let body;
    try { body = await request.json(); } catch (e) { return out({ error: "json" }, 400); }
    if (!body || !Array.isArray(body.contents) || !body.contents.length || body.contents.length > 24) return out({ error: "contents" }, 400);

    // نمرّر فقط الحقول المسموحة ونحدّ طول الإجابة
    const gc = Object.assign({}, body.generationConfig || {});
    gc.maxOutputTokens = Math.min(Number(gc.maxOutputTokens) || 800, 1200);
    const payload = { contents: body.contents, generationConfig: gc };
    if (body.systemInstruction) payload.systemInstruction = body.systemInstruction;

    const model = /^[a-z0-9.\-]+$/i.test(env.MODEL || "") && env.MODEL ? env.MODEL : "gemini-2.5-flash";
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify(payload)
    });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
  }
};
