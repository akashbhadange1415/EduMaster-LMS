import { FaChartBar } from 'react-icons/fa';
import { getCourseLessons, parseDurationToSeconds } from '../data/coursesData';
import { useLearning } from '../hooks/useLearning';

function toLocalDateKey(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * CSS-based 7-day learning hours chart and live course completion summary.
 */
function LearningAnalyticsSection() {
  const { enrolledCourses, allQuizAttempts } = useLearning();

  const dailyBuckets = [];
  const today = new Date();
  for (let offset = 6; offset >= 0; offset -= 1) {
    const dayDate = new Date(today);
    dayDate.setDate(today.getDate() - offset);
    const key = toLocalDateKey(dayDate);
    const label = dayDate.toLocaleDateString('en-US', { weekday: 'short' });
    dailyBuckets.push({ key, day: label, seconds: 0 });
  }

  const bucketMap = new Map(dailyBuckets.map((bucket) => [bucket.key, bucket]));

  enrolledCourses.forEach((entry) => {
    const completedIds = new Set(entry.completedLessons || []);
    if (completedIds.size === 0) return;

    const activityKey = toLocalDateKey(entry.lastAccessedAt || entry.enrolledAt);
    const bucket = activityKey ? bucketMap.get(activityKey) : null;
    if (!bucket) return;

    getCourseLessons(entry.course).forEach((lesson) => {
      if (completedIds.has(lesson.lessonId)) {
        bucket.seconds += parseDurationToSeconds(lesson.duration);
      }
    });
  });

  allQuizAttempts.forEach((attempt) => {
    const attemptKey = toLocalDateKey(attempt.attemptedAt);
    const bucket = attemptKey ? bucketMap.get(attemptKey) : null;
    if (bucket) {
      bucket.seconds += Number(attempt.timeTakenSeconds) || 0;
    }
  });

  const dailyHours = dailyBuckets.map((bucket) => ({
    day: bucket.day,
    hours: Number((bucket.seconds / 3600).toFixed(1)),
  }));

  const weeklyTotalHours = dailyHours
    .reduce((sum, item) => sum + item.hours, 0)
    .toFixed(1);

  const maxHours = Math.max(...dailyHours.map((item) => item.hours), 1);

  const completedCourses = enrolledCourses.filter(
    (item) => item.progressPercent === 100
  ).length;
  const ongoingCourses = enrolledCourses.length - completedCourses;
  const totalCourses = enrolledCourses.length;

  const completedPercent = totalCourses
    ? Math.round((completedCourses / totalCourses) * 100)
    : 0;
  const ongoingPercent = totalCourses ? 100 - completedPercent : 0;

  const averageProgress = totalCourses
    ? Math.round(
        enrolledCourses.reduce((sum, item) => sum + item.progressPercent, 0) /
          totalCourses
      )
    : 0;

  return (
    <section className="card em-dash-card p-4 h-100" aria-label="Learning analytics">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
            <FaChartBar size={16} className="text-primary" aria-hidden="true" />
            <span>Learning Analytics</span>
          </h2>
          <p className="text-muted small mb-0">
            Last 7 days study activity &amp; enrolled course progress summary.
          </p>
        </div>
        <span className="fw-bold text-primary small">
          {weeklyTotalHours}h this week
        </span>
      </div>

      <div className="em-analytics-chart mb-4" role="img" aria-label="Last 7 days learning hours bar chart">
        {dailyHours.map((entry) => {
          const heightPercent = Math.round((entry.hours / maxHours) * 100);
          return (
            <div className="em-analytics-bar-col" key={entry.day}>
              <span className="em-analytics-bar-val">{entry.hours}h</span>
              <div className="em-analytics-bar-track">
                <div
                  className="em-analytics-bar-fill"
                  style={{ height: `${heightPercent}%` }}
                  title={`${entry.day}: ${entry.hours} hours`}
                />
              </div>
              <span className="em-analytics-bar-day">{entry.day}</span>
            </div>
          );
        })}
      </div>

      <div className="border-top pt-3">
        <div className="d-flex justify-content-between align-items-center mb-2 small">
          <span className="fw-semibold text-dark">Course Progress Summary</span>
          <span className="text-muted">Avg. {averageProgress}% complete</span>
        </div>

        <div className="progress em-dash-split-progress mb-3" aria-label="Completed vs ongoing courses">
          <div
            className="progress-bar bg-success"
            style={{ width: `${completedPercent}%` }}
            title={`Completed: ${completedCourses}`}
          />
          <div
            className="progress-bar bg-primary"
            style={{ width: `${ongoingPercent}%` }}
            title={`Ongoing: ${ongoingCourses}`}
          />
        </div>

        <div className="d-flex flex-wrap justify-content-between gap-2 small">
          <span className="d-inline-flex align-items-center gap-2 text-secondary">
            <span className="em-legend-dot bg-success" aria-hidden="true" />
            <span>
              Completed: <strong>{completedCourses}</strong>
            </span>
          </span>
          <span className="d-inline-flex align-items-center gap-2 text-secondary">
            <span className="em-legend-dot bg-primary" aria-hidden="true" />
            <span>
              Ongoing: <strong>{ongoingCourses}</strong>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

export default LearningAnalyticsSection;
