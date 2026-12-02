import {
  FaArrowLeft,
  FaArrowRight,
  FaAward,
  FaChalkboardTeacher,
  FaCheckCircle,
  FaClipboardCheck,
  FaClock,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './LessonContent.css';

/**
 * Displays active lesson metadata, completion toggle, certificate status, and lesson navigation.
 */
function LessonContent({
  courseId,
  lesson,
  lessonIndex,
  totalLessons,
  instructor,
  isCompleted,
  isCourseCompleted,
  certificateEligibility,
  existingCertificate,
  hasPrevious,
  hasNext,
  onPrevious,
  onNext,
  onMarkCompleted,
  onGenerateCertificate,
}) {
  if (!lesson) return null;

  return (
    <section className="card em-lesson-content-card p-4" aria-label="Lesson details">
      {isCourseCompleted && (
        <div
          className="alert alert-success d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4"
          role="status"
        >
          <div className="d-flex align-items-start gap-3">
            <FaAward size={26} className="mt-1 flex-shrink-0" aria-hidden="true" />
            <div>
              <strong className="d-block">Congratulations! Course Completed!</strong>
              <span className="small d-block">
                You have completed all {totalLessons} lessons in this course.
                {existingCertificate
                  ? ` Certificate ${existingCertificate.certificateId} is ready.`
                  : certificateEligibility?.eligible
                    ? ' You have met all requirements to generate your Certificate of Completion.'
                    : ' Pass at least one course quiz to unlock your Certificate of Completion.'}
              </span>
            </div>
          </div>

          <div className="flex-shrink-0">
            {existingCertificate ? (
              <Link
                to={`/certificate/${existingCertificate.certificateId}`}
                className="btn btn-success btn-sm fw-semibold d-inline-flex align-items-center gap-2"
              >
                <FaAward size={13} aria-hidden="true" />
                <span>View Certificate</span>
              </Link>
            ) : certificateEligibility?.eligible ? (
              <button
                type="button"
                className="btn btn-primary btn-sm fw-semibold d-inline-flex align-items-center gap-2"
                onClick={onGenerateCertificate}
              >
                <FaAward size={13} aria-hidden="true" />
                <span>Generate Certificate</span>
              </button>
            ) : (
              <Link
                to={`/course/${courseId}/quizzes`}
                className="btn btn-outline-success btn-sm fw-semibold d-inline-flex align-items-center gap-2"
              >
                <FaClipboardCheck size={13} aria-hidden="true" />
                <span>Go to Course Quizzes</span>
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-3 mb-3">
        <div>
          <span className="em-lesson-step-badge mb-2 d-inline-block">
            Lesson {lessonIndex + 1} of {totalLessons} &bull; {lesson.sectionTitle}
          </span>
          <h2 className="h4 fw-bold text-dark mb-2">{lesson.title}</h2>
        </div>

        <button
          type="button"
          className={`btn fw-semibold d-inline-flex align-items-center gap-2 flex-shrink-0 ${
            isCompleted ? 'btn-success' : 'btn-primary'
          }`}
          onClick={onMarkCompleted}
        >
          <FaCheckCircle size={15} aria-hidden="true" />
          <span>{isCompleted ? 'Lesson Completed' : 'Mark as Completed'}</span>
        </button>
      </div>

      <p className="text-secondary mb-3 em-lesson-desc">{lesson.description}</p>

      <div className="d-flex flex-wrap align-items-center gap-4 text-muted small pb-4 mb-4 border-bottom">
        <span className="d-inline-flex align-items-center gap-2">
          <FaChalkboardTeacher size={14} className="text-primary" aria-hidden="true" />
          <span>
            Instructor: <strong className="text-dark">{instructor}</strong>
          </span>
        </span>

        <span className="d-inline-flex align-items-center gap-2">
          <FaClock size={13} className="text-primary" aria-hidden="true" />
          <span>
            Duration: <strong className="text-dark">{lesson.duration}</strong>
          </span>
        </span>
      </div>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <button
          type="button"
          className="btn btn-outline-secondary d-inline-flex align-items-center gap-2 fw-semibold"
          disabled={!hasPrevious}
          onClick={onPrevious}
        >
          <FaArrowLeft size={13} aria-hidden="true" />
          <span>Previous Lesson</span>
        </button>

        <button
          type="button"
          className="btn btn-outline-primary d-inline-flex align-items-center gap-2 fw-semibold"
          disabled={!hasNext}
          onClick={onNext}
        >
          <span>{hasNext ? 'Next Lesson' : 'Final Lesson Reached'}</span>
          {hasNext && <FaArrowRight size={13} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

export default LessonContent;
