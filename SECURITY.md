# KisanBandhu AI — Security baseline

This repository contains an initial security-hardening baseline. It is not a security certification or a substitute for an independent penetration test.

## Included controls
- Firestore is deny-by-default except for public read access to the visitor total and a UID-scoped private user-data namespace.
- Client-side writes to the public visitor counter are blocked. Move counter increments to a trusted backend using the Firebase Admin SDK or a Cloud Function, with abuse protection.
- Firebase Storage is deny-by-default until upload paths, ownership checks, file size limits and content-type validation are defined.
- Vercel response headers add MIME sniffing protection, clickjacking protection, a restrictive referrer policy, transport security and basic content restrictions.

## Important deployment notes
1. Review these rules against every Firestore/Storage collection and feature actually used by the app before deploying. The default-deny rules intentionally block unlisted data paths.
2. Deploy Firestore and Storage rules through a trusted Firebase CLI environment after testing in the Firebase Emulator Suite. These files do not become active merely because they are committed to GitHub or deployed to Vercel.
3. The existing browser visitor counter will no longer be able to increment its count once these Firestore rules are deployed. Replace it with a server-side counter before deployment if the counter must remain operational.
4. Do not put service-account keys, private API keys, signing keys, database passwords or production secrets in this public repository or browser code. Store server secrets in the hosting provider's secret manager.
5. Add per-user authorization and rate limiting to the AI Worker; CORS/origin checks alone are not authentication.
6. Add schema validation, request-size limits, abuse monitoring, backups and an incident-response process before collecting sensitive farmer data.
7. Test registration, verified login, password reset, chat, visitor count and Android flows after every security change.

## Data minimisation
Do not collect Aadhaar numbers, bank credentials, OTPs, precise location or other sensitive information unless a clearly justified feature requires it and appropriate safeguards and consent are in place.
