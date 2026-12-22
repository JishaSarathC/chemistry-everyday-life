
import { useState } from "react";
import questions from "../data/questions";
import Question from "./Question";

function Quiz({ onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) {
      return;
    }

    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
    } else {
      onFinish(score);
    }
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h3>Score: {score}</h3>

        <progress
          value={currentIndex + 1}
          max={questions.length}
        />
      </div>

      <Question
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        onAnswer={handleAnswer}
      />

      {selectedAnswer !== null && (
        <div className="feedback">
          {selectedAnswer === currentQuestion.answer ? (
            <h3 className="correct">Correct Answer!</h3>
          ) : (
            <h3 className="incorrect">
              Incorrect! Correct answer: {currentQuestion.answer}
            </h3>
          )}

          <p>{currentQuestion.explanation}</p>

          <button onClick={handleNext}>
            {currentIndex === questions.length - 1
              ? "View Result"
              : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Quiz;
