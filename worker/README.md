# KisanBandhu AI backend

This Cloudflare Worker implements the app-compatible `POST /chat` endpoint for text questions and crop photos.

## Deploy

1. Create a Cloudflare account and install Node.js.
2. From this folder, install Wrangler and sign in:

```bash
npm install -g wrangler
wrangler login
wrangler deploy
```

3. Add your AI provider key as a Worker secret:

```bash
wrangler secret put AI_API_KEY
```

Paste the key only into the secure prompt. Never put it in browser JavaScript or GitHub.
4. In Worker settings, keep `AI_MODEL` set to a model enabled for your API account. The default is `gpt-4o-mini`.
5. Set `ALLOWED_ORIGINS` to the exact site origin:

```
https://kisanbandhuai-nine.vercel.app
```

For local testing, add your exact local origin separated by a comma.
6. In KisanBandhu AI, save the Worker URL ending in `/chat` in the AI connection field.

## API

Text request:

```json
{ "question": "How should I care for my apple orchard?", "language": "en" }
```

Photo requests add an `image` field containing a PNG, JPEG or WebP data URL. Images are limited to 8 MB.

Success response:

```json
{ "reply": "..." }
```

## Security

- Provider credentials stay in the Worker secret `AI_API_KEY`.
- CORS permits only configured browser origins. CORS is not authentication and does not stop direct scripted requests.
- Before public launch, configure Cloudflare rate limiting/WAF rules for `/chat`, set provider spending limits and monitor usage.
- Avoid sending unnecessary personal information or precise farm locations.
- AI output can be wrong. Confirm diagnosis and all chemical recommendations with current SKUAST-K/district guidance and product labels.

This backend does not provide cloud farmer accounts, marketplace, payment processing or human agronomist support.
