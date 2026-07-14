import { useEffect, useState } from "react";
import AnimatedCounter from "../components/AnimatedCounter";
import ParticleField from "../components/ParticleField";

export default function Results({ posts, predictedOrder, result, onContinue }) {
  const [revealed, setRevealed] = useState(0);
  const postMap = Object.fromEntries(posts.map((p) => [p.id, p]));
  const maxUpvotes = Math.max(...posts.map((p) => p.actualUpvotes));

  useEffect(() => {
    const timers = result.actualOrder.map((_, i) =>
      setTimeout(() => setRevealed((r) => Math.max(r, i + 1)), 500 + i * 550)
    );
    return () => timers.forEach(clearTimeout);
  }, [result.actualOrder]);

  return (
    <div className="screen results-screen">
      <ParticleField />
      <div className="results-header">
        <h2>The Reveal</h2>
        <p>Here's what the internet actually decided</p>
      </div>

      <div className="reveal-list">
        {result.actualOrder.map((id, actualIdx) => {
          const post = postMap[id];
          const predictedIdx = predictedOrder.indexOf(id);
          const isCorrectSpot = predictedIdx === actualIdx;
          const isShown = actualIdx < revealed;

          return (
            <div
              key={id}
              className={`reveal-card ${isShown ? "shown" : ""} ${isCorrectSpot ? "correct" : ""}`}
            >
              <div className="reveal-rank">#{actualIdx + 1}</div>
              <div className="reveal-body">
                <div className="reveal-title">{post.title}</div>
                <div className="reveal-bar-track">
                  <div
                    className="reveal-bar-fill"
                    style={{ width: isShown ? `${(post.actualUpvotes / maxUpvotes) * 100}%` : "0%" }}
                  />
                </div>
                <div className="reveal-meta">
                  <span className="reveal-upvotes">
                    {isShown ? <AnimatedCounter value={post.actualUpvotes} /> : "—"} upvotes
                  </span>
                  <span className={`reveal-tag ${isCorrectSpot ? "tag-correct" : "tag-miss"}`}>
                    {isShown && (isCorrectSpot ? "✓ You called it" : `You had #${predictedIdx + 1}`)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {revealed >= result.actualOrder.length && (
        <div className="score-reveal">
          <div className="score-ring">
            <div className="score-number">
              <AnimatedCounter value={result.score} />
            </div>
            <div className="score-max">/100</div>
          </div>
          <div className="score-label">{result.label}</div>
          {result.isPerfect && <div className="perfect-banner">🏆 PERFECT PREDICTION 🏆</div>}

          <button className="btn-primary btn-glow" onClick={onContinue}>
            See Leaderboard →
          </button>
        </div>
      )}
    </div>
  );
}
