# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a one-page English portfolio on Vercel.

**Architecture:** Next.js App Router, static export (`output: "export"`). One typed data file feeds section components. No backend.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, Vitest (data tests).

**Spec:** `docs/superpowers/specs/2026-12-07-portfolio-design.md`

## Global Constraints
- All copy in English. No Roblox, Blender, or ACC Track content.
- Contact: GitHub `monmon1123`, email `samawit07@gmail.com`. No phone or home address.
- External links only: `https://thaiwordle.xyz`, `https://github.com/monmon1123/ai-anime-discord-bot`, `https://github.com/monmon1123`.

## Review Focus
1. Narrow mobile (360px): cards stack, no horizontal scroll → checked by screenshot in Task 3.
2. Project with no links: card renders no empty link buttons → data test in Task 1 + render check.
3. External links open in a new tab with `rel="noopener noreferrer"` → test in Task 2.
4. `npm run build` static export succeeds (Vercel uses the same command) → Task 3.
5. Excluded content never appears → data test in Task 1.

---

### Task 1: Scaffold + data
**Files:** create the Next.js app; `data/portfolio.ts`; `tests/data.test.ts`
**Produces:** `export type Project = { title: string; tagline: string; description: string; stack: string[]; links?: { label: string; href: string }[]; featured: boolean }`; `export const profile`, `projects: Project[]`, `skills: { group: string; items: string[] }[]`, `experience`.
- [ ] Test: exactly 6 featured projects; first featured is "Thai Wordle"; no title/description matches /roblox|blender|acc track/i; every link href starts with `https://`.
- [ ] Run `npx vitest run` → FAIL, then fill data → PASS. Commit.

### Task 2: Sections
**Files:** `components/{Hero,Projects,Skills,Experience,Contact,ExternalLink}.tsx`, `app/page.tsx`, `app/layout.tsx` (metadata title "Samawit Theerakunchaikit — Portfolio").
- [ ] Test: `ExternalLink` renders `target="_blank"` and `rel="noopener noreferrer"`. FAIL → implement → PASS. Commit.

### Task 3: Verify + deploy
- [ ] `npm run build` → exit 0, `out/index.html` exists.
- [ ] Screenshot at 1280px and 360px; no horizontal overflow.
- [ ] Push to `monmon1123/portfolio`; import in Vercel (framework preset Next.js); confirm live URL loads.
