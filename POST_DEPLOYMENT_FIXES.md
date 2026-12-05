# Medizen AI — Post-Deployment Backend Fixes

This document outlines the root causes of the backend integration failures encountered after the initial deployment, and the permanent fixes applied to resolve them.

---

### 1. The Security Blocker (Helmet v8)
**The Problem:** The backend uses a security package called `helmet`. In its newest version, its default settings enforce a strict `Cross-Origin-Resource-Policy: same-origin`. This meant that even though the backend was running perfectly, it was actively blocking the frontend (`samaramai.web.app`) from reading any API responses because they were on different domains. 
**The Fix:** Reconfigured Helmet in `server/src/index.js` to explicitly allow cross-origin API fetches (`cross-origin` policy) and disabled the strict Content Security Policy since the backend just serves API JSON, not HTML.

### 2. Missing CORS Headers
**The Problem:** The frontend sends custom headers like `Authorization` and `x-target-language-name`. Browsers do a "preflight" (OPTIONS) check before allowing these custom headers. The CORS configuration wasn't explicitly allowing these specific headers, causing the browser to reject the requests before they even hit the server logic.
**The Fix:** Explicitly added `['Content-Type', 'Authorization', 'x-target-language-name']` and the `OPTIONS` method to the backend's allowed CORS config in `server/src/index.js`.

### 3. Direct AI Image Scanning
**The Problem:** Prescription and medicine scans depended on Google Cloud Vision OCR before sending extracted text to the AI model.
**The Fix:** The backend now sends validated prescription and medicine images directly to the configured Groq vision model. `GROQ_VISION_MODEL` defaults to `qwen/qwen3.8-27b`; the API key remains server-side in `GROQ_API_KEY`.

### 4. Backend Environment Variables
Set `GROQ_API_KEY` as a secret in the deployment environment. Set `GROQ_VISION_MODEL` to a supported vision model when overriding its default. Cloudinary and other backend services continue to use their existing environment variables.

---

### Summary of Deployment Checks for Future
If you ever deploy a new backend environment, ensure that:
1. CORS and Helmet are correctly allowing the frontend origin.
2. `GROQ_API_KEY` is configured as a backend secret and the vision model is supported.
3. Cloudinary and other required backend secrets are set in the Render Dashboard (`.env` is ignored by git).
