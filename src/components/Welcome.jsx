
function Welcome({ onStart }) {
  return (
    <div className="welcome">
      <h1>Chemistry in Everyday Life</h1>

      <p>
        Discover the chemistry behind the things we use
        and experience every day!
      </p>

      <div className="quiz-info">
        <p><strong>Questions:</strong> 10</p>
        <p><strong>Difficulty:</strong> Mixed Levels</p>
      </div>

      <button onClick={onStart}>
        Start Quiz
      </button>
    </div>
  );
}

export default Welcome;
