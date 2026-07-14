import ParticleField from "../components/ParticleField";

export default function HowToPlay({ onBack, onStart }) {
  return (
    <div className="screen howto-screen">
      <ParticleField />
      <button className="btn-back" onClick={onBack}>← Back</button>

      <div className="howto-content">
        <h2>How to Play</h2>
        <p className="howto-intro">Four posts. One question: which one did the internet love most?</p>

        <div className="howto-steps">
          <div className="howto-step" style={{ animationDelay: "0s" }}>
            <div className="howto-icon">👀</div>
            <div>
              <h3>1. See today's posts</h3>
              <p>Four real post titles from the sub, upvote counts hidden.</p>
            </div>
          </div>
          <div className="howto-step" style={{ animationDelay: "0.1s" }}>
            <div className="howto-icon">🔀</div>
            <div>
              <h3>2. Rank them</h3>
              <p>Drag to order from most upvoted (top) to least (bottom). Trust your gut.</p>
            </div>
          </div>
          <div className="howto-step" style={{ animationDelay: "0.2s" }}>
            <div className="howto-icon">✨</div>
            <div>
              <h3>3. Watch the reveal</h3>
              <p>Real upvote counts animate in. See exactly how close your read was.</p>
            </div>
          </div>
          <div className="howto-step" style={{ animationDelay: "0.3s" }}>
            <div className="howto-icon">🔥</div>
            <div>
              <h3>4. Build your streak</h3>
              <p>Come back tomorrow for a new round. Streaks and perfect reads earn bonus points.</p>
            </div>
          </div>
        </div>

        <div className="howto-scoring">
          <h4>Scoring</h4>
          <ul>
            <li>Closer position = more points</li>
            <li>+10 bonus for correctly calling #1</li>
            <li>+5 bonus for correctly calling last place</li>
            <li>+20 bonus for a perfect, fully correct order</li>
          </ul>
        </div>

        <button className="btn-primary btn-glow" onClick={onStart}>
          ▶ Let's Play
        </button>
      </div>
    </div>
  );
}
