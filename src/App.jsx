import { useState, useEffect } from "react";
import Splash from "./screens/Splash";
import HowToPlay from "./screens/HowToPlay";
import Game from "./screens/Game";
import Results from "./screens/Results";
import Leaderboard from "./screens/Leaderboard";
import {
  getTodaysPosts,
  advanceDay,
  scoreGuess,
  loadPlayerState,
  recordResult,
  getMockLeaderboard,
} from "./gameLogic";

const SCREENS = {
  SPLASH: "splash",
  HOW_TO_PLAY: "how_to_play",
  GAME: "game",
  RESULTS: "results",
  LEADERBOARD: "leaderboard",
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.SPLASH);
  const [playerState, setPlayerState] = useState(loadPlayerState());
  const [posts, setPosts] = useState(() => getTodaysPosts());
  const [predictedOrder, setPredictedOrder] = useState(null);
  const [result, setResult] = useState(null);

  function handleSubmitPrediction(order) {
    const scored = scoreGuess(order, posts);
    setPredictedOrder(order);
    setResult(scored);
    const updatedState = recordResult(scored);
    setPlayerState(updatedState);
    setScreen(SCREENS.RESULTS);
  }

  function handlePlayAgain() {
    advanceDay();
    setPosts(getTodaysPosts());
    setPredictedOrder(null);
    setResult(null);
    setScreen(SCREENS.GAME);
  }

  return (
    <div className="app">
      {screen === SCREENS.SPLASH && (
        <Splash
          playerState={playerState}
          onStart={() => setScreen(SCREENS.GAME)}
          onHowToPlay={() => setScreen(SCREENS.HOW_TO_PLAY)}
        />
      )}

      {screen === SCREENS.HOW_TO_PLAY && (
        <HowToPlay onBack={() => setScreen(SCREENS.SPLASH)} onStart={() => setScreen(SCREENS.GAME)} />
      )}

      {screen === SCREENS.GAME && <Game posts={posts} onSubmit={handleSubmitPrediction} />}

      {screen === SCREENS.RESULTS && result && (
        <Results
          posts={posts}
          predictedOrder={predictedOrder}
          result={result}
          onContinue={() => setScreen(SCREENS.LEADERBOARD)}
        />
      )}

      {screen === SCREENS.LEADERBOARD && (
        <Leaderboard
          leaderboard={getMockLeaderboard(playerState.totalPoints)}
          playerState={playerState}
          onPlayAgain={handlePlayAgain}
          onHome={() => setScreen(SCREENS.SPLASH)}
        />
      )}
    </div>
  );
}
