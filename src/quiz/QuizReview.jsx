import { useEffect } from 'react';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaMinusCircle,
  FaRedo,
  FaTimesCircle,
} from 'react-icons/fa';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { coursesData } from '../data/coursesData';
import { useLearning } from '../hooks/useLearning';
import { getQuizById } from './quizData';
import './QuizReview.css';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Read-only answer review page at /quiz/:quizId/review.
 */
function QuizReview() {
  const { quizId } = useParams();
  const [searchParams] = useSearchParams();
  const { isEnrolled, getQuizAttempts } = useLearning();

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
                We could not find a review for quiz ID <code>{quizId}</code>.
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

  const savedAnswers = attempt.answers || {};

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />

      <main className="flex-grow-1 py-4 py-md-5">
        <div className="container em-review-container">
          <div className="card em-review-header-card p-4 mb-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div>
                <span className="em-quiz-course-pill mb-2">{course.title}</span>
                <h1 className="h3 fw-bold text-dark mb-1">Answer Review: {quiz.title}</h1>
                <p className="text-muted small mb-0">
                  Score: <strong>{attempt.score} / {attempt.totalMarks}</strong> ({attempt.percentage}%)
                  &bull; Correct: <strong>{attempt.correctCount}</strong> &bull; Incorrect:{' '}
                  <strong>{attempt.incorrectCount}</strong> &bull; Unanswered:{' '}
                  <strong>{attempt.unansweredCount}</strong>
                </p>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <Link
                  to={`/quiz/${quiz.quizId}/result?attempt=${encodeURIComponent(
                    attempt.attemptedAt
                  )}`}
                  className="btn btn-outline-primary btn-sm fw-semibold d-inline-flex align-items-center gap-1"
                >
                  <FaArrowLeft size={12} aria-hidden="true" />
                  <span>Back to Result</span>
                </Link>
                <Link
                  to={`/quiz/${quiz.quizId}`}
                  className="btn btn-primary btn-sm fw-semibold d-inline-flex align-items-center gap-1"
                >
                  <FaRedo size={12} aria-hidden="true" />
                  <span>Retake Quiz</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="d-flex flex-column gap-4">
            {quiz.questions.map((question, index) => {
              const selectedIdx = savedAnswers[question.questionId];
              const isUnanswered = selectedIdx === undefined || selectedIdx === null;
              const isCorrect = !isUnanswered && selectedIdx === question.correctAnswer;

              let statusBadge = (
                <span className="badge text-bg-secondary d-inline-flex align-items-center gap-1">
                  <FaMinusCircle size={11} aria-hidden="true" />
                  <span>Unanswered</span>
                </span>
              );

              if (isCorrect) {
                statusBadge = (
                  <span className="badge text-bg-success d-inline-flex align-items-center gap-1">
                    <FaCheckCircle size={11} aria-hidden="true" />
                    <span>Correct</span>
                  </span>
                );
              } else if (!isUnanswered) {
                statusBadge = (
                  <span className="badge text-bg-danger d-inline-flex align-items-center gap-1">
                    <FaTimesCircle size={11} aria-hidden="true" />
                    <span>Incorrect</span>
                  </span>
                );
              }

              return (
                <article
                  key={question.questionId}
                  className={`card em-review-question-card p-4 ${
                    isCorrect
                      ? 'em-review-border-correct'
                      : isUnanswered
                        ? 'em-review-border-neutral'
                        : 'em-review-border-wrong'
                  }`}
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <span className="fw-bold small text-primary">
                      Question {index + 1} of {quiz.questions.length}
                    </span>
                    {statusBadge}
                  </div>

                  <h2 className="h5 fw-bold text-dark mb-3">{question.question}</h2>

                  <div className="d-flex flex-column gap-2 mb-3">
                    {question.options.map((optText, optIndex) => {
                      const isCorrectOption = optIndex === question.correctAnswer;
                      const isStudentChoice = optIndex === selectedIdx;

                      let optionClass = 'em-review-option';
                      if (isCorrectOption) {
                        optionClass = 'em-review-option em-review-option-correct';
                      } else if (isStudentChoice && !isCorrect) {
                        optionClass = 'em-review-option em-review-option-wrong';
                      }

                      return (
                        <div
                          key={`${question.questionId}-${optIndex}`}
                          className={`${optionClass} p-3 d-flex align-items-center justify-content-between gap-2`}
                        >
                          <div className="d-flex align-items-center gap-2">
                            <strong className="small">
                              {OPTION_LETTERS[optIndex] || optIndex + 1}.
                            </strong>
                            <span className="small">{optText}</span>
                          </div>
                          <div className="d-flex gap-1 flex-shrink-0">
                            {isStudentChoice && (
                              <span className="badge text-bg-light border text-dark">
                                Your Answer
                              </span>
                            )}
                            {isCorrectOption && (
                              <span className="badge text-bg-success">Correct Answer</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="small text-secondary mb-2">
                    <strong>Your selected answer:</strong>{' '}
                    {isUnanswered
                      ? 'Not answered'
                      : `${OPTION_LETTERS[selectedIdx]}. ${question.options[selectedIdx]}`}{' '}
                    &bull; <strong>Correct answer:</strong>{' '}
                    {OPTION_LETTERS[question.correctAnswer]}.{' '}
                    {question.options[question.correctAnswer]}
                  </div>

                  <div className="em-review-explanation p-3 small">
                    <div className="fw-bold text-dark mb-1 d-inline-flex align-items-center gap-1">
                      <FaInfoCircle size={13} className="text-primary" aria-hidden="true" />
                      <span>Explanation</span>
                    </div>
                    <p className="mb-0 text-secondary">{question.explanation}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="text-center mt-4">
            <Link to={`/learn/${course.id}`} className="btn btn-outline-secondary fw-semibold">
              Back to Course Learning
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default QuizReview;
