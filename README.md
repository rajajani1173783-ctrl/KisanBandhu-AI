# KisanBandhu AI

KisanBandhu AI is a mobile-friendly farming information website for farmers, with a focus on Jammu & Kashmir.

**Live website:** https://kisanbandhuai-nine.vercel.app/

## Current features

- Email registration, verification, login and password reset through Firebase Authentication.
- Kashmir-focused crop library and orchard learning material.
- Apple orchard, crop-health, irrigation and soil/nutrition guidance.
- Weather conditions and a seven-day forecast through Open-Meteo.
- Farmer profile and locally saved farm reminders.
- Fertilizer and irrigation calculation tools.
- Installable web-app support using a web manifest and service worker.
- Android wrapper configuration through Capacitor.

## Run locally

This repository is currently a static web application. Open `index.html` in a local static web server; do not open it as a `file://` URL because service workers, Firebase authentication and some browser APIs require an HTTP(S) origin.

For example, with Node.js installed:

```bash
npx serve .
```

Then open the local URL printed by the server.

## Deployment

The production website is deployed on Vercel from the `main` branch. The project has no frontend compilation step at present; the root `index.html` and its static assets are served directly.

After pushing a commit to `main`, check the Vercel deployment and open the production URL in a private/incognito browser window to avoid stale browser or service-worker caches.

## Android wrapper

The Capacitor configuration points the Android wrapper at the production Vercel website. If the production domain changes, update `server.url` in `capacitor.config.json`.

The repository's current package scripts include `build:android` for Capacitor sync. A complete native Android release still requires the Android project, Android SDK/Gradle build, signing configuration and device testing.

## Configuration and service dependencies

- Firebase Authentication must have Email/Password sign-in enabled, the production domain authorized, and verification/reset email templates configured.
- The AI assistant requires a separately deployed HTTPS backend endpoint. Configure that endpoint in the app settings; never put a private AI-provider API key in browser JavaScript or commit it to this repository.
- Weather information is supplied by Open-Meteo and requires an internet connection for live updates.
- Farmer profile and reminder data currently use browser/device storage. They are not a cloud-synchronised farmer database and may not automatically transfer to another phone. Use the app's backup/export feature before clearing browser data or changing devices.

## Important limitations to resolve before public launch

1. Connect and test a production AI backend; confirm rate limits, authentication, abuse protection and safe handling of uploaded images/documents.
2. Decide whether farmer profiles and reminders should sync across devices, then implement and test a secure database with access rules.
3. Test email verification, login, password reset and authorised domains on the production Firebase project.
4. Test PWA installation and offline behaviour on current Android Chrome and iOS Safari.
5. Complete a native Android build, signing and release test if publishing an APK or Play Store app.
6. Review all agricultural advice against current SKUAST-K / Department advisories and product labels before treating it as a spray or fertilizer recommendation.

## Project status

The web app is under active development. A feature appearing in the interface does not by itself mean that its external service, cloud storage or native Android implementation is fully configured.

## Secure AI backend

A Cloudflare Worker compatible with the app's existing `/chat` endpoint is included in `worker/`. It supports text questions and crop-photo requests, keeps the AI provider key in a server-side secret, validates request sizes, and restricts browser origins. See [worker/README.md](worker/README.md) for deployment steps.

The backend is not live until you deploy it in your Cloudflare account, add your own AI provider API key as the `AI_API_KEY` Worker secret, configure `ALLOWED_ORIGINS`, and save the deployed Worker URL in the app. Never commit API keys to GitHub. Configure rate limiting and provider spending limits before making the endpoint public; CORS is not authentication.
