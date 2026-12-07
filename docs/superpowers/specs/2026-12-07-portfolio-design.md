# Portfolio — Samawit (Mon) Theerakunchaikit — Design (short)

**Intent:** An English portfolio site for companies and reviewers (co-op / jobs), focused on code and data work.

**Non-goals:** Roblox, Blender/3D, and ACC Track are excluded.

**Approaches**
- A (picked): Next.js (App Router) + TypeScript + Tailwind, static export, repo `monmon1123/portfolio`, imported into Vercel. Easy edits; the repo doubles as a code sample.
- B (rejected): a single HTML/CSS/JS file. Lightest, but harder to edit and a weaker code sample.

**Page sections:** Hero (name, CS student – CSI track, Web · Database · AI/Data) → Featured Projects (6) → Other Projects (small cards) → Skills (by stack) → Experience (co-op at Comets Intertrade) → Contact (GitHub monmon1123, samawit07@gmail.com).

**Featured:** Thai Wordle (thaiwordle.xyz), Solar Q&A RAG Chatbot, Used-Car Price AI, Blockchain Accounting Evidence, Anime Discord Bot (github.com/monmon1123/ai-anime-discord-bot), Forex/Gold Trading Bot.
**Other:** Car damage detection, LINE meeting-summary bot, BetterDiscord Thai↔English translator, e-commerce backend.

**Content:** all data in `data/portfolio.ts`. Links only where known (Thai Wordle, anime bot repo).

**Look:** dark, minimal, one accent color, responsive. (Claude's call)

**Deploy:** build verified here; pushed to GitHub through the user's PC or GitHub web; Vercel import through the user's Chrome. The user approves the Vercel↔GitHub authorization themselves.
