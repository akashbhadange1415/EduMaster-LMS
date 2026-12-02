import { useState } from 'react';
import {
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp,
  FaClipboardList,
  FaClock,
  FaPlayCircle,
  FaRegCircle,
  FaTimes,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLearning } from '../hooks/useLearning';
import './CourseCurriculum.css';

/**
 * Scrollable right-side (and mobile drawer) course curriculum panel with quiz quick links.
 */
function CourseCurriculum({
  courseId,
  courseTitle,
  curriculum = [],
  quizzes = [],
  totalLessonsCount,
  completedLessons = [],
  progressPercent,
  activeLessonId,
  onSelectLesson,
  isMobileOpen,
  onCloseMobile,
}) {
  const { getLatestQuizAttempt } = useLearning();

  const initialExpanded = curriculum.reduce((acc, section) => {
    acc[section.sectionId] = true;
    return acc;
  }, {});

  const [expandedSections, setExpandedSections] = useState(initialExpanded);

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="em-curr-backdrop d-lg-none"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`em-curriculum-panel ${
          isMobileOpen ? 'em-curriculum-panel-open' : ''
        }`}
        aria-label="Course curriculum"
      >
        <div className="em-curriculum-header p-3 p-md-4 border-bottom">
          <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
            <div>
              <span className="em-curr-eyebrow d-block mb-1">Course Curriculum</span>
              <h2 className="h6 fw-bold text-dark mb-0">{courseTitle}</h2>
            </div>

            <button
              type="button"
              className="btn btn-sm btn-light d-lg-none flex-shrink-0"
              aria-label="Close curriculum"
              onClick={onCloseMobile}
            >
              <FaTimes size={14} aria-hidden="true" />
            </button>
          </div>

          <p className="text-muted small mb-2">
            {curriculum.length} sections &bull; {completedLessons.length} / {totalLessonsCount}{' '}
            lessons completed ({progressPercent}%)
          </p>

          <div
            className="progress em-curr-progress"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="Curriculum completion progress"
          >
            <div
              className={`progress-bar ${progressPercent === 100 ? 'bg-success' : ''}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="em-curriculum-scroll">
          {curriculum.map((section, sectionIndex) => {
            const isExpanded = expandedSections[section.sectionId] ?? true;
            const sectionLessons = section.lessons || [];
            const sectionCompletedCount = sectionLessons.filter((lesson) =>
              completedLessons.includes(lesson.lessonId)
            ).length;

            return (
              <div className="em-curr-section border-bottom" key={section.sectionId}>
                <button
                  type="button"
                  className="em-curr-section-btn w-100 text-start p-3 d-flex align-items-start justify-content-between gap-2"
                  aria-expanded={isExpanded}
                  onClick={() => toggleSection(section.sectionId)}
                >
                  <div>
                    <div className="fw-bold text-dark small mb-1">
                      Section {sectionIndex + 1}: {section.sectionTitle}
                    </div>
                    <div className="text-muted em-curr-section-meta">
                      {sectionCompletedCount} / {sectionLessons.length} completed &bull;{' '}
                      {section.duration}
                    </div>
                  </div>
                  <span className="text-muted mt-1 flex-shrink-0" aria-hidden="true">
                    {isExpanded ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
                  </span>
                </button>

                {isExpanded && (
                  <ul className="list-unstyled mb-0">
                    {sectionLessons.map((lesson) => {
                      const isActive = lesson.lessonId === activeLessonId;
                      const isDone = completedLessons.includes(lesson.lessonId);

                      return (
                        <li key={lesson.lessonId}>
                          <button
                            type="button"
                            className={`em-curr-lesson-btn w-100 text-start px-3 py-2 d-flex align-items-start gap-2 ${
                              isActive ? 'em-curr-lesson-active' : ''
                            }`}
                            aria-current={isActive ? 'true' : undefined}
                            onClick={() => {
                              onSelectLesson(lesson.lessonId);
                              onCloseMobile();
                            }}
                          >
                            <span className="mt-1 flex-shrink-0" aria-hidden="true">
                              {isDone ? (
                                <FaCheckCircle size={14} className="text-success" />
                              ) : isActive ? (
                                <FaPlayCircle size={14} className="text-primary" />
                              ) : (
                                <FaRegCircle size={14} className="text-muted" />
                              )}
                            </span>

                            <span className="flex-grow-1 min-w-0">
                              <span className="d-block small fw-medium em-curr-lesson-title">
                                {lesson.title}
                              </span>
                              <span className="em-curr-lesson-dur d-inline-flex align-items-center gap-1 text-muted">
                                <FaClock size={10} aria-hidden="true" />
                                <span>{lesson.duration}</span>
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}

          {quizzes.length > 0 && (
            <div className="p-3 bg-light">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="em-curr-eyebrow d-inline-flex align-items-center gap-1">
                  <FaClipboardList size={12} aria-hidden="true" />
                  <span>Course Quizzes</span>
                </span>
                {courseId && (
                  <Link
                    to={`/course/${courseId}/quizzes`}
                    className="small fw-semibold text-decoration-none"
                    onClick={onCloseMobile}
                  >
                    View All
                  </Link>
                )}
              </div>

              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                {quizzes.map((quiz) => {
                  const latest = getLatestQuizAttempt(quiz.quizId);
                  return (
                    <li key={quiz.quizId}>
                      <Link
                        to={`/quiz/${quiz.quizId}`}
                        className="d-flex align-items-center justify-content-between gap-2 p-2 rounded-2 bg-white border text-decoration-none text-dark"
                        onClick={onCloseMobile}
                      >
                        <span className="small fw-medium text-truncate">{quiz.title}</span>
                        <span
                          className={`badge flex-shrink-0 ${
                            latest
                              ? latest.status === 'passed'
                                ? 'text-bg-success'
                                : 'text-bg-danger'
                              : 'text-bg-primary'
                          }`}
                        >
                          {latest ? `${latest.percentage}%` : 'Start'}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

export default CourseCurriculum;
