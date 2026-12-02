import { useEffect, useRef, useState } from 'react';
import {
  FaArrowLeft,
  FaArrowRight,
  FaAward,
  FaCheckCircle,
  FaClipboardCheck,
  FaClock,
  FaExclamationTriangle,
  FaGraduationCap,
  FaListOl,
  FaPlay,
  FaQuestionCircle,
  FaTimesCircle,
} from 'react-icons/fa';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { coursesData } from '../data/coursesData';
import { useAuth } from '../hooks/useAuth';
import { useLearning } from '../hooks/useLearning';
import { getQuizById, getQuizzesByCourseId } from './quizData';
import QuizInstructions from './QuizInstructions';
import QuizNavigation from './QuizNavigation';
import QuizQuestion from './QuizQuestion';
import './QuizPage.css';

function getDraftKey(userKey, quizId) {
  return `edumaster_quiz_draft_${userKey}_${quizId}`;
}

function readQuizDraft(userKey, quizId) {
  if (!userKey || !quizId) return null;
  try {
    const raw = localStorage.getItem(getDraftKey(userKey, quizId));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.deadlineTimestamp !== 'number') return null;
    return {
      startedAt: parsed.startedAt || Date.now(),
      deadlineTimestamp: parsed.deadlineTimestamp,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      currentIndex: typeof parsed.currentIndex === 'number' ? parsed.currentIndex : 0,
    };
  } catch {
    return null;
  }
}

function writeQuizDraft(userKey, quizId, draft) {
  if (!userKey || !quizId) return;
  try {
    localStorage.setItem(getDraftKey(userKey, quizId), JSON.stringify(draft));
  } catch {
    // Ignore quota errors in demo mode
  }
}

function clearQuizDraft(userKey, quizId) {
  if (!userKey || !quizId) return;
  try {
    localStorage.removeItem(getDraftKey(userKey, quizId));
  } catch {
    // Ignore storage removal errors
  }
}

