
import questions from "../data/questions";

function Result({ score, onRestart }) {
  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  let message = "";

  if (percentage >= 90) {
    message = "Excellent! You are a Chemistry Champion!";
  } else if (percentage >= 70) {
    message = "Great job! You have good chemistry knowledge.";
  } else if (percentage >= 50) {
    message = "Good effort! Keep exploring chemistry.";
  } else {
    message = "Keep learning! Chemistry is all around us.";
  }

  return (
    <div className="result-container">
      <h1>Quiz Completed!</h1>

      <h2>Your Score</h2>

      <div className="score-circle">
        {score} / {totalQuestions}
      </div>

      <h2>{percentage}%</h2>

      <div className="result-details">
        <p>Correct Answers: {score}</p>
        <p>Incorrect Answers: {totalQuestions - score}</p>
      </div>

      <p className="result-message">{message}</p>

      <button onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;
