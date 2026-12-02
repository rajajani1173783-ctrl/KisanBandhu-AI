# Connect the KisanBandhu AI engine

The website is hosted on GitHub Pages, which is static hosting. The OpenAI API key must stay on a secure server and must never be pasted into `index.html`, GitHub source files, or the browser.

## 1. Create your OpenAI API key
1. Open https://platform.openai.com/api-keys and sign in.
2. Create a new project API key.
3. Keep it private. Do not send it in WhatsApp, chat, screenshots, or GitHub.
4. API usage is billed separately from a ChatGPT subscription. Check billing and usage limits in the OpenAI platform.

## 2. Deploy the secure backend on Cloudflare Workers
1. Sign in at https://dash.cloudflare.com/ and open **Workers & Pages**.
2. Create a Worker and choose **Deploy** / **Edit code**.
3. Open this repository's `worker.js`, copy its complete contents, and replace the starter Worker code in the Cloudflare editor.
4. Save and deploy. The Worker URL will look like `https://your-worker-name.your-account.workers.dev`.

## 3. Add the API key as a Worker secret
1. In the Worker dashboard, open **Settings → Variables and Secrets**.
2. Add a secret named exactly `OPENAI_API_KEY`.
3. Paste your API key into the secret value field and save. Never add it as a plain-text variable or to GitHub.
4. Redeploy if Cloudflare asks you to.

## 4. Connect the website
1. Open https://rajajani1173783-ctrl.github.io/KisanBandhu-AI/
2. Scroll to **Ask KisanBandhu**.
3. In **AI engine connection URL**, enter your Worker URL followed by `/chat`, for example `https://your-worker-name.your-account.workers.dev/chat`.
4. Tap **Save AI connection**.
5. Ask: `How can I manage apple scab in Kashmir?`

## Troubleshooting
- **Origin not allowed:** the Worker currently accepts requests only from `https://rajajani1173783-ctrl.github.io`. If you use a different domain, update `ALLOWED_ORIGIN` in `worker.js`.
- **Missing OPENAI_API_KEY:** add the key under Worker Secrets using the exact name above.
- **401 / 429 / quota errors:** check that the API key is valid and the API project has billing/available quota.
- **Network error:** verify the Worker URL ends in `/chat`, is deployed, and starts with `https://`.

## Security and limits
- Never commit an API key to this public repository.
- The Worker accepts text questions only in this initial version. Image upload / vision analysis is not connected yet.
- The assistant gives general agricultural information, not a confirmed diagnosis or official subsidy decision. Confirm exact fertilizer and pesticide recommendations with current SKUAST-K / KVK / department guidance and product labels.
