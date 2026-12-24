# Smart Tax AI (OpenAI integration)
 
The public site has a free website-help mode and an optional generative AI mode. The generative mode is deliberately disabled until an owner sets a dedicated OpenAI API key and explicit usage limits in the Supabase Edge Function secret settings.

**Never put secrets in GitHub, public HTML or chat.** Create a dedicated OpenAI API project and configure billing/usage controls. Review current model prices and choose a suitable approved spend limit. The gateway uses GPT-6 Luna with 850 output tokens per call and a bounded request payload; no paid web search tools are enabled. A global, atomic monthly/daily request count is enforced before every model call, independent of CORS. Request caps limit calls, not exact currency amounts; provider charges, taxes and FX can vary. Do not enable until the owner approves both billing and request caps.

In the existing project's Supabase dashboard Edge Function Secrets, set:
- OPENAI_API_KEY: project-specific OpenAI API key (secret).
- STS_AI_MONTHLY_REQUESTS: approved integer 1–5000.
- STS_AI_DAILY_REQUESTS: approved integer 1–200.
- STS_AI_ENABLED: true only when the key, billing and limits are ready.

Set STS_AI_ENABLED=false to stop new AI calls. Do not remove website-help fallback. The AI endpoint accepts website-origin requests with the existing public project key; neither is a secret authentication factor. It uses an atomic global quota as the hard request ceiling. For higher traffic, add a dedicated anti-bot protection mechanism and monitor traffic. Quota counters are aggregate only and protected by RLS/service-only grants. No chat transcripts are stored by this gateway; the provider has its own data policies. Supabase runtime secret values are never committed.

Source: OpenAI Responses API and model documentation, and Supabase Edge Function secret documentation.
