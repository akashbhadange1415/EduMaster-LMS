import { useEffect, useState } from 'react';
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaEdit,
  FaEnvelope,
  FaPhoneAlt,
  FaUserGraduate,
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../dashboard/DashboardHeader';
import DashboardSidebar from '../dashboard/DashboardSidebar';
import { useAuth } from '../hooks/useAuth';
import ProfileForm from './ProfileForm';
import ProfileOverview from './ProfileOverview';
import '../dashboard/DashboardPage.css';
import './ProfilePage.css';

function getInitials(name) {
  const parts = (name || 'Student').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatCreatedDate(isoDate) {
  if (!isoDate) return 'Demo Account';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return 'Demo Account';
  }
}

/**
 * Protected Student Profile page at /dashboard/profile.
 */
function ProfilePage() {
  const { currentUser, updateUserProfile, logoutUser } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSaveProfile = (updates) => {
    const result = updateUserProfile(updates);
    if (result.success) {
      setStatusMessage(result.message);
      setIsEditing(false);
    }
    return result;
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login', { replace: true });
  };

  return (
    <div className="em-dash-shell d-flex min-vh-100">
      <DashboardSidebar
        onLogout={handleLogout}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      <div className="em-dash-content flex-grow-1 d-flex flex-column min-w-0">
        <DashboardHeader
          studentName={currentUser?.fullName}
          studentEmail={currentUser?.email}
          onOpenSidebar={() => setIsMobileSidebarOpen(true)}
        />

        <main className="flex-grow-1 p-3 p-md-4">
          <div className="container-fluid px-0 d-flex flex-column gap-4">
            {statusMessage && (
              <div
                className="alert alert-success d-flex align-items-center justify-content-between gap-2 small mb-0"
                role="status"
              >
                <span className="d-inline-flex align-items-center gap-2">
                  <FaCheckCircle size={15} aria-hidden="true" />
                  <span>{statusMessage}</span>
                </span>
                <button
                  type="button"
                  className="btn-close position-static p-1"
                  aria-label="Close message"
                  onClick={() => setStatusMessage('')}
                />
              </div>
            )}

            <section className="card em-dash-card p-4" aria-label="Student profile card">
              <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
                <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-3 gap-md-4">
                  {currentUser?.avatarUrl ? (
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.fullName}
                      className="em-profile-avatar-img"
                    />
                  ) : (
                    <span className="em-profile-avatar-initials" aria-hidden="true">
                      {getInitials(currentUser?.fullName)}
                    </span>
                  )}

                  <div>
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                      <h2 className="h4 fw-bold text-dark mb-0">
                        {currentUser?.fullName || 'Student'}
                      </h2>
                      <span className="em-profile-role-badge d-inline-flex align-items-center gap-1">
                        <FaUserGraduate size={11} aria-hidden="true" />
                        <span>{currentUser?.role || 'Student'}</span>
                      </span>
                    </div>

                    <div className="d-flex flex-wrap gap-3 small text-muted mt-2">
                      <span className="d-inline-flex align-items-center gap-1 text-break">
                        <FaEnvelope size={12} className="text-primary flex-shrink-0" aria-hidden="true" />
                        <span>{currentUser?.email}</span>
                      </span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <FaPhoneAlt size={12} className="text-primary" aria-hidden="true" />
                        <span>{currentUser?.phone || 'Not provided'}</span>
                      </span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <FaCalendarAlt size={12} className="text-primary" aria-hidden="true" />
                        <span>Joined {formatCreatedDate(currentUser?.createdAt)}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    className="btn btn-primary fw-semibold d-inline-flex align-items-center gap-2 align-self-start align-self-md-center flex-shrink-0"
                    onClick={() => {
                      setStatusMessage('');
                      setIsEditing(true);
                    }}
                  >
                    <FaEdit size={14} aria-hidden="true" />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>
            </section>

            {isEditing && (
              <ProfileForm
                user={currentUser}
                onSave={handleSaveProfile}
                onCancel={() => setIsEditing(false)}
              />
            )}

            <ProfileOverview />
          </div>
        </main>
      </div>
    </div>
  );
}

export default ProfilePage;
