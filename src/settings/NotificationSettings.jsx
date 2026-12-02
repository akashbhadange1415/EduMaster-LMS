import { useState } from 'react';
import { FaBell, FaCheckCircle, FaSave } from 'react-icons/fa';
import { useLearning } from '../hooks/useLearning';

const NOTIFICATION_OPTIONS = [
  {
    key: 'courseAnnouncements',
    title: 'Course Announcements',
    description: 'Receive notifications when enrolling in courses or viewing course updates.',
  },
  {
    key: 'learningReminders',
    title: 'Learning Reminders',
    description: 'Receive lesson completion updates and study reminder notifications.',
  },
  {
    key: 'quizResults',
    title: 'Quiz Result Notifications',
    description: 'Get notified in your notification center when a quiz attempt is scored.',
  },
  {
    key: 'certificateAlerts',
    title: 'Certificate Notifications',
    description: 'Get notified when you unlock and generate a completion certificate.',
  },
  {
    key: 'newCourses',
    title: 'New Course Notifications',
    description: 'Stay informed about newly featured EduMaster courses.',
  },
];

/**
 * User-specific notification preference toggles backed by LearningContext.
 */
function NotificationSettings() {
  const { notificationPreferences, updateNotificationPreferences } = useLearning();
  const [prefs, setPrefs] = useState(notificationPreferences);
  const [savedNotice, setSavedNotice] = useState('');

  const handleToggle = (key) => {
    setSavedNotice('');
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    const result = updateNotificationPreferences(prefs);
    if (result.success) {
      setSavedNotice(result.message);
    }
  };

  return (
    <section className="card em-dash-card p-4" aria-label="Notification preferences">
      <div className="pb-3 mb-3 border-bottom">
        <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
          <FaBell size={15} className="text-primary" aria-hidden="true" />
          <span>Notification Preferences</span>
        </h2>
        <p className="text-muted small mb-0">
          Choose which local notifications appear in your EduMaster Notification Center.
        </p>
      </div>

      {savedNotice && (
        <div
          className="alert alert-success d-flex align-items-center gap-2 small py-2 px-3 mb-3"
          role="status"
        >
          <FaCheckCircle size={14} aria-hidden="true" />
          <span>{savedNotice}</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="d-flex flex-column gap-3 mb-4">
          {NOTIFICATION_OPTIONS.map((item) => (
            <div
              key={item.key}
              className="d-flex align-items-center justify-content-between gap-3 p-3 bg-light rounded-3 border"
            >
              <div>
                <label
                  htmlFor={`notif-switch-${item.key}`}
                  className="fw-semibold text-dark small d-block mb-1"
                  style={{ cursor: 'pointer' }}
                >
                  {item.title}
                </label>
                <p className="text-muted small mb-0">{item.description}</p>
              </div>

              <div className="form-check form-switch m-0 flex-shrink-0">
                <input
                  id={`notif-switch-${item.key}`}
                  type="checkbox"
                  role="switch"
                  className="form-check-input em-settings-switch"
                  checked={Boolean(prefs[item.key])}
                  onChange={() => handleToggle(item.key)}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="btn btn-primary fw-semibold d-inline-flex align-items-center gap-2"
        >
          <FaSave size={13} aria-hidden="true" />
          <span>Save Notification Preferences</span>
        </button>
      </form>
    </section>
  );
}

export default NotificationSettings;
