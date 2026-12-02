import {
  FaArrowLeft,
  FaGraduationCap,
  FaListUl,
  FaSignOutAlt,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './LearningHeader.css';

/**
 * Top learning bar showing EduMaster brand, course title, progress bar, and exit links.
 */
function LearningHeader({
  courseTitle,
  progressPercent,
  completedCount,
  totalCount,
  onToggleMobileCurriculum,
}) {
  return (
    <header className="em-learn-header sticky-top">
      <div className="container-fluid px-3 px-lg-4 py-2">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3 min-w-0">
            <Link
              to="/"
              className="d-inline-flex align-items-center gap-2 em-learn-brand flex-shrink-0"
            >
              <span className="em-learn-brand-icon" aria-hidden="true">
                <FaGraduationCap size={18} />
              </span>
              <span className="d-none d-sm-inline">EduMaster</span>
            </Link>

            <span className="em-learn-divider d-none d-md-inline" aria-hidden="true" />

            <h1 className="em-learn-course-title mb-0 text-truncate" title={courseTitle}>
              {courseTitle}
            </h1>
          </div>

          <div className="d-flex align-items-center gap-2 gap-md-3 flex-wrap">
            <div className="em-learn-header-progress d-flex align-items-center gap-2">
              <div
                className="progress em-learn-top-progressbar"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label="Overall course progress"
              >
                <div
                  className={`progress-bar ${
                    progressPercent === 100 ? 'bg-success' : ''
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="small fw-semibold text-white text-nowrap">
                {progressPercent}% ({completedCount}/{totalCount})
              </span>
            </div>

            <button
              type="button"
              className="btn btn-sm btn-outline-light d-lg-none d-inline-flex align-items-center gap-1"
              onClick={onToggleMobileCurriculum}
            >
              <FaListUl size={13} aria-hidden="true" />
              <span>Curriculum</span>
            </button>

            <Link
              to="/dashboard/my-courses"
              className="btn btn-sm btn-outline-light d-inline-flex align-items-center gap-1"
            >
              <FaArrowLeft size={12} aria-hidden="true" />
              <span className="d-none d-sm-inline">Back to My Courses</span>
              <span className="d-sm-none">My Courses</span>
            </Link>

            <Link
              to="/dashboard"
              className="btn btn-sm btn-light fw-semibold d-inline-flex align-items-center gap-1"
            >
              <FaSignOutAlt size={12} aria-hidden="true" />
              <span>Exit Course</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="em-learn-top-strip">
        <div
          className={`em-learn-top-strip-fill ${
            progressPercent === 100 ? 'bg-success' : ''
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}

export default LearningHeader;
