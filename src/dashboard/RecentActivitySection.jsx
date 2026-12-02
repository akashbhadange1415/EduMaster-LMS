import {
  FaAward,
  FaBookOpen,
  FaCheckCircle,
  FaClipboardCheck,
  FaPlayCircle,
} from 'react-icons/fa';
import { recentActivitiesData } from './dashboardData';

const ACTIVITY_META = {
  video: { icon: FaPlayCircle, color: '#2563eb', bg: '#eff6ff' },
  lesson: { icon: FaCheckCircle, color: '#059669', bg: '#ecfdf5' },
  quiz: { icon: FaClipboardCheck, color: '#7c3aed', bg: '#f5f3ff' },
  certificate: { icon: FaAward, color: '#d97706', bg: '#fffbeb' },
  started: { icon: FaBookOpen, color: '#0284c7', bg: '#f0f9ff' },
};

/**
 * Displays a timeline list of recent sample student learning activities.
 */
function RecentActivitySection() {
  return (
    <section className="card em-dash-card p-4 h-100" aria-label="Recent learning activity">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Recent Activity</h2>
          <p className="text-muted small mb-0">
            Latest sample milestones across your learning timeline.
          </p>
        </div>
      </div>

      <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
        {recentActivitiesData.map((activity) => {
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

              <div className="flex-grow-1">
                <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-1">
                  <h3 className="h6 fw-bold text-dark mb-1">{activity.title}</h3>
                  <small className="text-muted">{activity.timestamp}</small>
                </div>
                <p className="text-muted small mb-0">{activity.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default RecentActivitySection;
