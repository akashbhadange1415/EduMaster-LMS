import { FaBookOpen, FaClock, FaPlay } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { getCourseLessons } from '../data/coursesData';
import { useLearning } from '../hooks/useLearning';

function formatRelativeAccess(isoDate) {
  if (!isoDate) return 'Recently accessed';
  try {
    return `Accessed ${new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(new Date(isoDate))}`;
  } catch {
    return 'Recently accessed';
  }
}

/**
 * Displays recently accessed enrolled courses from LearningContext.
 */
function ContinueLearningSection() {
  const { enrolledCourses, getInitialLessonId } = useLearning();

  const recentCourses = [...enrolledCourses]
    .sort(
      (a, b) =>
        new Date(b.lastAccessedAt || b.enrolledAt) -
        new Date(a.lastAccessedAt || a.enrolledAt)
    )
    .slice(0, 3);

  return (
    <section className="card em-dash-card p-4" aria-label="Continue learning">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Continue Learning</h2>
          <p className="text-muted small mb-0">
            Jump back into your enrolled courses stored in LocalStorage.
          </p>
        </div>
        {enrolledCourses.length > 0 && (
          <Link to="/dashboard/my-courses" className="btn btn-sm btn-outline-primary fw-semibold">
            View All
          </Link>
        )}
      </div>

      {recentCourses.length > 0 ? (
        <div className="row row-cols-1 row-cols-md-3 g-3">
          {recentCourses.map(({ course, lastAccessedAt, enrolledAt, progressPercent }) => {
            const lessons = getCourseLessons(course);
            const activeLessonId = getInitialLessonId(course.id);
            const activeLesson = lessons.find((item) => item.lessonId === activeLessonId);
            const currentModuleLabel =
              progressPercent === 100
                ? 'Course Completed — Review Anytime'
                : activeLesson?.sectionTitle ||
                  course.curriculum?.[0]?.sectionTitle ||
                  'Course Introduction';

            return (
              <div className="col" key={course.id}>
                <article className="card h-100 em-dash-subcard">
                  <div className="em-dash-continue-thumb-wrap">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="em-dash-continue-thumb"
                    />
                  </div>
                  <div className="card-body d-flex flex-column p-3">
                    <p className="text-muted small d-flex align-items-center gap-1 mb-1">
                      <FaClock size={11} aria-hidden="true" />
                      <span>{formatRelativeAccess(lastAccessedAt || enrolledAt)}</span>
                    </p>
                    <h3 className="h6 fw-bold text-dark mb-1 em-dash-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-muted small mb-3">{currentModuleLabel}</p>

                    <div className="mt-auto">
                      <div className="d-flex justify-content-between small mb-1">
                        <span className="text-muted">Progress</span>
                        <strong className="text-dark">{progressPercent}%</strong>
                      </div>
                      <div
                        className="progress em-dash-progress mb-3"
                        role="progressbar"
                        aria-valuenow={progressPercent}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label={`${course.title} progress`}
                      >
                        <div
                          className={`progress-bar ${
                            progressPercent === 100 ? 'bg-success' : ''
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <Link
                        to={`/learn/${course.id}`}
                        className="btn btn-primary btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-2 fw-semibold"
                      >
                        <FaPlay size={10} aria-hidden="true" />
                        <span>Continue Learning</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-4 px-3 bg-light rounded-3 border">
          <FaBookOpen size={24} className="text-primary mb-2" aria-hidden="true" />
          <h3 className="h6 fw-bold text-dark mb-1">No enrolled courses yet</h3>
          <p className="text-muted small mb-3">
            Enroll in any course from the catalog to start tracking your learning here.
          </p>
          <Link to="/courses" className="btn btn-primary btn-sm fw-semibold">
            Explore Courses
          </Link>
        </div>
      )}
    </section>
  );
}

export default ContinueLearningSection;
