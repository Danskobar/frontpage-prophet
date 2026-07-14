import AnimatedCounter from "../components/AnimatedCounter";
import ParticleField from "../components/ParticleField";

export default function Leaderboard({ leaderboard, playerState, onPlayAgain, onHome }) {
  return (
    <div className="screen leaderboard-screen">
      <ParticleField />
      <div className="lb-header">
        <h2>🏆 Today's Leaderboard</h2>
      </div>

      <div className="lb-list">
        {leaderboard.map((entry, i) => (
          <div
            key={entry.name}
            className={`lb-row ${entry.isPlayer ? "lb-row-player" : ""}`}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div className="lb-rank">
              {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
            </div>
            <div className="lb-name">{entry.name}</div>
            <div className="lb-points">
              <AnimatedCounter value={entry.points} />
            </div>
          </div>
        ))}
      </div>

      <div className="lb-profile">
        <h3>Your Stats</h3>
        <div className="lb-stats-grid">
          <div className="lb-stat-card">
            <span className="lb-stat-value">🔥 {playerState.streak}</span>
            <span className="lb-stat-label">Current Streak</span>
          </div>
          <div className="lb-stat-card">
            <span className="lb-stat-value">⭐ {playerState.bestStreak}</span>
            <span className="lb-stat-label">Best Streak</span>
          </div>
          <div className="lb-stat-card">
            <span className="lb-stat-value">🎯 {playerState.perfectGames}</span>
            <span className="lb-stat-label">Perfect Reads</span>
          </div>
        </div>

        {playerState.history.length > 0 && (
          <div className="lb-history">
            <h4>Recent Rounds</h4>
            {playerState.history.slice(0, 5).map((h, i) => (
              <div key={i} className="lb-history-row">
                <span>{h.label}</span>
                <span className="lb-history-score">{h.score} pts</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="lb-actions">
        <button className="btn-primary btn-glow" onClick={onPlayAgain}>
          🎮 Play Another Round (Demo)
        </button>
        <button className="btn-ghost" onClick={onHome}>
          ← Home
        </button>
      </div>

      <p className="lb-note">
        Come back tomorrow for a fresh set of posts — streaks reset if you miss a day!
      </p>
    </div>
  );
}
