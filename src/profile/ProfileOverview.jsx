import {
  FaAward,
  FaBookOpen,
  FaChartLine,
  FaCheckCircle,
  FaClipboardCheck,
  FaTrophy,
} from 'react-icons/fa';
import { useLearning } from '../hooks/useLearning';
import './ProfileOverview.css';

/**
 * Displays live student learning statistics derived from LearningContext.
 */
function ProfileOverview() {
  const {
    enrolledCourses,
    certificates,
    quizzesAttemptedCount,
    quizzesPassedCount,
  } = useLearning();

  const totalEnrolled = enrolledCourses.length;
  const completedCourses = enrolledCourses.filter(
    (item) => item.progressPercent === 100
  ).length;
  const averageProgress = totalEnrolled
    ? Math.round(
        enrolledCourses.reduce((sum, item) => sum + item.progressPercent, 0) /
          totalEnrolled
      )
    : 0;

  const overviewStats = [
    {
      id: 'enrolled',
      label: 'Total Enrolled Courses',
      value: totalEnrolled,
      icon: FaBookOpen,
      color: '#2563eb',
      bg: '#eff6ff',
    },
    {
      id: 'completed',
      label: 'Completed Courses',
      value: completedCourses,
      icon: FaCheckCircle,
      color: '#059669',
      bg: '#ecfdf5',
    },
    {
      id: 'certificates',
      label: 'Certificates Earned',
      value: certificates.length,
      icon: FaAward,
      color: '#6d28d9',
      bg: '#f5f3ff',
    },
    {
      id: 'quizzes-attempted',
      label: 'Quizzes Attempted',
      value: quizzesAttemptedCount,
      icon: FaClipboardCheck,
      color: '#0284c7',
      bg: '#f0f9ff',
    },
    {
      id: 'quizzes-passed',
      label: 'Quizzes Passed',
      value: quizzesPassedCount,
      icon: FaTrophy,
      color: '#d97706',
      bg: '#fffbeb',
    },
    {
      id: 'progress',
      label: 'Overall Learning Progress',
      value: `${averageProgress}%`,
      icon: FaChartLine,
      color: '#4f46e5',
      bg: '#eef2ff',
    },
  ];

  return (
    <section className="card em-dash-card p-4" aria-label="Account learning overview">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Account Overview</h2>
          <p className="text-muted small mb-0">
            Summary of your course enrollments, assessments, and certificates.
          </p>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 mb-4">
        {overviewStats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <div className="col" key={stat.id}>
              <div className="em-profile-stat-box p-3 d-flex align-items-center gap-3 h-100">
                <span
                  className="em-profile-stat-icon"
                  style={{ backgroundColor: stat.bg, color: stat.color }}
                  aria-hidden="true"
                >
                  <IconComponent size={18} />
                </span>
                <div>
                  <div className="h4 fw-bold text-dark mb-0">{stat.value}</div>
                  <div className="small text-muted">{stat.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 bg-light rounded-3 border">
        <div className="d-flex justify-content-between align-items-center small mb-2">
          <span className="fw-semibold text-dark">Average Course Completion</span>
          <strong className="text-primary">{averageProgress}%</strong>
        </div>
        <div
          className="progress em-profile-progress"
          role="progressbar"
          aria-valuenow={averageProgress}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="Overall learning progress"
        >
          <div
            className={`progress-bar ${averageProgress === 100 ? 'bg-success' : ''}`}
            style={{ width: `${averageProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
}

export default ProfileOverview;
