/**
 * Frontpage Prophet — Game Logic
 *
 * Daily prediction game: rank 4 post titles by how many upvotes they'll get.
 * In production (real Devvit deployment), postPool comes from the live
 * subreddit via Reddit's API (context.reddit.getTopPosts, etc.) For local
 * dev/demo, we use a realistic seeded pool so the full loop is playable
 * without a live Reddit connection.
 */

// Seeded demo pool — swap for real subreddit posts via Devvit's reddit API
// in production (see README "Wiring Up Real Reddit Data").
const DEMO_POST_POOLS = [
  [
    { id: "p1", title: "My cat learned to open doors and now nothing is safe", upvotes: 4823 },
    { id: "p2", title: "Finally finished my 3-year woodworking project", upvotes: 1204 },
    { id: "p3", title: "Scientists discover new deep-sea creature that looks like spaghetti", upvotes: 8931 },
    { id: "p4", title: "What's a skill that took you years to master?", upvotes: 2156 },
  ],
  [
    { id: "p5", title: "This bridge design has survived 3 earthquakes", upvotes: 3402 },
    { id: "p6", title: "My grandma's secret recipe finally revealed", upvotes: 6714 },
    { id: "p7", title: "AITA for not attending my sister's 5th wedding", upvotes: 9987 },
    { id: "p8", title: "Made a tiny house out of recycled materials", upvotes: 2890 },
  ],
  [
    { id: "p9", title: "Local team wins championship after 40 years", upvotes: 5521 },
    { id: "p10", title: "This optical illusion broke my brain", upvotes: 7234 },
    { id: "p11", title: "Started a garden during lockdown, 4 years later", upvotes: 1876 },
    { id: "p12", title: "Why does this keep happening to me at work", upvotes: 3105 },
  ],
];

let dayIndex = 0;

export function getTodaysPosts() {
  // Rotate through demo pools; in production this maps to actual calendar day
  const pool = DEMO_POST_POOLS[dayIndex % DEMO_POST_POOLS.length];
  // Shuffle the display order so upvote count isn't visible/orderable pre-guess
  return [...pool].sort(() => Math.random() - 0.5).map((p) => ({ ...p, upvotes: undefined, actualUpvotes: p.upvotes }));
}

export function advanceDay() {
  dayIndex += 1;
}

/**
 * Scoring: compare predicted rank order (best to worst) against actual order.
 * Perfect rank = 100 points. Each position off reduces score.
 * Bonus for correctly picking #1.
 */
export function scoreGuess(predictedOrder, posts) {
  const actualOrder = [...posts].sort((a, b) => b.actualUpvotes - a.actualUpvotes).map((p) => p.id);

  let positionScore = 0;
  const maxDistance = actualOrder.length - 1;
  predictedOrder.forEach((id, predictedIdx) => {
    const actualIdx = actualOrder.indexOf(id);
    const distance = Math.abs(predictedIdx - actualIdx);
    positionScore += (maxDistance - distance) / maxDistance;
  });
  const positionPct = (positionScore / predictedOrder.length) * 100;

  const perfectFirst = predictedOrder[0] === actualOrder[0];
  const perfectLast = predictedOrder[predictedOrder.length - 1] === actualOrder[actualOrder.length - 1];
  const isPerfect = predictedOrder.every((id, i) => id === actualOrder[i]);

  // Weighted so a true perfect order (100) is always distinguishable from a
  // near-miss that merely nails the top/bottom spot — base position accuracy
  // is scaled down, leaving headroom for bonuses only a full match can reach.
  const basePoints = positionPct * 0.65;
  const topBonus = perfectFirst ? 10 : 0;
  const bottomBonus = perfectLast ? 5 : 0;
  const perfectBonus = isPerfect ? 20 : 0;

  const finalScore = Math.min(100, Math.round(basePoints + topBonus + bottomBonus + perfectBonus));

  return {
    score: finalScore,
    actualOrder,
    perfectFirst,
    isPerfect,
    label: getScoreLabel(finalScore),
  };
}

function getScoreLabel(score) {
  if (score >= 95) return "Prophet-tier 🔮";
  if (score >= 80) return "Sharp read 🎯";
  if (score >= 60) return "Solid instincts 👍";
  if (score >= 40) return "Coin flip 🪙";
  return "Back to the drawing board 📉";
}

// ─── Local persistence (streaks, points, history) ────────────────────────────
// Swap for Devvit's redis-backed key-value store in production (see README).

const STORAGE_KEY = "frontpage_prophet_state";

export function loadPlayerState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    totalPoints: 0,
    streak: 0,
    bestStreak: 0,
    gamesPlayed: 0,
    perfectGames: 0,
    lastPlayedDay: null,
    history: [],
  };
}

export function savePlayerState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function recordResult(result) {
  const state = loadPlayerState();
  state.totalPoints += result.score;
  state.gamesPlayed += 1;
  if (result.isPerfect) state.perfectGames += 1;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.history.unshift({ score: result.score, label: result.label, date: new Date().toISOString() });
  state.history = state.history.slice(0, 20);
  savePlayerState(state);
  return state;
}

// ─── Mock leaderboard (production: Devvit redis global leaderboard) ──────────

export function getMockLeaderboard(playerScore) {
  const board = [
    { name: "u/karma_wizard", points: 4820 },
    { name: "u/upvote_oracle", points: 4102 },
    { name: "u/frontpage_seer", points: 3654 },
    { name: "u/lurker_supreme", points: 2981 },
    { name: "u/mod_of_none", points: 2340 },
  ];
  board.push({ name: "you", points: playerScore, isPlayer: true });
  return board.sort((a, b) => b.points - a.points);
}
