import './QuizQuestion.css';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Displays a single multiple-choice quiz question with selectable radio options.
 */
function QuizQuestion({
  question,
  questionIndex,
  totalQuestions,
  selectedOption,
  onSelectOption,
}) {
  if (!question) return null;

  const isAnswered = selectedOption !== undefined && selectedOption !== null;

  return (
    <section className="card em-quiz-question-card p-4 p-md-5" aria-label="Current question">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <span className="em-question-badge">
          Question {questionIndex + 1} of {totalQuestions}
        </span>
        <span
          className={`badge ${
            isAnswered ? 'text-bg-success' : 'text-bg-light border text-secondary'
          }`}
        >
          {isAnswered ? 'Answered' : 'Unanswered'}
        </span>
      </div>

      <h2 className="h4 fw-bold text-dark mb-4 em-question-text">{question.question}</h2>

      <div className="d-flex flex-column gap-3" role="radiogroup" aria-label={question.question}>
        {question.options.map((optionText, optionIndex) => {
          const isSelected = selectedOption === optionIndex;
          const inputId = `${question.questionId}-opt-${optionIndex}`;

          return (
            <label
              key={inputId}
              htmlFor={inputId}
              className={`em-option-card d-flex align-items-center gap-3 p-3 ${
                isSelected ? 'em-option-card-selected' : ''
              }`}
            >
              <input
                id={inputId}
                type="radio"
                name={`question-${question.questionId}`}
                className="form-check-input em-option-radio flex-shrink-0 m-0"
                checked={isSelected}
                onChange={() => onSelectOption(question.questionId, optionIndex)}
              />
              <span className="em-option-letter flex-shrink-0" aria-hidden="true">
                {OPTION_LETTERS[optionIndex] || optionIndex + 1}
              </span>
              <span className="em-option-text">{optionText}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
}

export default QuizQuestion;
