
function Question({ question, questionNumber, onAnswer }) {
  return (
    <div className="question-container">
      <p>Question {questionNumber} of 10</p>

      <span className="difficulty">
        {question.difficulty}
      </span>

      <h2>{question.question}</h2>

      <div className="options">
        {question.options.map((option, index) => (
          <button
            key={index}
            className="option-button"
            onClick={() => onAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;
