import { FaCheckCircle, FaClipboardCheck, FaTimesCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLearning } from '../hooks/useLearning';

/**
 * Displays recent submitted quiz attempts from LearningContext with pass/fail status.
 */
function RecentQuizResultsSection() {
  const { allQuizAttempts } = useLearning();
  const recentAttempts = allQuizAttempts.slice(0, 5);

  return (
    <section className="card em-dash-card p-4" aria-label="Recent quiz results">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
            <FaClipboardCheck size={16} className="text-primary" aria-hidden="true" />
            <span>Recent Quiz Results</span>
          </h2>
          <p className="text-muted small mb-0">
            Latest quiz scores and pass/fail status from your attempts.
          </p>
        </div>
        <span className="badge text-bg-light border text-secondary">
          {allQuizAttempts.length}{' '}
          {allQuizAttempts.length === 1 ? 'Attempt' : 'Attempts'}
        </span>
      </div>

      {recentAttempts.length > 0 ? (
        <div className="d-flex flex-column gap-3">
          {recentAttempts.map((attempt) => {
            const isPassed = attempt.status === 'passed';

            return (
              <article
                key={`${attempt.quizId}-${attempt.attemptedAt}`}
                className="em-dash-progress-row p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
              >
                <div>
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                    <h3 className="h6 fw-bold text-dark mb-0">{attempt.quiz.title}</h3>
                    <span
                      className={`badge d-inline-flex align-items-center gap-1 ${
                        isPassed ? 'text-bg-success' : 'text-bg-danger'
                      }`}
                    >
                      {isPassed ? (
                        <FaCheckCircle size={11} aria-hidden="true" />
                      ) : (
                        <FaTimesCircle size={11} aria-hidden="true" />
                      )}
                      <span>{isPassed ? 'Passed' : 'Failed'}</span>
                    </span>
                  </div>
                  <p className="text-muted small mb-0">
                    {attempt.course.title} &bull; Score:{' '}
                    <strong className="text-dark">
                      {attempt.score} / {attempt.totalMarks} ({attempt.percentage}%)
                    </strong>
                  </p>
                </div>

                <Link
                  to={`/quiz/${attempt.quizId}/result?attempt=${encodeURIComponent(
                    attempt.attemptedAt
                  )}`}
                  className="btn btn-outline-primary btn-sm fw-semibold flex-shrink-0"
                >
                  View Results
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-4 px-3 bg-light rounded-3 border">
          <p className="text-muted small mb-3">
            You have not submitted any quizzes yet. Open an enrolled course to take a quiz.
          </p>
          <Link to="/dashboard/my-courses" className="btn btn-outline-primary btn-sm fw-semibold">
            Go to My Courses
          </Link>
        </div>
      )}
    </section>
  );
}

export default RecentQuizResultsSection;
