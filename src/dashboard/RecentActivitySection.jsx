import {
  FaAward,
  FaBookOpen,
  FaCheckCircle,
  FaClipboardCheck,
  FaHistory,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLearning } from '../hooks/useLearning';

const ACTIVITY_META = {
  lesson: { icon: FaCheckCircle, color: '#059669', bg: '#ecfdf5' },
  quiz: { icon: FaClipboardCheck, color: '#7c3aed', bg: '#f5f3ff' },
  certificate: { icon: FaAward, color: '#d97706', bg: '#fffbeb' },
  enrollment: { icon: FaBookOpen, color: '#2563eb', bg: '#eff6ff' },
  reminder: { icon: FaHistory, color: '#0284c7', bg: '#f0f9ff' },
};

function formatActivityTime(isoDate) {
  if (!isoDate) return 'Recently';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Recently';
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Displays a live timeline list of the student's recent learning milestones from LearningContext.
 */
function RecentActivitySection() {
  const { notifications, enrolledCourses, allQuizAttempts, certificates } = useLearning();

  let activities = [];

  if (notifications.length > 0) {
    activities = notifications.slice(0, 5).map((item) => ({
      id: item.id,
      type: item.type || 'lesson',
      title: item.title,
      description: item.message,
      timestamp: item.createdAt,
    }));
  } else {
    const derived = [
      ...certificates.map((cert) => ({
        id: `cert-${cert.certificateId}`,
        type: 'certificate',
        title: 'Earned a certificate',
        description: `Certificate ${cert.certificateId} issued for "${cert.courseTitle}".`,
        timestamp: cert.issuedAt,
      })),
      ...allQuizAttempts.map((attempt, index) => ({
        id: `quiz-${attempt.quizId}-${attempt.attemptedAt || index}`,
        type: 'quiz',
        title: attempt.status === 'passed' ? 'Passed a quiz' : 'Completed a quiz',
        description: `Scored ${attempt.percentage}% on "${attempt.quiz?.title || attempt.quizId}".`,
        timestamp: attempt.attemptedAt,
      })),
      ...enrolledCourses.map((entry) => ({
        id: `enroll-${entry.course.id}`,
        type: entry.progressPercent === 100 ? 'lesson' : 'enrollment',
        title:
          entry.progressPercent === 100
            ? 'Completed a course'
            : entry.completedLessonsCount > 0
              ? 'Progressed in course'
              : 'Enrolled in course',
        description:
          entry.completedLessonsCount > 0
            ? `${entry.completedLessonsCount}/${entry.totalLessonsCount} lessons completed in "${entry.course.title}".`
            : `Started "${entry.course.title}".`,
        timestamp: entry.lastAccessedAt || entry.enrolledAt,
      })),
    ];

    activities = derived
      .sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0))
      .slice(0, 5);
  }

  return (
    <section className="card em-dash-card p-4 h-100" aria-label="Recent learning activity">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Recent Activity</h2>
          <p className="text-muted small mb-0">
            Latest milestones across your courses, quizzes, and certificates.
          </p>
        </div>
      </div>

      {activities.length > 0 ? (
        <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
          {activities.map((activity) => {
            const meta = ACTIVITY_META[activity.type] || ACTIVITY_META.lesson;
            const IconComponent = meta.icon;

            return (
              <li
                key={activity.id}
                className="d-flex align-items-start gap-3 pb-3 em-activity-item"
              >
                <span
                  className="em-activity-icon"
                  style={{ backgroundColor: meta.bg, color: meta.color }}
                  aria-hidden="true"
                >
                  <IconComponent size={16} />
                </span>

                <div className="flex-grow-1 min-w-0">
                  <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-1">
                    <h3 className="h6 fw-bold text-dark mb-1">{activity.title}</h3>
                    <small className="text-muted">
                      {formatActivityTime(activity.timestamp)}
                    </small>
                  </div>
                  <p className="text-muted small mb-0">{activity.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="text-center py-4 px-3 bg-light rounded-3 border">
          <FaHistory size={22} className="text-primary mb-2" aria-hidden="true" />
          <h3 className="h6 fw-bold text-dark mb-1">No recent learning activity yet</h3>
          <p className="text-muted small mb-3">
            Enroll in a course, complete a lesson, or take a quiz to build your timeline.
          </p>
          <Link to="/courses" className="btn btn-outline-primary btn-sm fw-semibold">
            Explore Courses
          </Link>
        </div>
      )}
    </section>
  );
}

export default RecentActivitySection;
