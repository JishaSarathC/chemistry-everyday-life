
import { useState } from "react";
import Welcome from "./components/Welcome";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("welcome");
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = () => {
    setScreen("quiz");
  };

  const handleFinish = (score) => {
    setFinalScore(score);
    setScreen("result");
  };

  const handleRestart = () => {
    setFinalScore(0);
    setScreen("welcome");
  };

  return (
    <div className="app">
      {screen === "welcome" && (
        <Welcome onStart={handleStart} />
      )}

      {screen === "quiz" && (
        <Quiz onFinish={handleFinish} />
      )}

      {screen === "result" && (
        <Result
          score={finalScore}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
