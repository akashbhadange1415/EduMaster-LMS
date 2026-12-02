import { useEffect, useState } from 'react';
import { FaAward, FaBookOpen, FaSearch, FaSortAmountDown, FaTimes } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import DashboardHeader from '../dashboard/DashboardHeader';
import DashboardSidebar from '../dashboard/DashboardSidebar';
import { useAuth } from '../hooks/useAuth';
import { useLearning } from '../hooks/useLearning';
import CertificateCard from './CertificateCard';
import '../dashboard/DashboardPage.css';
import './CertificatesPage.css';

/**
 * Protected My Certificates page at /dashboard/certificates.
 */
function CertificatesPage() {
  const { currentUser, logoutUser } = useAuth();
  const { certificates } = useLearning();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCertificates = certificates
    .filter((cert) => {
      if (!normalizedQuery) return true;
      return (
        cert.courseTitle.toLowerCase().includes(normalizedQuery) ||
        cert.certificateId.toLowerCase().includes(normalizedQuery)
      );
    })
    .sort((a, b) => {
      const timeA = new Date(a.issuedAt).getTime();
      const timeB = new Date(b.issuedAt).getTime();
      return sortOrder === 'oldest' ? timeA - timeB : timeB - timeA;
    });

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
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div>
                <h2 className="h4 fw-bold text-dark mb-1">My Certificates</h2>
                <p className="text-muted small mb-0">
                  View, download, or print your earned EduMaster completion certificates.
                </p>
              </div>
              <div className="em-cert-count-pill d-inline-flex align-items-center gap-2 align-self-start align-self-md-center">
                <FaAward size={16} aria-hidden="true" />
                <span>
                  <strong>{certificates.length}</strong>{' '}
                  {certificates.length === 1 ? 'Certificate Earned' : 'Certificates Earned'}
                </span>
              </div>
            </div>

            {certificates.length > 0 && (
              <div className="card em-dash-card p-3">
                <div className="row g-3 align-items-center">
                  <div className="col-md-7">
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted" aria-hidden="true">
                        <FaSearch size={13} />
                      </span>
                      <input
                        type="text"
                        className="form-control border-start-0"
                        placeholder="Search certificates by course name or ID..."
                        aria-label="Search certificates by course name"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          aria-label="Clear certificate search"
                          onClick={() => setSearchQuery('')}
                        >
                          <FaTimes size={12} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="col-md-5 d-flex justify-content-md-end align-items-center gap-2">
                    <label
                      htmlFor="certSortSelect"
                      className="small fw-semibold text-dark d-inline-flex align-items-center gap-1 text-nowrap mb-0"
                    >
                      <FaSortAmountDown size={13} aria-hidden="true" />
                      <span>Sort by:</span>
                    </label>
                    <select
                      id="certSortSelect"
                      className="form-select form-select-sm em-cert-sort-select"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {filteredCertificates.length > 0 ? (
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                {filteredCertificates.map((cert) => (
                  <div className="col" key={cert.certificateId}>
                    <CertificateCard certificate={cert} />
                  </div>
                ))}
              </div>
            ) : certificates.length > 0 ? (
              <div className="card em-dash-card text-center p-5">
                <h3 className="h5 fw-bold text-dark mb-2">No matching certificates</h3>
                <p className="text-muted small mb-3">
                  Try clearing your search query to view all earned certificates.
                </p>
                <div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setSearchQuery('')}
                  >
                    Clear Search
                  </button>
                </div>
              </div>
            ) : (
              <div className="card em-dash-card text-center p-5">
                <div className="em-cert-empty-icon mx-auto mb-3" aria-hidden="true">
                  <FaAward size={28} />
                </div>
                <h3 className="h5 fw-bold text-dark mb-2">No certificates earned yet</h3>
                <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '480px' }}>
                  Complete all lessons in an enrolled course and pass at least one course quiz to
                  unlock and generate your official EduMaster Certificate of Completion.
                </p>
                <div>
                  <Link
                    to="/dashboard/my-courses"
                    className="btn btn-primary d-inline-flex align-items-center gap-2"
                  >
                    <FaBookOpen size={14} aria-hidden="true" />
                    <span>Go to My Courses</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default CertificatesPage;
