import { useEffect, useRef, useState } from 'react';
import {
  FaAward,
  FaBars,
  FaBell,
  FaBookOpen,
  FaCheck,
  FaCheckDouble,
  FaClipboardCheck,
  FaCog,
  FaGraduationCap,
  FaTrashAlt,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLearning } from '../hooks/useLearning';

function getFormattedCurrentDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getInitials(name) {
  const parts = (name || 'Student').trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getNotificationIcon(type) {
  switch (type) {
    case 'enrollment':
      return FaBookOpen;
    case 'lesson':
      return FaGraduationCap;
    case 'quiz':
      return FaClipboardCheck;
    case 'certificate':
      return FaAward;
    default:
      return FaBell;
  }
}

function formatNotificationTimestamp(isoDate) {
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
 * Sticky top dashboard header showing student greeting, live notification center, settings shortcut, and profile avatar.
 */
function DashboardHeader({ studentName, studentEmail, onOpenSidebar }) {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearAllNotifications,
    addDemoReminderNotification,
  } = useLearning();

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifFeedback, setNotifFeedback] = useState('');
  const notificationContainerRef = useRef(null);
  const displayName = currentUser?.fullName || studentName || 'Student';
  const displayEmail = currentUser?.email || studentEmail || '';
  const avatarUrl = currentUser?.avatarUrl || '';
  const currentDateLabel = getFormattedCurrentDate();

  useEffect(() => {
    if (!showNotifications) return undefined;

    const handlePointerDown = (event) => {
      if (
        notificationContainerRef.current &&
        !notificationContainerRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
        setNotifFeedback('');
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowNotifications(false);
        setNotifFeedback('');
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showNotifications]);

  const getDefaultRouteForType = (type) => {
    switch (type) {
      case 'enrollment':
      case 'lesson':
      case 'reminder':
        return '/dashboard/my-courses';
      case 'quiz':
        return '/dashboard';
      case 'certificate':
        return '/dashboard/certificates';
      default:
        return '';
    }
  };

  const handleNotificationItemClick = (notification) => {
    if (!notification.read) {
      markNotificationAsRead(notification.id);
    }
    const targetRoute = notification.actionUrl || getDefaultRouteForType(notification.type);
    if (targetRoute) {
      setShowNotifications(false);
      navigate(targetRoute);
    }
  };

  const handleAddDemoReminder = () => {
    const res = addDemoReminderNotification();
    if (!res.success && res.message) {
      setNotifFeedback(res.message);
      return;
    }
    setNotifFeedback('');
  };

  return (
    <header className="em-dash-header bg-white border-bottom px-3 px-md-4 py-3">
      <div className="d-flex align-items-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-3 min-w-0">
          <button
            type="button"
            className="btn btn-outline-secondary d-lg-none em-dash-menu-btn"
            aria-label="Open dashboard menu"
            onClick={onOpenSidebar}
          >
            <FaBars size={16} aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <h1 className="h5 fw-bold text-dark mb-0 text-truncate">
              Welcome back, {displayName}
            </h1>
            <small className="text-muted d-none d-sm-inline">{currentDateLabel}</small>
          </div>
        </div>

        <div
          ref={notificationContainerRef}
          className="d-flex align-items-center gap-2 gap-sm-3 position-relative"
        >
          <Link
            to="/dashboard/settings"
            className="btn em-dash-bell-btn"
            aria-label="Account Settings"
            title="Account Settings"
          >
            <FaCog size={16} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="btn em-dash-bell-btn position-relative"
            aria-label={`Notifications (${unreadNotificationsCount} unread)`}
            aria-expanded={showNotifications}
            onClick={() => {
              setNotifFeedback('');
              setShowNotifications((prev) => !prev);
            }}
          >
            <FaBell size={16} aria-hidden="true" />
            {unreadNotificationsCount > 0 && (
              <span className="em-dash-bell-badge" aria-hidden="true">
                {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="card em-dash-notif-popover p-3" role="region" aria-label="Notifications">
              <div className="d-flex justify-content-between align-items-center pb-2 mb-2 border-bottom">
                <div className="d-flex align-items-center gap-2">
                  <strong className="small text-dark">Notifications</strong>
                  {unreadNotificationsCount > 0 && (
                    <span className="badge rounded-pill text-bg-primary">
                      {unreadNotificationsCount} new
                    </span>
                  )}
                </div>
                <div className="d-flex align-items-center gap-2">
                  {unreadNotificationsCount > 0 && (
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none d-inline-flex align-items-center gap-1"
                      onClick={markAllNotificationsAsRead}
                    >
                      <FaCheckDouble size={11} aria-hidden="true" />
                      <span>Read all</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-decoration-none text-muted"
                    onClick={() => setShowNotifications(false)}
                  >
                    Close
                  </button>
                </div>
              </div>

              {notifications.length > 0 ? (
                <ul className="list-unstyled d-flex flex-column gap-2 mb-2 em-dash-notif-list">
                  {notifications.map((item) => {
                    const IconComponent = getNotificationIcon(item.type);
                    return (
                      <li
                        key={item.id}
                        className={`em-dash-notif-item p-2 rounded-3 ${
                          item.read ? '' : 'em-dash-notif-unread'
                        }`}
                      >
                        <div className="d-flex align-items-start gap-2">
                          <span className="em-dash-notif-icon mt-1" aria-hidden="true">
                            <IconComponent size={13} />
                          </span>
                          <div className="min-w-0 flex-grow-1">
                            <button
                              type="button"
                              className="btn btn-link p-0 text-start text-decoration-none w-100"
                              onClick={() => handleNotificationItemClick(item)}
                            >
                              <span className="d-flex justify-content-between align-items-center gap-2">
                                <span className="small fw-semibold text-dark text-truncate">
                                  {item.title}
                                </span>
                                {!item.read && (
                                  <span
                                    className="em-dash-notif-dot flex-shrink-0"
                                    title="Unread"
                                  />
                                )}
                              </span>
                              <span className="d-block small text-secondary">{item.message}</span>
                            </button>
                            <div className="d-flex justify-content-between align-items-center mt-1">
                              <small className="text-muted">
                                {formatNotificationTimestamp(item.createdAt)}
                              </small>
                              {!item.read && (
                                <button
                                  type="button"
                                  className="btn btn-link btn-sm p-0 text-decoration-none em-dash-notif-mark"
                                  onClick={() => markNotificationAsRead(item.id)}
                                >
                                  <FaCheck size={10} className="me-1" aria-hidden="true" />
                                  Mark read
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="text-center py-4 px-2">
                  <div className="small fw-semibold text-dark mb-1">All caught up!</div>
                  <p className="small text-muted mb-3">
                    No notifications yet. Course enrollments, lesson completions, quizzes, and
                    certificates appear here.
                  </p>
                  {notifFeedback && (
                    <div className="alert alert-warning py-1 px-2 small mb-2" role="status">
                      {notifFeedback}
                    </div>
                  )}
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={handleAddDemoReminder}
                  >
                    Add Demo Reminder
                  </button>
                </div>
              )}

              <div className="d-flex justify-content-between align-items-center pt-2 border-top small">
                <Link
                  to="/dashboard/settings"
                  className="text-decoration-none fw-semibold"
                  onClick={() => setShowNotifications(false)}
                >
                  Preferences
                </Link>
                {notifications.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-danger text-decoration-none d-inline-flex align-items-center gap-1"
                    onClick={clearAllNotifications}
                  >
                    <FaTrashAlt size={10} aria-hidden="true" />
                    <span>Clear all</span>
                  </button>
                )}
              </div>
            </div>
          )}

          <Link
            to="/dashboard/profile"
            className="d-flex align-items-center gap-2 em-dash-avatar-wrap em-dash-avatar-link text-decoration-none"
            title="View and edit student profile"
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt="" aria-hidden="true" className="em-dash-avatar-img" />
            ) : (
              <span className="em-dash-avatar" aria-hidden="true">
                {getInitials(displayName)}
              </span>
            )}
            <div className="d-none d-sm-block lh-sm">
              <div className="fw-semibold text-dark small">{displayName}</div>
              {displayEmail && (
                <div className="text-muted em-dash-avatar-email">{displayEmail}</div>
              )}
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
