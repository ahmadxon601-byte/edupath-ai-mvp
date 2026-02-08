export default function QuizForm({ quiz, answers, onChange, onSubmit, disabled }) {
  return (
    <form
      className="quiz-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {quiz.questions.map((question, index) => (
        <div className="question" key={question.id}>
          <div style={{ fontWeight: 600 }}>
            {index + 1}. {question.question}
          </div>
          <div className="options">
            {question.options.map((option, optionIndex) => (
              <label className="option" key={`${question.id}-${optionIndex}`}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={optionIndex}
                  checked={answers[index] === optionIndex}
                  onChange={() => onChange(index, optionIndex)}
                  disabled={disabled}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <div style={{ display: "flex", gap: "12px" }}>
        <button className="button" type="submit" disabled={disabled}>
          Submit Quiz
        </button>
      </div>
    </form>
  );
}
