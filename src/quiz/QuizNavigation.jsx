import { FaCheckCircle, FaTimes } from 'react-icons/fa';
import './QuizNavigation.css';

/**
 * Right-side (and mobile drawer) question navigation palette with answered status indicators.
 */
function QuizNavigation({
  questions,
  answers,
  currentIndex,
  onJumpToQuestion,
  onRequestSubmit,
  isMobileOpen,
  onCloseMobile,
}) {
  const answeredCount = questions.filter(
    (q) => answers[q.questionId] !== undefined && answers[q.questionId] !== null
  ).length;
  const unansweredCount = questions.length - answeredCount;

  return (
    <>
      {isMobileOpen && (
        <div
          className="em-qnav-backdrop d-lg-none"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`card em-qnav-panel p-4 ${
          isMobileOpen ? 'em-qnav-panel-open' : ''
        }`}
        aria-label="Question navigation"
      >
        <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
          <div>
            <h2 className="h6 fw-bold text-dark mb-1">Question Navigator</h2>
            <p className="text-muted small mb-0">
              {answeredCount} answered &bull; {unansweredCount} remaining
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-light d-lg-none"
            aria-label="Close navigator"
            onClick={onCloseMobile}
          >
            <FaTimes size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="em-qnav-grid mb-4">
          {questions.map((question, index) => {
            const isCurrent = index === currentIndex;
            const isAnswered =
              answers[question.questionId] !== undefined &&
              answers[question.questionId] !== null;

            let statusClass = 'em-qnav-btn-unanswered';
            if (isCurrent) {
              statusClass = 'em-qnav-btn-current';
            } else if (isAnswered) {
              statusClass = 'em-qnav-btn-answered';
            }

            return (
              <button
                key={question.questionId}
                type="button"
                className={`btn em-qnav-btn ${statusClass}`}
                aria-label={`Question ${index + 1}${isAnswered ? ' (answered)' : ' (unanswered)'}`}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => {
                  onJumpToQuestion(index);
                  onCloseMobile();
                }}
              >
                {index + 1}
              </button>
            );
          })}
        </div>

        <div className="d-flex flex-column gap-2 small text-secondary pb-3 mb-3 border-bottom">
          <div className="d-flex align-items-center gap-2">
            <span className="em-qnav-legend em-qnav-btn-current" aria-hidden="true" />
            <span>Current Question</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="em-qnav-legend em-qnav-btn-answered" aria-hidden="true" />
            <span>Answered</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="em-qnav-legend em-qnav-btn-unanswered" aria-hidden="true" />
            <span>Unanswered</span>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary w-100 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
          onClick={() => {
            onCloseMobile();
            onRequestSubmit();
          }}
        >
          <FaCheckCircle size={14} aria-hidden="true" />
          <span>Submit Quiz</span>
        </button>
      </aside>
    </>
  );
}

export default QuizNavigation;
