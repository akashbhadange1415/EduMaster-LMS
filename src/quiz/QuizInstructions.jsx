import {
  FaArrowLeft,
  FaAward,
  FaCheckCircle,
  FaClipboardList,
  FaClock,
  FaExclamationCircle,
  FaPlay,
  FaQuestionCircle,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './QuizInstructions.css';

const QUIZ_INSTRUCTIONS = [
  'Read each question carefully.',
  'Select one answer for each question.',
  'Use Next and Previous to navigate.',
  'Review your answers before submission.',
  'Submit the quiz before the timer expires.',
  'Do not refresh the page during the quiz.',
];

/**
 * Displays quiz overview metrics, previous attempt summary, and instructions before starting.
 */
function QuizInstructions({
  quiz,
  course,
  latestAttempt,
  bestAttempt,
  onStartQuiz,
}) {
  return (
    <div className="container py-4 py-md-5">
      <div className="card em-quiz-inst-card mx-auto p-4 p-md-5">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <span className="em-quiz-course-pill">{course.title}</span>
          <Link
            to={`/course/${course.id}/quizzes`}
            className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
          >
            <FaArrowLeft size={12} aria-hidden="true" />
            <span>All Course Quizzes</span>
          </Link>
        </div>

        <h1 className="h3 fw-bold text-dark mb-2">{quiz.title}</h1>
        <p className="text-muted mb-4">{quiz.description}</p>

        <div className="row row-cols-2 row-cols-md-4 g-3 mb-4">
          <div className="col">
            <div className="em-quiz-stat-box p-3 h-100">
              <FaQuestionCircle size={18} className="text-primary mb-2" aria-hidden="true" />
              <div className="small text-muted">Total Questions</div>
              <div className="h5 fw-bold text-dark mb-0">{quiz.questions.length}</div>
            </div>
          </div>

          <div className="col">
            <div className="em-quiz-stat-box p-3 h-100">
              <FaClipboardList size={18} className="text-primary mb-2" aria-hidden="true" />
              <div className="small text-muted">Total Marks</div>
              <div className="h5 fw-bold text-dark mb-0">{quiz.totalMarks}</div>
            </div>
          </div>

          <div className="col">
            <div className="em-quiz-stat-box p-3 h-100">
              <FaClock size={18} className="text-primary mb-2" aria-hidden="true" />
              <div className="small text-muted">Time Duration</div>
              <div className="h5 fw-bold text-dark mb-0">{quiz.durationMinutes} mins</div>
            </div>
          </div>

          <div className="col">
            <div className="em-quiz-stat-box p-3 h-100">
              <FaAward size={18} className="text-primary mb-2" aria-hidden="true" />
              <div className="small text-muted">Passing Score</div>
              <div className="h5 fw-bold text-dark mb-0">{quiz.passingPercentage}%</div>
            </div>
          </div>
        </div>

        {latestAttempt && (
          <div
            className={`alert ${
              latestAttempt.status === 'passed' ? 'alert-success' : 'alert-warning'
            } d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4`}
          >
            <div className="d-flex align-items-center gap-2 small">
              <FaCheckCircle size={16} className="flex-shrink-0" aria-hidden="true" />
              <span>
                Previous attempt: <strong>{latestAttempt.percentage}%</strong> (
                {latestAttempt.score}/{latestAttempt.totalMarks}) &bull; Best score:{' '}
                <strong>{bestAttempt?.percentage ?? latestAttempt.percentage}%</strong>
              </span>
            </div>
            <Link
              to={`/quiz/${quiz.quizId}/result`}
              className="btn btn-sm btn-outline-dark fw-semibold"
            >
              View Latest Result
            </Link>
          </div>
        )}

        <div className="em-quiz-rules-box p-4 mb-4">
          <h2 className="h6 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <FaExclamationCircle size={15} className="text-primary" aria-hidden="true" />
            <span>Important Instructions</span>
          </h2>
          <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
            {QUIZ_INSTRUCTIONS.map((rule) => (
              <li key={rule} className="d-flex align-items-start gap-2 small text-secondary">
                <FaCheckCircle size={13} className="text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <Link to={`/learn/${course.id}`} className="btn btn-outline-secondary fw-semibold">
            Back to Course Learning
          </Link>

          <button
            type="button"
            className="btn btn-primary btn-lg fw-semibold d-inline-flex align-items-center gap-2 px-4"
            onClick={onStartQuiz}
          >
            <FaPlay size={13} aria-hidden="true" />
            <span>{latestAttempt ? 'Retake Quiz' : 'Start Quiz'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizInstructions;
