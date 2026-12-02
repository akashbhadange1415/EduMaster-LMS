import { useEffect, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ContinueLearningSection from './ContinueLearningSection';
import DashboardHeader from './DashboardHeader';
import DashboardSidebar from './DashboardSidebar';
import DashboardStatsGrid from './DashboardStatsGrid';
import LearningAnalyticsSection from './LearningAnalyticsSection';
import LearningProgressSection from './LearningProgressSection';
import RecentActivitySection from './RecentActivitySection';
import RecentCertificatesSection from './RecentCertificatesSection';
import RecentQuizResultsSection from './RecentQuizResultsSection';
import './DashboardPage.css';

/**
 * Authenticated Student Dashboard page at /dashboard.
 */
function DashboardPage() {
  const { currentUser, logoutUser } = useAuth();
  const navigate = useNavigate();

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
            <div
              className="alert alert-light border d-flex align-items-start gap-2 small mb-0"
              role="note"
            >
              <FaInfoCircle size={15} className="text-primary mt-1 flex-shrink-0" aria-hidden="true" />
              <span>
                <strong>Frontend Demo Mode:</strong> Your enrollments, lesson completion, quiz
                results, certificates, profile updates, and notification preferences are stored
                locally in your browser via LocalStorage. Learning Hours, weekly hours, and the
                recent activity feed display illustrative frontend demo metrics.
              </span>
            </div>

            <DashboardStatsGrid />

            <ContinueLearningSection />

            <div className="row g-4 align-items-stretch">
              <div className="col-lg-6">
                <LearningAnalyticsSection />
              </div>
              <div className="col-lg-6">
                <RecentActivitySection />
              </div>
            </div>

            <LearningProgressSection />

            <RecentQuizResultsSection />

            <RecentCertificatesSection />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;
