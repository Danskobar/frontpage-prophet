import { useState } from "react";
import ParticleField from "../components/ParticleField";

export default function Game({ posts, onSubmit }) {
  const [order, setOrder] = useState(posts.map((p) => p.id));
  const postMap = Object.fromEntries(posts.map((p) => [p.id, p]));

  function move(index, direction) {
    const newOrder = [...order];
    const target = index + direction;
    if (target < 0 || target >= newOrder.length) return;
    [newOrder[index], newOrder[target]] = [newOrder[target], newOrder[index]];
    setOrder(newOrder);
  }

  return (
    <div className="screen game-screen">
      <ParticleField />
      <div className="game-header">
        <h2>Rank Today's Posts</h2>
        <p>Most upvotes on top, least on bottom</p>
      </div>

      <div className="rank-list">
        {order.map((id, index) => {
          const post = postMap[id];
          return (
            <div key={id} className="rank-card" style={{ animationDelay: `${index * 0.06}s` }}>
              <div className="rank-position">#{index + 1}</div>
              <div className="rank-title">{post.title}</div>
              <div className="rank-controls">
                <button
                  className="rank-btn"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label="Move up"
                >
                  ▲
                </button>
                <button
                  className="rank-btn"
                  onClick={() => move(index, 1)}
                  disabled={index === order.length - 1}
                  aria-label="Move down"
                >
                  ▼
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rank-labels">
        <span>🔥 Most upvoted</span>
        <span>💤 Least upvoted</span>
      </div>

      <button className="btn-primary btn-glow btn-submit" onClick={() => onSubmit(order)}>
        Lock In My Prediction
      </button>
    </div>
  );
}
