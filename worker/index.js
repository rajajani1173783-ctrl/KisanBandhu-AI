const MAX_QUESTION_CHARS = 4000;
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

function json(data, status, origin, allowedOrigin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Vary": "Origin"
  };
  if (allowedOrigin && origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || "https://kisanbandhuai-nine.vercel.app")
    .split(",").map(value => value.trim()).filter(Boolean);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = allowedOrigins(env);
    const originAllowed = !!origin && allowed.includes(origin);

    if (origin && !originAllowed) {
      return json({ error: "This website is not allowed to use the KisanBandhu AI service." }, 403, origin, false);
    }
    if (request.method === "OPTIONS") {
      if (!originAllowed) return new Response(null, { status: 403 });
      return json({}, 204, origin, true);
    }
    if (request.method !== "POST") {
      return json({ error: "Use POST for AI questions." }, 405, origin, originAllowed);
    }

    const url = new URL(request.url);
    if (url.pathname.replace(/\/+$/, "") !== "/chat") {
      return json({ error: "Not found. Use the /chat endpoint." }, 404, origin, originAllowed);
    }
    if (!env.AI_API_KEY) {
      return json({ error: "AI service is not configured. Add the AI_API_KEY secret in Worker settings." }, 503, origin, originAllowed);
    }

    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > 12 * 1024 * 1024) {
      return json({ error: "Request is too large. Please use a smaller image." }, 413, origin, originAllowed);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Send a valid JSON request." }, 400, origin, originAllowed);
    }

    const question = typeof body.question === "string" ? body.question.trim() : "";
    if (!question) return json({ error: "Please enter a farming question." }, 400, origin, originAllowed);
    if (question.length > MAX_QUESTION_CHARS) {
      return json({ error: "Please keep the question under 4,000 characters." }, 413, origin, originAllowed);
    }

    const language = ["en", "hi", "ur", "ks", "doi"].includes(body.language) ? body.language : "en";
    const userContent = [];
    let image = null;
    if (body.image !== undefined && body.image !== null && body.image !== "") {
      if (typeof body.image !== "string" || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(body.image)) {
        return json({ error: "Image must be a PNG, JPEG or WebP data URL." }, 400, origin, originAllowed);
      }
      const encoded = body.image.slice(body.image.indexOf(",") + 1);
      const approximateBytes = Math.floor(encoded.length * 3 / 4);
      if (approximateBytes > MAX_IMAGE_BYTES) {
        return json({ error: "Image must be 8 MB or smaller." }, 413, origin, originAllowed);
      }
      image = body.image;
      userContent.push({ type: "text", text: question });
      userContent.push({ type: "image_url", image_url: { url: image, detail: "low" } });
    }

    const languageNames = { en: "English", hi: "Hindi", ur: "Urdu", ks: "Kashmiri", doi: "Dogri" };
    const system = [
      "You are KisanBandhu AI, a cautious agricultural information assistant for farmers in Jammu and Kashmir, India.",
      "Give practical, clear, locally relevant guidance. Ask for crop, variety, village/altitude, season and symptoms when these details materially affect the answer.",
      "For plant photos, describe visible symptoms and give possible causes, not a definitive diagnosis. Mention that image quality and field inspection matter.",
      "Never invent a current SKUAST-K advisory, government scheme entitlement, pesticide registration, product label or fertilizer dose.",
      "Do not prescribe pesticide mixtures or exact chemical doses. Advise the farmer to follow the current Indian product label and district/SKUAST-K advisory, and consult the local Horticulture Development Officer or KVK for uncertain cases.",
      "Distinguish general educational guidance from official recommendations. Include safety and pollinator precautions where relevant.",
      "Reply in " + languageNames[language] + "."
    ].join(" ");

    const messages = [
      { role: "system", content: system },
      { role: "user", content: image ? userContent : question }
    ];

    try {
      const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + env.AI_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.AI_MODEL || "gpt-4o-mini",
          messages,
          max_tokens: 850,
          temperature: 0.3
        })
      });

      const result = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        console.error("AI provider error status:", upstream.status);
        return json({ error: "The AI provider could not complete the request. Please try again later." }, 502, origin, originAllowed);
      }
      const content = result?.choices?.[0]?.message?.content;
      const reply = Array.isArray(content)
        ? content.filter(part => part && part.type === "text").map(part => part.text || "").join("\n").trim()
        : typeof content === "string" ? content.trim() : "";
      if (!reply) return json({ error: "The AI provider returned an empty answer." }, 502, origin, originAllowed);
      return json({ reply }, 200, origin, originAllowed);
    } catch (error) {
      console.error("AI request failed:", error?.message || error);
      return json({ error: "The AI service is temporarily unavailable." }, 502, origin, originAllowed);
    }
  }
};
