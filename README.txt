JANSAATHI AI 2.0 — REAL AI STARTER

WHAT YOU GET
- Mobile-friendly chat interface.
- A Node.js backend that calls an OpenAI-compatible chat-completions API.
- A system prompt for Jansathi's purpose, language matching, practical steps, privacy and safety.
- The API key stays on the server, not in browser JavaScript.

IMPORTANT LIMITATION
This is a real-AI-ready application, but it will not answer with a real model until you add a valid API key and deploy/run the server. I cannot create an API key or activate a paid provider account for you. Provider usage may cost money; check its current pricing and free-tier terms before use. This starter has no live web search, official scheme database, voice feature, or verified citations yet.

RUN LOCALLY (computer)
1. Install Node.js 18 or newer.
2. Extract this ZIP.
3. In the project folder, run: npm start
4. Set environment variables before starting:
   AI_API_KEY = your provider API key
   AI_BASE_URL = https://api.openai.com/v1
   AI_MODEL = a model available to your account
5. Open http://localhost:3000

DEPLOY
Deploy this Node.js project to a hosting service that supports Node apps.
Set AI_API_KEY, AI_BASE_URL and AI_MODEL in the host's private Environment Variables / Secrets panel.
Start command: npm start
Do NOT put the key in index.html, GitHub source, screenshots, or messages.

COMPATIBILITY
The default uses an OpenAI-compatible /chat/completions endpoint. If using another provider, set AI_BASE_URL to that provider's compatible API base URL and AI_MODEL to a model supported by your account. Different providers may have different API formats; compatibility is not guaranteed.

PHONE-ONLY NOTE
You can download and inspect this project on Android, but deploying a backend and safely setting secret environment variables is easier with a hosting dashboard. You will need an account with the chosen AI provider and a hosting provider. Some services require billing verification.

NEXT FEATURES TO BUILD
1. Official-source search and citations.
2. Assam/India public-service knowledge base.
3. Assamese voice input/output.
4. Privacy controls and user feedback.
5. Thorough safety, security and factuality testing.
