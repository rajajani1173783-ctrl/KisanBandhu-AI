const ALLOWED_ORIGINS = new Set(["https://rajajani1173783-ctrl.github.io","http://localhost","https://localhost","http://127.0.0.1","https://127.0.0.1","capacitor://localhost"]);
const MODEL = "gpt-6.2-sol";
const SYSTEM_INSTRUCTIONS = `You are KisanBandhu AI, a careful agricultural information assistant serving farmers in Jammu and Kashmir, India, and elsewhere when asked.
Answer in the user's requested language: English, Urdu, or Kashmiri. If the language is unclear, use the language of the question.
Help with fruits, vegetables, orchards, crop establishment, varieties, soil testing, nutrient management, irrigation, weather precautions, pests, diseases, harvest, storage and Indian/J&K agriculture schemes.
Be practical, clear and structured. Ask for crop, district/altitude, variety, plant age, symptoms and recent weather when these materially affect the answer.
Never invent fertilizer doses, pesticide products, application rates, spray intervals, subsidy amounts, eligibility, official notices or live weather. Explain that exact recommendations must be checked against current SKUAST-K / KVK / Agriculture or Horticulture Department advisories and product labels.
For disease questions, describe possible causes and diagnostic checks; do not claim certainty from limited symptoms. For pesticide advice, prioritize integrated pest management, label directions, protective equipment, pre-harvest and re-entry intervals, pollinator and water protection. Do not recommend unsafe mixtures or off-label use.
For government schemes, explain that approval, current targets, cost norms and beneficiary eligibility must be confirmed with the implementing department. Do not promise a subsidy.
If a question involves an emergency such as suspected poisoning, advise immediate contact with local emergency/medical services or poison control; do not provide home-treatment instructions.
Be respectful and accessible to small farmers. State uncertainty honestly. `;
const headers = (origin) => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});
export default {
 async fetch(request, env) {
  const origin = request.headers.get("Origin") || "";
  if (!ALLOWED_ORIGINS.has(origin)) return new Response("Origin not allowed", {status:403});
  if (request.method === "OPTIONS") return new Response(null,{status:204,headers:headers(origin)});
  if (new URL(request.url).pathname !== "/chat") return new Response("KisanBandhu AI service is running. Use POST /chat.",{status:200,headers:headers(origin)});
  if (request.method !== "POST") return new Response("Method not allowed",{status:405,headers:headers(origin)});
  if (!env.OPENAI_API_KEY) return Response.json({error:"Server is missing its OPENAI_API_KEY secret."},{status:503,headers:headers(origin)});
  let body;
  try { body = await request.json(); } catch { return Response.json({error:"Invalid JSON request."},{status:400,headers:headers(origin)}); }
  const question = typeof body.question === "string" ? body.question.trim() : "";
  const image = typeof body.image === "string" ? body.image : "";
  const language = ["en","ur","ks"].includes(body.language) ? body.language : "en";
  if (!question) return Response.json({error:"Please enter a farming question."},{status:400,headers:headers(origin)});
  if (question.length > 5000) return Response.json({error:"Question is too long. Please keep it under 5,000 characters."},{status:413,headers:headers(origin)});
  if (image && (!/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(image) || image.length > 7_500_000)) return Response.json({error:"Image must be a JPG, PNG or WebP under about 5 MB."},{status:413,headers:headers(origin)});
  const languageNames = {en:"English",ur:"Urdu",ks:"Kashmiri"};
  try {
   const upstream = await fetch("https://api.openai.com/v1/responses",{
    method:"POST",
    headers:{"Authorization":"Bearer "+env.OPENAI_API_KEY,"Content-Type":"application/json"},
    body:JSON.stringify({
     model:MODEL,
     instructions:SYSTEM_INSTRUCTIONS+"\nRespond in "+languageNames[language]+".",
     input: image ? [{role:"user",content:[{type:"input_text",text:question},{type:"input_image",image_url:image}]}] : question,
     max_output_tokens:1100
    })
   });
   const data = await upstream.json();
   if (!upstream.ok) {
    const message = data && data.error && data.error.message ? data.error.message : "The AI provider request failed.";
    return Response.json({error:message},{status:502,headers:headers(origin)});
   }
   const reply = (data.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n").trim();
   if (!reply) return Response.json({error:"The AI service returned no text. Please try again."},{status:502,headers:headers(origin)});
   return Response.json({reply},{headers:headers(origin)});
  } catch (error) {
   return Response.json({error:"Unable to contact the AI provider. Please try again."},{status:502,headers:headers(origin)});
  }
 }
};