function formatCountdown(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Reusable course quizzes section used in LearningPage and CourseQuizzesPage.
 */
export function CourseQuizzesSection({ courseId }) {
  const { getLatestQuizAttempt, getBestQuizAttempt, getQuizAttempts } = useLearning();
  const quizzes = getQuizzesByCourseId(courseId);

  if (quizzes.length === 0) return null;

  return (
    <section className="card em-quiz-list-card p-4" aria-label="Course quizzes">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
            <FaClipboardCheck size={17} className="text-primary" aria-hidden="true" />
            <span>Course Quizzes</span>
          </h2>
          <p className="text-muted small mb-0">
            Test your understanding with graded multiple-choice assessments.
          </p>
        </div>
        <span className="badge text-bg-light border text-secondary align-self-start align-self-sm-center">
          {quizzes.length} {quizzes.length === 1 ? 'Quiz' : 'Quizzes'} Available
        </span>
      </div>

      <div className="row row-cols-1 row-cols-md-2 g-3">
        {quizzes.map((quiz) => {
          const latestAttempt = getLatestQuizAttempt(quiz.quizId);
          const bestAttempt = getBestQuizAttempt(quiz.quizId);
          const attemptsCount = getQuizAttempts(quiz.quizId).length;
          const isPassed = latestAttempt?.status === 'passed';

          return (
            <div className="col" key={quiz.quizId}>
              <article className="card h-100 em-quiz-item-card p-3 p-md-4">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <h3 className="h6 fw-bold text-dark mb-0">{quiz.title}</h3>
                  {latestAttempt ? (
                    <span
                      className={`badge flex-shrink-0 ${
                        isPassed ? 'text-bg-success' : 'text-bg-danger'
                      }`}
                    >
                      {isPassed ? 'Passed' : 'Failed'} ({latestAttempt.percentage}%)
                    </span>
                  ) : (
                    <span className="badge text-bg-light border text-secondary flex-shrink-0">
                      Not Attempted
                    </span>
                  )}
                </div>

                <p className="text-muted small mb-3">{quiz.description}</p>

                <div className="d-flex flex-wrap gap-3 small text-secondary mb-3">
                  <span className="d-inline-flex align-items-center gap-1">
                    <FaQuestionCircle size={12} className="text-primary" aria-hidden="true" />
                    <span>{quiz.questions.length} Questions</span>
                  </span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <FaClock size={12} className="text-primary" aria-hidden="true" />
                    <span>{quiz.durationMinutes} mins</span>
                  </span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <FaAward size={12} className="text-primary" aria-hidden="true" />
                    <span>Pass: {quiz.passingPercentage}%</span>
                  </span>
                </div>

                {latestAttempt && (
                  <p className="small text-muted mb-3">
                    Attempts: <strong>{attemptsCount}</strong> &bull; Best score:{' '}
                    <strong>{bestAttempt?.percentage ?? latestAttempt.percentage}%</strong>
                  </p>
                )}

                <div className="mt-auto d-flex flex-wrap gap-2 pt-2 border-top">
                  <Link
                    to={`/quiz/${quiz.quizId}`}
                    className="btn btn-primary btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2 fw-semibold"
                  >
                    <FaPlay size={11} aria-hidden="true" />
                    <span>{latestAttempt ? 'Retake Quiz' : 'Start Quiz'}</span>
                  </Link>

                  {latestAttempt && (
                    <Link
                      to={`/quiz/${quiz.quizId}/result`}
                      className="btn btn-outline-secondary btn-sm fw-semibold"
                    >
                      View Result
                    </Link>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Protected course quiz listing page at /course/:courseId/quizzes.
 */
export function CourseQuizzesPage() {
  const { courseId } = useParams();
  const { isEnrolled } = useLearning();
  const course = coursesData.find((item) => item.id === courseId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [courseId]);

  if (!course) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1 d-flex align-items-center py-5 bg-light">
          <div className="container">
            <div className="card em-quiz-not-found mx-auto text-center p-4 p-md-5">
              <div className="em-quiz-not-found-icon mx-auto mb-3" aria-hidden="true">
                <FaExclamationTriangle size={28} />
              </div>
              <h1 className="h3 fw-bold text-dark mb-2">Course Not Found</h1>
              <p className="text-muted mb-4">
                We could not find quizzes for course ID <code>{courseId}</code>.
              </p>
              <div>
                <Link to="/dashboard/my-courses" className="btn btn-primary">
                  Back to My Courses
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
    return (
      <Navigate
        to={`/course/${course.id}`}
        replace
        state={{
          enrollmentRequiredNotice:
            'Please enroll in this course before attempting its quizzes.',
        }}
      />
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />
      <main className="flex-grow-1 py-4 py-md-5">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <span className="em-quiz-course-pill mb-2">{course.category}</span>
              <h1 className="h3 fw-bold text-dark mb-1">{course.title}</h1>
              <p className="text-muted small mb-0">
                Select any quiz below to review instructions and start your assessment.
              </p>
            </div>

            <div className="d-flex gap-2 flex-wrap">
              <Link to={`/learn/${course.id}`} className="btn btn-primary btn-sm fw-semibold">
                Go to Video Learning
              </Link>
              <Link
                to="/dashboard/my-courses"
                className="btn btn-outline-secondary btn-sm fw-semibold"
              >
                Back to My Courses
              </Link>
            </div>
          </div>

          <CourseQuizzesSection courseId={course.id} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

/**
 * Inner quiz workspace keyed by quizId for clean attempt and draft restoration.
 */
function QuizPageContent({ quizId }) {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    isEnrolled,
    getLatestQuizAttempt,
    getBestQuizAttempt,
    recordQuizAttempt,
  } = useLearning();

  const quiz = getQuizById(quizId);
  const course = quiz
    ? coursesData.find((item) => item.id === quiz.courseId)
    : null;
  const enrolled = course ? isEnrolled(course.id) : false;
  const userKey = currentUser?.email || currentUser?.id || null;

  const initialDraft = quiz && enrolled && userKey
    ? readQuizDraft(userKey, quiz.quizId)
    : null;

  const [mode, setMode] = useState(initialDraft ? 'attempt' : 'instructions');
  const [answers, setAnswers] = useState(initialDraft?.answers || {});
  const [currentIndex, setCurrentIndex] = useState(initialDraft?.currentIndex || 0);
  const [startedAt, setStartedAt] = useState(initialDraft?.startedAt || null);
  const [deadlineTimestamp, setDeadlineTimestamp] = useState(
    initialDraft?.deadlineTimestamp || null
  );
  const [remainingSeconds, setRemainingSeconds] = useState(() => {
    if (initialDraft?.deadlineTimestamp) {
      return Math.max(
        0,
        Math.floor((initialDraft.deadlineTimestamp - Date.now()) / 1000)
      );
    }
    return quiz ? quiz.durationMinutes * 60 : 0;
  });
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const hasSubmittedRef = useRef(false);
  const submitQuizRef = useRef(null);

  const submitQuiz = (isAutoSubmit = false) => {
    if (hasSubmittedRef.current || !quiz || !course) return;
    hasSubmittedRef.current = true;

    const totalQuestions = quiz.questions.length;
    const marksPerQuestion = totalQuestions > 0 ? quiz.totalMarks / totalQuestions : 1;

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    quiz.questions.forEach((question) => {
      const selected = answers[question.questionId];
      if (selected === undefined || selected === null) {
        unansweredCount += 1;
      } else if (selected === question.correctAnswer) {
        correctCount += 1;
      } else {
        incorrectCount += 1;
      }
    });

    const score = Number((correctCount * marksPerQuestion).toFixed(2));
    const percentage = totalQuestions > 0
      ? Math.round((correctCount / totalQuestions) * 100)
      : 0;
    const status = percentage >= quiz.passingPercentage ? 'passed' : 'failed';

    const maxDurationSeconds = quiz.durationMinutes * 60;
    const elapsedSeconds = startedAt
      ? Math.min(maxDurationSeconds, Math.max(1, Math.round((Date.now() - startedAt) / 1000)))
      : maxDurationSeconds - remainingSeconds;

    const attemptRecord = {
      quizId: quiz.quizId,
      score,
      totalMarks: quiz.totalMarks,
      percentage,
      status,
      attemptedAt: new Date().toISOString(),
      timeTakenSeconds: isAutoSubmit ? maxDurationSeconds : elapsedSeconds,
      correctCount,
      incorrectCount,
      unansweredCount,
      answers: { ...answers },
    };

    recordQuizAttempt(course.id, attemptRecord);
    clearQuizDraft(userKey, quiz.quizId);
    setShowSubmitModal(false);

    navigate(`/quiz/${quiz.quizId}/result`, {
      replace: true,
      state: { justSubmitted: true, autoSubmitted: isAutoSubmit },
    });
  };

  useEffect(() => {
    submitQuizRef.current = submitQuiz;
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [quizId, mode]);

  useEffect(() => {
    if (mode !== 'attempt' || !deadlineTimestamp) return undefined;

    const timerId = setInterval(() => {
      const nextRemaining = Math.max(
        0,
        Math.floor((deadlineTimestamp - Date.now()) / 1000)
      );
      setRemainingSeconds(nextRemaining);
      if (nextRemaining <= 0) {
        clearInterval(timerId);
        submitQuizRef.current?.(true);
      }
    }, 500);

    return () => clearInterval(timerId);
  }, [mode, deadlineTimestamp]);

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
                The requested quiz ID <code>{quizId}</code> does not exist.
              </p>
              <div>
                <Link to="/dashboard/my-courses" className="btn btn-primary">
                  Back to My Courses
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!enrolled) {
    return (
      <Navigate
        to={`/course/${course.id}`}
        replace
        state={{
          enrollmentRequiredNotice:
            'Please enroll in this course before attempting its quizzes.',
        }}
      />
    );
  }

  const latestAttempt = getLatestQuizAttempt(quiz.quizId);
  const bestAttempt = getBestQuizAttempt(quiz.quizId);

  const handleStartQuiz = () => {
    hasSubmittedRef.current = false;
    const now = Date.now();
    const deadline = now + quiz.durationMinutes * 60 * 1000;
    const freshDraft = {
      startedAt: now,
      deadlineTimestamp: deadline,
      answers: {},
      currentIndex: 0,
    };
    writeQuizDraft(userKey, quiz.quizId, freshDraft);
    setStartedAt(now);
    setDeadlineTimestamp(deadline);
    setRemainingSeconds(quiz.durationMinutes * 60);
    setAnswers({});
    setCurrentIndex(0);
    setMode('attempt');
  };

  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers((prev) => {
      const nextAnswers = { ...prev, [questionId]: optionIndex };
      writeQuizDraft(userKey, quiz.quizId, {
        startedAt,
        deadlineTimestamp,
        answers: nextAnswers,
        currentIndex,
      });
      return nextAnswers;
    });
  };

  const handleChangeIndex = (nextIndex) => {
    setCurrentIndex(nextIndex);
    writeQuizDraft(userKey, quiz.quizId, {
      startedAt,
      deadlineTimestamp,
      answers,
      currentIndex: nextIndex,
    });
  };

  if (mode === 'instructions') {
    return (
      <div className="d-flex flex-column min-vh-100 bg-light">
        <Navbar />
        <main className="flex-grow-1">
          <QuizInstructions
            quiz={quiz}
            course={course}
            latestAttempt={latestAttempt}
            bestAttempt={bestAttempt}
            onStartQuiz={handleStartQuiz}
          />
        </main>
        <Footer />
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentIndex];
  const answeredCount = quiz.questions.filter(
    (q) => answers[q.questionId] !== undefined && answers[q.questionId] !== null
  ).length;
  const isLowTime = remainingSeconds <= 120;

  return (
    <div className="em-quiz-attempt-page d-flex flex-column min-vh-100">
      <header className="em-quiz-topbar sticky-top">
        <div className="container-fluid px-3 px-lg-4 py-2">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div className="d-flex align-items-center gap-3 min-w-0 flex-grow-1">
              <span className="em-quiz-topbar-icon flex-shrink-0" aria-hidden="true">
                <FaGraduationCap size={18} />
              </span>
              <div className="min-w-0">
                <h1 className="h6 fw-bold text-white mb-0 text-truncate">{quiz.title}</h1>
                <small className="text-light opacity-75 d-none d-sm-block text-truncate">
                  {course.title}
                </small>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 gap-md-3 flex-shrink-0">
              <div
                className={`em-quiz-timer d-inline-flex align-items-center gap-2 ${
                  isLowTime ? 'em-quiz-timer-urgent' : ''
                }`}
                aria-live="polite"
                aria-label="Time remaining"
              >
                <FaClock size={14} aria-hidden="true" />
                <span>{formatCountdown(remainingSeconds)}</span>
              </div>

              <button
                type="button"
                className="btn btn-sm btn-outline-light d-lg-none d-inline-flex align-items-center gap-1"
                onClick={() => setIsMobileNavOpen(true)}
              >
                <FaListOl size={13} aria-hidden="true" />
                <span>Questions</span>
              </button>

              <button
                type="button"
                className="btn btn-sm btn-light fw-semibold d-none d-sm-inline-flex align-items-center gap-1"
                onClick={() => setShowSubmitModal(true)}
              >
                <FaCheckCircle size={13} className="text-primary" aria-hidden="true" />
                <span>Submit Quiz</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow-1 py-4">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8 d-flex flex-column gap-3">
              <QuizQuestion
                question={currentQuestion}
                questionIndex={currentIndex}
                totalQuestions={quiz.questions.length}
                selectedOption={answers[currentQuestion?.questionId]}
                onSelectOption={handleSelectOption}
              />

              <div className="card em-quiz-footer-bar p-3 d-flex flex-wrap flex-row justify-content-between align-items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary d-inline-flex align-items-center gap-2 fw-semibold"
                  disabled={currentIndex === 0}
                  onClick={() => handleChangeIndex(currentIndex - 1)}
                >
                  <FaArrowLeft size={13} aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <div className="d-flex gap-2">
                  {currentIndex < quiz.questions.length - 1 ? (
                    <button
                      type="button"
                      className="btn btn-primary d-inline-flex align-items-center gap-2 fw-semibold"
                      onClick={() => handleChangeIndex(currentIndex + 1)}
                    >
                      <span>Next</span>
                      <FaArrowRight size={13} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-success d-inline-flex align-items-center gap-2 fw-semibold"
                      onClick={() => setShowSubmitModal(true)}
                    >
                      <FaCheckCircle size={14} aria-hidden="true" />
                      <span>Submit Quiz</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <QuizNavigation
                questions={quiz.questions}
                answers={answers}
                currentIndex={currentIndex}
                onJumpToQuestion={handleChangeIndex}
                onRequestSubmit={() => setShowSubmitModal(true)}
                isMobileOpen={isMobileNavOpen}
                onCloseMobile={() => setIsMobileNavOpen(false)}
              />
            </div>
          </div>
        </div>
      </main>

      {showSubmitModal && (
        <div className="em-quiz-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="submitQuizModalTitle">
          <div className="card em-quiz-modal-card p-4">
            <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
              <h2 id="submitQuizModalTitle" className="h5 fw-bold text-dark mb-0">
                Confirm Quiz Submission
              </h2>
              <button
                type="button"
                className="btn btn-sm btn-light"
                aria-label="Close confirmation"
                onClick={() => setShowSubmitModal(false)}
              >
                <FaTimesCircle size={16} aria-hidden="true" />
              </button>
            </div>

            <p className="text-secondary small mb-3">
              You have answered <strong>{answeredCount}</strong> of{' '}
              <strong>{quiz.questions.length}</strong> questions.
              {answeredCount < quiz.questions.length &&
                ` ${quiz.questions.length - answeredCount} question(s) remain unanswered.`}
            </p>
            <p className="text-muted small mb-4">
              Once submitted, you cannot modify answers for this attempt.
            </p>

            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowSubmitModal(false)}
              >
                Continue Quiz
              </button>
              <button
                type="button"
                className="btn btn-primary fw-semibold"
                onClick={() => submitQuiz(false)}
              >
                Yes, Submit Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Route wrapper for /quiz/:quizId.
 */
function QuizPage() {
  const { quizId } = useParams();
  return <QuizPageContent key={quizId} quizId={quizId} />;
}

export default QuizPage;
