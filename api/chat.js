const MAX_QUESTION_CHARS = 4000;
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

function send(res, status, data) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.json(data);
}

module.exports = async function handler(req, res) {
  // Allow browser preflight requests before validating the POST method.
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "Use POST for AI questions." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return send(res, 503, { error: "AI service is not configured. Add OPENAI_API_KEY in Vercel project environment variables." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return send(res, 400, { error: "Send a valid JSON request." });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question) return send(res, 400, { error: "Please enter a farming question." });
  if (question.length > MAX_QUESTION_CHARS) {
    return send(res, 413, { error: "Please keep the question under 4,000 characters." });
  }

  const languages = { en: "English", hi: "Hindi", ur: "Urdu", ks: "Kashmiri", doi: "Dogri" };
  const language = languages[body.language] ? body.language : "en";
  const userContent = [];
  let hasImage = false;

  if (body.image !== undefined && body.image !== null && body.image !== "") {
    if (typeof body.image !== "string" || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(body.image)) {
      return send(res, 400, { error: "Image must be a PNG, JPEG or WebP data URL." });
    }
    const encoded = body.image.slice(body.image.indexOf(",") + 1);
    const bytes = Math.floor(encoded.length * 3 / 4);
    if (bytes > MAX_IMAGE_BYTES) return send(res, 413, { error: "Image must be 3 MB or smaller." });
    hasImage = true;
    userContent.push({ type: "text", text: question });
    userContent.push({ type: "image_url", image_url: { url: body.image, detail: "low" } });
  }

  const system = [
    "You are KisanBandhu AI, a cautious agricultural information assistant for farmers in Jammu and Kashmir, India.",
    "Give practical, clear, locally relevant guidance. Ask for crop, variety, village/altitude, season and symptoms when these details materially affect the answer.",
    "For plant photos, describe visible symptoms and give possible causes, not a definitive diagnosis. Mention that image quality and field inspection matter.",
    "Never invent a current SKUAST-K advisory, government scheme entitlement, pesticide registration, product label or fertilizer dose.",
    "Do not prescribe pesticide mixtures or exact chemical doses. Advise the farmer to follow the current Indian product label and district/SKUAST-K advisory, and consult the local Horticulture Development Officer or KVK for uncertain cases.",
    "Distinguish general educational guidance from official recommendations. Include safety and pollinator precautions where relevant.",
    "Reply in " + languages[language] + "."
  ].join(" ");

  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + process.env.OPENAI_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: system },
          { role: "user", content: hasImage ? userContent : question }
        ],
        max_tokens: 850,
        temperature: 0.3
      })
    });

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const providerError = result && result.error ? result.error : {};
      const providerCode = typeof providerError.code === "string" ? providerError.code : "";
      const providerType = typeof providerError.type === "string" ? providerError.type : "";
      // Log only the provider status and error identifiers; never log credentials.
      console.error("OpenAI provider error:", upstream.status, providerCode || providerType || "unknown");
      let message = "The AI provider returned an error (HTTP " + upstream.status + ").";
      if (providerCode === "insufficient_quota" || providerType === "insufficient_quota") {
        message = "OpenAI API quota or billing limit reached. Check API billing, credits and project limits.";
      } else if (upstream.status === 401 || providerCode === "invalid_api_key") {
        message = "OpenAI API key was rejected. Check that the correct OPENAI_API_KEY is saved in Vercel Production environment variables.";
      } else if (upstream.status === 403) {
        message = "OpenAI denied this API request. Check project permissions, organization access and model access.";
      } else if (providerCode === "model_not_found" || upstream.status === 404) {
        message = "The configured OpenAI model is unavailable to this API project. Check the OPENAI_MODEL setting in Vercel.";
      } else if (upstream.status === 429) {
        message = "OpenAI rate limit reached. Wait briefly and try again; also check API usage and project limits.";
      } else if (upstream.status >= 500) {
        message = "OpenAI is temporarily unavailable. Please try again shortly.";
      }
      return send(res, 502, { error: message, providerStatus: upstream.status, providerCode: providerCode || null });
    }

    const content = result && result.choices && result.choices[0] && result.choices[0].message
      ? result.choices[0].message.content : "";
    const reply = Array.isArray(content)
      ? content.filter(part => part && part.type === "text").map(part => part.text || "").join("\n").trim()
      : typeof content === "string" ? content.trim() : "";

    if (!reply) return send(res, 502, { error: "The AI provider returned an empty answer." });
    return send(res, 200, { reply });
  } catch (error) {
    console.error("AI request failed:", error && error.message ? error.message : "unknown error");
    return send(res, 502, { error: "The AI service is temporarily unavailable. Please try again." });
  }
};
