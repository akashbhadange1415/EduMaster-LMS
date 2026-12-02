import {
  FaAward,
  FaBookOpen,
  FaCheckCircle,
  FaClipboardCheck,
  FaClock,
  FaTrophy,
} from 'react-icons/fa';
import { getCourseLessons, parseDurationToSeconds } from '../data/coursesData';
import { useLearning } from '../hooks/useLearning';
import { dashboardStatsData } from './dashboardData';

const STAT_ICONS = {
  enrolled: FaBookOpen,
  completed: FaCheckCircle,
  hours: FaClock,
  certificates: FaAward,
  quizzesAttempted: FaClipboardCheck,
  quizzesPassed: FaTrophy,
};

/**
 * Displays live student overview statistics cards computed from LearningContext.
 */
function DashboardStatsGrid() {
  const {
    enrolledCourses,
    certificates,
    allQuizAttempts,
    quizzesAttemptedCount,
    quizzesPassedCount,
  } = useLearning();

  const enrolledCount = enrolledCourses.length;
  const completedCount = enrolledCourses.filter(
    (item) => item.progressPercent === 100
  ).length;
  const certificatesCount = certificates.length;

  let completedLessonsTotal = 0;
  let lessonSecondsTotal = 0;
  enrolledCourses.forEach((entry) => {
    const completedIds = new Set(entry.completedLessons || []);
    completedLessonsTotal += completedIds.size;
    getCourseLessons(entry.course).forEach((lesson) => {
      if (completedIds.has(lesson.lessonId)) {
        lessonSecondsTotal += parseDurationToSeconds(lesson.duration);
      }
    });
  });

  const quizSecondsTotal = allQuizAttempts.reduce(
    (sum, attempt) => sum + (Number(attempt.timeTakenSeconds) || 0),
    0
  );
  const totalLearningHours = ((lessonSecondsTotal + quizSecondsTotal) / 3600).toFixed(1);

  const baseStats = dashboardStatsData.map((stat) => {
    if (stat.id === 'enrolled-courses') {
      return {
        ...stat,
        value: String(enrolledCount),
        description:
          enrolledCount === 1
            ? '1 course in My Courses'
            : `${enrolledCount} courses in My Courses`,
      };
    }
    if (stat.id === 'completed-courses') {
      return {
        ...stat,
        value: String(completedCount),
        description:
          completedCount === 1
            ? '1 enrolled course completed'
            : `${completedCount} enrolled courses completed`,
      };
    }
    if (stat.id === 'learning-hours') {
      return {
        ...stat,
        value: `${totalLearningHours}h`,
        description:
          completedLessonsTotal + allQuizAttempts.length > 0
            ? `${completedLessonsTotal} ${completedLessonsTotal === 1 ? 'lesson' : 'lessons'} & ${allQuizAttempts.length} quiz ${allQuizAttempts.length === 1 ? 'attempt' : 'attempts'}`
            : 'Complete lessons or quizzes to log time',
      };
    }
    if (stat.id === 'certificates-earned') {
      return {
        ...stat,
        value: String(certificatesCount),
        description:
          certificatesCount === 1
            ? '1 completion certificate earned'
            : `${certificatesCount} completion certificates earned`,
      };
    }
    return stat;
  });

  const quizStats = [
    {
      id: 'quizzes-attempted',
      title: 'Quizzes Attempted',
      value: String(quizzesAttemptedCount),
      description:
        quizzesAttemptedCount === 1
          ? '1 unique quiz attempted'
          : `${quizzesAttemptedCount} unique quizzes attempted`,
      iconKey: 'quizzesAttempted',
      accentColor: '#2563eb',
      bgTint: '#eff6ff',
    },
    {
      id: 'quizzes-passed',
      title: 'Quizzes Passed',
      value: String(quizzesPassedCount),
      description:
        quizzesPassedCount === 1
          ? '1 quiz passed successfully'
          : `${quizzesPassedCount} quizzes passed`,
      iconKey: 'quizzesPassed',
      accentColor: '#059669',
      bgTint: '#ecfdf5',
    },
  ];

  const allStats = [...baseStats, ...quizStats];

  return (
    <section aria-label="Dashboard statistics">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 g-md-4">
        {allStats.map((stat) => {
          const IconComponent = STAT_ICONS[stat.iconKey] || FaBookOpen;

          return (
            <div className="col" key={stat.id}>
              <div className="card h-100 em-dash-card p-3 p-md-4">
                <div className="d-flex align-items-start justify-content-between gap-3">
                  <div>
                    <p className="text-muted small fw-semibold mb-1">{stat.title}</p>
                    <h2 className="h3 fw-bold text-dark mb-1">{stat.value}</h2>
                    <p className="text-muted mb-0 em-dash-stat-desc">
                      {stat.description}
                    </p>
                  </div>
                  <span
                    className="em-dash-stat-icon"
                    style={{
                      backgroundColor: stat.bgTint,
                      color: stat.accentColor,
                    }}
                    aria-hidden="true"
                  >
                    <IconComponent size={20} />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default DashboardStatsGrid;
