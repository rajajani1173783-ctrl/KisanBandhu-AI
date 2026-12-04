const https = require("https");

const MAX_QUESTION_CHARS = 4000;
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

function send(res, status, data) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  return res.json(data);
}

module.exports = async function handler(req, res) {
  // Secret-safe live diagnostic. A GET performs a tiny generation request
  // so the browser can verify key, model access and provider connectivity.
  if (req.method === "GET") {
    const key = String(process.env.GEMINI_API_KEY || '').replace(/[^A-Za-z0-9_-]/g, '');
    const modelName = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
    if (!key) return send(res, 503, { service: "KisanBandhu Gemini gateway", configured: false });
    const probeBody = JSON.stringify({
      contents: [{ role: "user", parts: [{ text: "Reply with the single word OK." }] }],
      generationConfig: { maxOutputTokens: 8, temperature: 0 }
    });
    try {
      const probe = await new Promise((resolve, reject) => {
        const request = https.request({
          hostname: "generativelanguage.googleapis.com",
          path: "/v1beta/models/" + encodeURIComponent(modelName) + ":generateContent?key=" + encodeURIComponent(key),
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(probeBody)
          },
          timeout: 15000
        }, response => {
          let raw = "";
          response.setEncoding("utf8");
          response.on("data", chunk => { raw += chunk; });
          response.on("end", () => {
            let data = {};
            try { data = raw ? JSON.parse(raw) : {}; } catch {}
            resolve({ status: response.statusCode || 502, data });
          });
        });
        request.on("timeout", () => request.destroy(Object.assign(new Error("Request timed out"), { code: "ETIMEDOUT" })));
        request.on("error", reject);
        request.end(probeBody);
      });
      if (probe.status < 200 || probe.status >= 300) {
        const detail = probe.data && probe.data.error ? probe.data.error : {};
        return send(res, 502, {
          service: "KisanBandhu Gemini gateway",
          configured: true,
          model: modelName,
          providerStatus: probe.status,
          providerCode: detail.status || null,
          error: detail.message || "Google AI rejected the test request."
        });
      }
      const candidate = probe.data && probe.data.candidates && probe.data.candidates[0];
      const reply = candidate && candidate.content && candidate.content.parts
        ? candidate.content.parts.map(part => part.text || "").join("").trim() : "";
      return send(res, 200, {
        service: "KisanBandhu Gemini gateway",
        configured: true,
        model: modelName,
        providerStatus: probe.status,
        test: reply ? "passed" : "no_text_returned"
      });
    } catch (error) {
      return send(res, 502, {
        service: "KisanBandhu Gemini gateway",
        configured: true,
        model: modelName,
        diagnostic: error && error.code ? error.code : (error && error.name ? error.name : "UnknownError")
      });
    }
  }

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

  const apiKey = String(process.env.GEMINI_API_KEY || '').replace(/[^A-Za-z0-9_-]/g, '');
  if (!apiKey) {
    return send(res, 503, {
      error: "Free AI is not configured yet. Add GEMINI_API_KEY in Vercel Production environment variables."
    });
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
  const system = [
    "You are KisanBandhu AI, a cautious agricultural information assistant for farmers in Jammu and Kashmir, India.",
    "Give practical, clear, locally relevant guidance. Ask for crop, variety, village/altitude, season and symptoms when these details materially affect the answer.",
    "For plant photos, describe visible symptoms and give possible causes, not a definitive diagnosis. Mention that image quality and field inspection matter.",
    "Never invent a current SKUAST-K advisory, government scheme entitlement, pesticide registration, product label or fertilizer dose.",
    "Do not prescribe pesticide mixtures or exact chemical doses. Advise the farmer to follow the current Indian product label and district/SKUAST-K advisory, and consult the local Horticulture Development Officer or KVK for uncertain cases.",
    "Distinguish general educational guidance from official recommendations. Include safety and pollinator precautions where relevant.",
    "Reply in " + languages[language] + "."
  ].join(" ");

  const parts = [{ text: question }];
  if (body.image !== undefined && body.image !== null && body.image !== "") {
    if (typeof body.image !== "string" || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(body.image)) {
      return send(res, 400, { error: "Image must be a PNG, JPEG or WebP data URL." });
    }
    const comma = body.image.indexOf(",");
    const encoded = body.image.slice(comma + 1);
    const bytes = Math.floor(encoded.length * 3 / 4);
    if (bytes > MAX_IMAGE_BYTES) return send(res, 413, { error: "Image must be 3 MB or smaller." });
    const mimeType = body.image.slice(5, body.image.indexOf(";"));
    parts.push({ inline_data: { mime_type: mimeType, data: encoded } });
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts }],
    generationConfig: { maxOutputTokens: 850, temperature: 0.3 }
  });

  try {
    // Use Node's built-in HTTPS client instead of global fetch. This also works
    // on Vercel Node runtimes where global fetch may not be available.
    const upstream = await new Promise((resolve, reject) => {
      const request = https.request({
        hostname: "generativelanguage.googleapis.com",
        path: "/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey),
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload)
        },
        timeout: 20000
      }, response => {
        let raw = "";
        response.setEncoding("utf8");
        response.on("data", chunk => { raw += chunk; });
        response.on("end", () => {
          let data = {};
          try { data = raw ? JSON.parse(raw) : {}; } catch {}
          resolve({ status: response.statusCode || 502, data });
        });
      });
      request.on("timeout", () => request.destroy(Object.assign(new Error("Request timed out"), { code: "ETIMEDOUT" })));
      request.on("error", reject);
      request.end(payload);
    });

    const result = upstream.data || {};
    if (upstream.status < 200 || upstream.status >= 300) {
      const providerStatus = result && result.error && result.error.status
        ? String(result.error.status) : "";
      console.error("Gemini provider error:", upstream.status, providerStatus || "unknown");
      let message = "The free AI provider returned an error (HTTP " + upstream.status + ").";
      if (upstream.status === 400) {
        message = "The AI request was not accepted. Please try a shorter question or a supported image.";
      } else if (upstream.status === 401 || upstream.status === 403) {
        message = "Gemini API key was rejected or does not have access. Check GEMINI_API_KEY in Vercel Production.";
      } else if (upstream.status === 404) {
        message = "The configured Gemini model is unavailable. Check GEMINI_MODEL in Vercel.";
      } else if (upstream.status === 429) {
        message = "The free AI usage limit has been reached temporarily. Please wait and try again later.";
      } else if (upstream.status >= 500) {
        message = "The free AI service is temporarily unavailable. Please try again shortly.";
      }
      const providerMessage = result && result.error && typeof result.error.message === "string"
        ? result.error.message.slice(0, 500) : null;
      return send(res, 502, {
        error: message,
        providerStatus: upstream.status,
        providerCode: providerStatus || null,
        providerMessage
      });
    }

    const candidates = Array.isArray(result.candidates) ? result.candidates : [];
    const responseParts = candidates[0] && candidates[0].content && Array.isArray(candidates[0].content.parts)
      ? candidates[0].content.parts : [];
    const reply = responseParts.map(part => typeof part.text === "string" ? part.text : "").join("\n").trim();
    if (!reply) {
      return send(res, 502, { error: "The AI provider returned no text. Please rephrase your question and try again." });
    }
    return send(res, 200, { reply });
  } catch (error) {
    const errorName = error && typeof error.name === "string" ? error.name : "UnknownError";
    const causeCode = error && typeof error.code === "string" ? error.code : "";
    const diagnostic = causeCode || errorName;
    console.error("Gemini HTTPS request failed:", diagnostic);
    return send(res, 502, {
      error: "The server could not complete its connection to Google's AI service.",
      diagnostic
    });
  }
};
