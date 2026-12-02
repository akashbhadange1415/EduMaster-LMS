import { FaChalkboardTeacher, FaPlayCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { getCourseLessons } from '../data/coursesData';
import { useLearning } from '../hooks/useLearning';

/**
 * Displays progress across enrolled courses from LearningContext.
 */
function LearningProgressSection() {
  const { enrolledCourses, getInitialLessonId } = useLearning();

  return (
    <section className="card em-dash-card p-4" aria-label="Learning progress">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Learning Progress</h2>
          <p className="text-muted small mb-0">
            Track completion across your enrolled courses.
          </p>
        </div>
        <span className="badge text-bg-light border text-secondary">
          {enrolledCourses.length}{' '}
          {enrolledCourses.length === 1 ? 'Course' : 'Courses'}
        </span>
      </div>

      {enrolledCourses.length > 0 ? (
        <div className="d-flex flex-column gap-3">
          {enrolledCourses.map(
            ({
              course,
              progressPercent,
              completedLessonsCount,
              totalLessonsCount,
              completedLectures,
            }) => {
              const shownCompleted = totalLessonsCount
                ? completedLessonsCount
                : completedLectures;
              const shownTotal = totalLessonsCount || course.lectures;
              const lessons = getCourseLessons(course);
              const nextLessonId = getInitialLessonId(course.id);
              const nextLesson = lessons.find((item) => item.lessonId === nextLessonId);
              const progressNote =
                progressPercent === 100
                  ? 'Status: Course Completed — Review Lessons'
                  : `Next: ${
                      nextLesson?.title ||
                      course.curriculum?.[0]?.sectionTitle ||
                      'Start Next Lesson'
                    }`;

              return (
                <article
                  key={course.id}
                  className="em-dash-progress-row p-3 d-flex flex-column flex-md-row align-items-md-center gap-3"
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="em-dash-progress-thumb"
                  />

                  <div className="flex-grow-1 min-w-0">
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
                      <h3 className="h6 fw-bold text-dark mb-0">{course.title}</h3>
                      <span className="fw-bold small text-primary">
                        {progressPercent}% Complete
                      </span>
                    </div>

                    <p className="text-muted small d-flex align-items-center gap-2 mb-2">
                      <FaChalkboardTeacher size={13} aria-hidden="true" />
                      <span>{course.instructor}</span>
                      <span>&bull;</span>
                      <span>
                        {shownCompleted} / {shownTotal} lessons
                      </span>
                    </p>

                    <div
                      className="progress em-dash-progress mb-1"
                      role="progressbar"
                      aria-valuenow={progressPercent}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-label={`${course.title} completion`}
                    >
                      <div
                        className={`progress-bar ${
                          progressPercent === 100 ? 'bg-success' : ''
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <small className="text-muted">{progressNote}</small>
                  </div>

                  <div className="flex-shrink-0 d-flex gap-2">
                    <Link
                      to={`/learn/${course.id}`}
                      className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-2 fw-semibold"
                    >
                      <FaPlayCircle size={13} aria-hidden="true" />
                      <span>Continue Learning</span>
                    </Link>
                  </div>
                </article>
              );
            }
          )}
        </div>
      ) : (
        <div className="text-center py-4 px-3 bg-light rounded-3 border">
          <p className="text-muted small mb-3">
            You have no active course enrollments yet. Browse courses and click Enroll Now to get
            started.
          </p>
          <Link to="/courses" className="btn btn-outline-primary btn-sm fw-semibold">
            Browse Courses
          </Link>
        </div>
      )}
    </section>
  );
}

export default LearningProgressSection;
