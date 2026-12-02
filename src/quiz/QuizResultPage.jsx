import { useEffect } from 'react';
import {
  FaArrowLeft,
  FaAward,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaListAlt,
  FaRedo,
  FaTimesCircle,
  FaUserGraduate,
} from 'react-icons/fa';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { coursesData } from '../data/coursesData';
import { useAuth } from '../hooks/useAuth';
import { useLearning } from '../hooks/useLearning';
import { getQuizById } from './quizData';
import './QuizResultPage.css';

function formatTimeTaken(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

/**
 * Displays calculated quiz results, pass/fail status, and action buttons at /quiz/:quizId/result.
 */
function QuizResultPage() {
  const { quizId } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { currentUser } = useAuth();
  const {
    isEnrolled,
    getQuizAttempts,
    getBestQuizAttempt,
  } = useLearning();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [quizId]);

  const quiz = getQuizById(quizId);
  const course = quiz
    ? coursesData.find((item) => item.id === quiz.courseId)
    : null;

  if (!quiz || !course) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1 d-flex align-items-center py-5 bg-light">
          <div className="container">
            <div className="card em-quiz-not-found mx-auto text-center p-4 p-md-5">
              <div className="em-quiz-not-found-icon mx-auto mb-3" aria-hidden="true">
                <FaExclamationTriangle size={28} />
              </div>
              <h1 className="h3 fw-bold text-dark mb-2">Quiz Not Found</h1>
              <p className="text-muted mb-4">
                We could not find results for quiz ID <code>{quizId}</code>.
              </p>
              <div>
                <Link to="/dashboard" className="btn btn-primary">
                  Back to Dashboard
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!isEnrolled(course.id)) {
    return <Navigate to={`/course/${course.id}`} replace />;
  }

  const attempts = getQuizAttempts(quiz.quizId);
  const requestedAttemptId = searchParams.get('attempt');
  const attempt = requestedAttemptId
    ? attempts.find((item) => item.attemptedAt === requestedAttemptId) || attempts[0]
    : attempts[0];

  if (!attempt) {
    return <Navigate to={`/quiz/${quiz.quizId}`} replace />;
  }

  const bestAttempt = getBestQuizAttempt(quiz.quizId);
  const isPassed = attempt.percentage >= quiz.passingPercentage;

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />

      <main className="flex-grow-1 py-4 py-md-5">
        <div className="container">
          <div className="card em-result-card mx-auto p-4 p-md-5">
            {location.state?.autoSubmitted && (
              <div className="alert alert-info small mb-4" role="status">
                Time expired — your quiz was automatically submitted using your saved answers.
              </div>
            )}

            <div className="text-center mb-4">
              <div
                className={`em-result-status-icon mx-auto mb-3 ${
                  isPassed ? 'em-result-pass-icon' : 'em-result-fail-icon'
                }`}
                aria-hidden="true"
              >
                {isPassed ? <FaAward size={32} /> : <FaTimesCircle size={32} />}
              </div>

              <span
                className={`badge rounded-pill px-3 py-2 mb-2 ${
                  isPassed ? 'text-bg-success' : 'text-bg-danger'
                }`}
              >
                {isPassed ? 'PASSED' : 'FAILED'} &bull; {attempt.percentage}%
              </span>

              <h1 className="h2 fw-bold text-dark mb-2">
                {isPassed
                  ? 'Congratulations! You Passed'
                  : 'Keep Practicing! You Did Not Pass'}
              </h1>

              <p className="text-muted mb-0">
                <strong>{quiz.title}</strong> &bull; {course.title}
              </p>
            </div>

            <div className="em-result-student-bar d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 mb-4">
              <span className="small text-dark d-inline-flex align-items-center gap-2">
                <FaUserGraduate size={14} className="text-primary" aria-hidden="true" />
                <span>
                  Student: <strong>{currentUser?.fullName || 'Student'}</strong>
                </span>
              </span>
              <span className="small text-muted d-inline-flex align-items-center gap-2">
                <FaClock size={13} className="text-primary" aria-hidden="true" />
                <span>
                  Time Taken: <strong className="text-dark">{formatTimeTaken(attempt.timeTakenSeconds)}</strong>
                </span>
              </span>
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center small mb-2">
                <span className="fw-semibold text-dark">
                  Score: {attempt.score} / {attempt.totalMarks} marks (Passing:{' '}
                  {quiz.passingPercentage}%)
                </span>
                <strong className={isPassed ? 'text-success' : 'text-danger'}>
                  {attempt.percentage}%
                </strong>
              </div>
              <div
                className="progress em-result-progress"
                role="progressbar"
                aria-valuenow={attempt.percentage}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label="Quiz score percentage"
              >
                <div
                  className={`progress-bar ${isPassed ? 'bg-success' : 'bg-danger'}`}
                  style={{ width: `${attempt.percentage}%` }}
                />
              </div>
            </div>

            <div className="row row-cols-2 row-cols-md-4 g-3 mb-4">
              <div className="col">
                <div className="em-result-metric p-3">
                  <div className="small text-muted">Total Questions</div>
                  <div className="h4 fw-bold text-dark mb-0">{quiz.questions.length}</div>
                </div>
              </div>
              <div className="col">
                <div className="em-result-metric p-3">
                  <div className="small text-muted">Correct</div>
                  <div className="h4 fw-bold text-success mb-0">{attempt.correctCount}</div>
                </div>
              </div>
              <div className="col">
                <div className="em-result-metric p-3">
                  <div className="small text-muted">Incorrect</div>
                  <div className="h4 fw-bold text-danger mb-0">{attempt.incorrectCount}</div>
                </div>
              </div>
              <div className="col">
                <div className="em-result-metric p-3">
                  <div className="small text-muted">Unanswered</div>
                  <div className="h4 fw-bold text-secondary mb-0">{attempt.unansweredCount}</div>
                </div>
              </div>
            </div>

            {attempts.length > 1 && (
              <div className="alert alert-light border small d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                <span className="d-inline-flex align-items-center gap-2">
                  <FaCheckCircle size={14} className="text-primary" aria-hidden="true" />
                  <span>
                    Total attempts: <strong>{attempts.length}</strong> &bull; Best score:{' '}
                    <strong>{bestAttempt?.percentage}%</strong>
                  </span>
                </span>
                <span className="text-muted">
                  Attempted on {new Date(attempt.attemptedAt).toLocaleString()}
                </span>
              </div>
            )}

            <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">
              <Link
                to={`/quiz/${quiz.quizId}/review?attempt=${encodeURIComponent(
                  attempt.attemptedAt
                )}`}
                className="btn btn-primary d-inline-flex align-items-center gap-2 fw-semibold"
              >
                <FaListAlt size={14} aria-hidden="true" />
                <span>Review Answers</span>
              </Link>

              <Link
                to={`/quiz/${quiz.quizId}`}
                className="btn btn-outline-primary d-inline-flex align-items-center gap-2 fw-semibold"
              >
                <FaRedo size={13} aria-hidden="true" />
                <span>Retake Quiz</span>
              </Link>

              <Link
                to={`/learn/${course.id}`}
                className="btn btn-outline-secondary d-inline-flex align-items-center gap-2 fw-semibold"
              >
                <FaArrowLeft size={13} aria-hidden="true" />
                <span>Back to Course</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default QuizResultPage;
