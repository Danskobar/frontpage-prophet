# 🔮 Frontpage Prophet

> Rank today's posts by upvotes. Prove you know what the internet wants.

**Built for: Reddit's Games with a Hook Hackathon 2026**

---

## The Hook

Every day, four real post titles from the subreddit appear — upvote counts hidden.
Rank them from most to least upvoted. Then watch the reveal: bars animate up to
the real numbers, one post at a time, showing exactly how sharp (or off) your read
was. Streaks, a leaderboard, and a fresh set of posts tomorrow keep people coming
back daily — the exact "reason to return" Reddit's brief asks for.

## The 5 Screens

1. **Splash** — animated glow, your streak, quick stats
2. **How to Play** — the 4-step loop explained
3. **Game** — rank today's 4 posts (reliable up/down controls — works great on
   both desktop and Reddit's mobile app, unlike fragile drag-and-drop)
4. **Results Reveal** — staggered animated bar reveal, real upvote counts, score
5. **Leaderboard** — daily rankings + your personal stats and history

## Scoring

- Base score from how close your ranking matches the real order
- +10 bonus for correctly calling the #1 post
- +5 bonus for correctly calling last place
- +20 bonus for a fully perfect order
- Weighted so a true perfect round is always distinguishable from a near-miss —
  verified with test cases (a partial match with only 1st/last correct scores
  ~69, never accidentally caps at 100 like a truly perfect round does)

## Quick Start (local dev)

```bash
npm install
npm run dev
```

Open **http://localhost:5173** — the full 5-screen loop works standalone with
seeded demo post pools, no Reddit connection needed for local development.

## Wiring Up Real Reddit Data (for actual Devvit deployment)

This app is built as a standard React app so it's easy to develop and test
locally. To ship it as a live Devvit Web app on Reddit:

1. **Install the Devvit CLI** (requires Reddit account + CLI login, done on
   your machine): `npm install -g devvit`
2. **Create/wrap as a Devvit app**: `devvit new frontpage-prophet` (or convert
   this existing app using Devvit's Web app scaffolding)
3. **Replace the seeded data** in `src/gameLogic.js` — swap `getTodaysPosts()`
   to call Reddit's API via Devvit's `context.reddit.getTopPosts()` (or
   similar) to pull 4 real posts from the last 24 hours in the installed
   subreddit
4. **Replace localStorage persistence** in `gameLogic.js` (`loadPlayerState`,
   `savePlayerState`) with Devvit's Redis-backed key-value store
   (`context.redis`) for real cross-session, cross-user persistence
5. **Replace the mock leaderboard** (`getMockLeaderboard`) with a real
   Redis-backed sorted set tracking all players in the subreddit
6. **Test locally**: `devvit playtest <your-subreddit>`
7. **Publish**: `devvit publish`

The game logic, scoring, and all 5 screens are already fully built and tested —
the remaining work is purely swapping the 3 data functions above for their
Devvit-native equivalents.

## Tech Stack

- React + Vite
- Canvas-based particle background (no external animation library needed)
- Pure CSS animations (staggered reveals, glow effects, count-up numbers)
- localStorage for local dev persistence (swap for Devvit Redis in production)

## Design Philosophy

Every screen was built to feel alive, not static — glowing buttons, staggered
card entrances, animated counting numbers, and a reveal sequence paced for
suspense. The scoring system was explicitly tested to avoid a common bug where
bonus points let a near-miss score identically to a true perfect round.

## Author

**Yakubu David** (DanskoBuild) — Computer Engineering student, Nigeria
GitHub: [github.com/Danskobar](https://github.com/Danskobar)
X: [@maxdeg0](https://x.com/maxdeg0)
