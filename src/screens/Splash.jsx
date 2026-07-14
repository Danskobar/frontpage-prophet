import ParticleField from "../components/ParticleField";

export default function Splash({ onStart, onHowToPlay, playerState }) {
  return (
    <div className="screen splash-screen">
      <ParticleField />
      <div className="splash-content">
        <div className="splash-badge">r/ Daily Game</div>
        <div className="splash-logo">🔮</div>
        <h1 className="splash-title">Frontpage Prophet</h1>
        <p className="splash-tagline">
          Rank today's posts by upvotes.<br />Prove you know what the internet wants.
        </p>

        {playerState.streak > 0 && (
          <div className="streak-pill">
            🔥 {playerState.streak} day streak
          </div>
        )}

        <div className="splash-actions">
          <button className="btn-primary btn-glow" onClick={onStart}>
            ▶ Play Today's Round
          </button>
          <button className="btn-ghost" onClick={onHowToPlay}>
            How to Play
          </button>
        </div>

        <div className="splash-stats-row">
          <div className="splash-stat">
            <span>{playerState.totalPoints.toLocaleString()}</span>
            <label>Total Points</label>
          </div>
          <div className="splash-stat">
            <span>{playerState.gamesPlayed}</span>
            <label>Rounds Played</label>
          </div>
          <div className="splash-stat">
            <span>{playerState.perfectGames}</span>
            <label>Perfect Reads</label>
          </div>
        </div>
      </div>
    </div>
  );
}
