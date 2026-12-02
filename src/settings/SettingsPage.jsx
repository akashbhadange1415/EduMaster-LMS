import { useEffect, useState } from 'react';
import { FaBell, FaSlidersH, FaUserCog } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../dashboard/DashboardHeader';
import DashboardSidebar from '../dashboard/DashboardSidebar';
import { useAuth } from '../hooks/useAuth';
import AccountSettings from './AccountSettings';
import LearningPreferences from './LearningPreferences';
import NotificationSettings from './NotificationSettings';
import '../dashboard/DashboardPage.css';
import './SettingsPage.css';

const SETTINGS_TABS = [
  { id: 'account', label: 'Account Settings', icon: FaUserCog },
  { id: 'notifications', label: 'Notification Settings', icon: FaBell },
  { id: 'learning', label: 'Learning Preferences', icon: FaSlidersH },
];

/**
 * Protected Account & Learning Settings page at /dashboard/settings.
 */
function SettingsPage() {
  const { currentUser, logoutUser } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('account');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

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
            <div>
              <h2 className="h4 fw-bold text-dark mb-1">Account &amp; Learning Settings</h2>
              <p className="text-muted small mb-0">
                Manage your demo account password, notification toggles, and video learning defaults.
              </p>
            </div>

            <div className="row g-4 align-items-start">
              <div className="col-lg-3">
                <div className="card em-dash-card p-2">
                  <div className="d-flex flex-column gap-1" role="tablist" aria-label="Settings sections">
                    {SETTINGS_TABS.map((tab) => {
                      const IconComponent = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`btn text-start d-flex align-items-center gap-2 em-settings-tab-btn ${
                            isActive ? 'em-settings-tab-active' : ''
                          }`}
                          onClick={() => setActiveTab(tab.id)}
                        >
                          <IconComponent size={15} aria-hidden="true" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="col-lg-9">
                {activeTab === 'account' && (
                  <AccountSettings key={currentUser?.email || 'account'} />
                )}
                {activeTab === 'notifications' && (
                  <NotificationSettings key={currentUser?.email || 'notif'} />
                )}
                {activeTab === 'learning' && (
                  <LearningPreferences key={currentUser?.email || 'learn'} />
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SettingsPage;
