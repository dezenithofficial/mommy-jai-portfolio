# TikTok sandbox preparation

Independent sandbox Worker (no D1 binding, no production metrics mutation). Owner key gates authorization start; signed expiring secure state cookie validates callback. Required scopes only. Token exchange and read-only follower retrieval happen server-side; test credentials and counts are not persisted. No production sync or app review submission. Register exact redirect URI https://mommy-jai-tiktok-sandbox.mommyjaiferrer.workers.dev/callback in sandbox Login Kit; configure target account and sandbox key/secret via local setup. The terms page is a draft for owner approval, and production website/privacy/terms remain unchanged. Review eligibility for owner-only integration is uncertain. Do not use sandbox in production. No demo video claimed.

## Browser compatibility correction
Reproduced HTTP 403 on real Chromium form submission: Referrer-Policy no-referrer produced Origin: null. The POST now validates a signed, expiring form nonce bound to a Secure HttpOnly SameSite=Strict cookie and matching hidden form field. Explicit foreign origins/cross-site fetches remain rejected; owner key and signed OAuth callback state still required. No credentials changed.


## Token response diagnostics
Consent reached and callback state accepted in owner test; original error combined missing credentials and missing scopes. Now distinguishes provider exchange error, incomplete token response, and missing scope; compares documented callback scopes with token scopes, never prints credentials, authorization codes or raw provider response. Both token scopes and successful matching User Info response remain mandatory.
