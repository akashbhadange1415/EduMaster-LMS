import { FaAward, FaCalendarAlt, FaEye } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { formatCertificateDate } from '../certificates/certificateUtils';
import { useLearning } from '../hooks/useLearning';

/**
 * Displays recently issued EduMaster completion certificates on the dashboard.
 */
function RecentCertificatesSection() {
  const { certificates } = useLearning();
  const recentCertificates = certificates.slice(0, 4);

  return (
    <section className="card em-dash-card p-4" aria-label="Recent certificates">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
            <FaAward size={17} className="text-primary" aria-hidden="true" />
            <span>Recent Certificates</span>
          </h2>
          <p className="text-muted small mb-0">
            Certificates earned from completed courses and passed quizzes.
          </p>
        </div>

        <Link
          to="/dashboard/certificates"
          className="btn btn-sm btn-outline-primary fw-semibold"
        >
          View All Certificates ({certificates.length})
        </Link>
      </div>

      {recentCertificates.length > 0 ? (
        <div className="d-flex flex-column gap-3">
          {recentCertificates.map((cert) => (
            <article
              key={cert.certificateId}
              className="em-dash-progress-row p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
            >
              <div>
                <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                  <h3 className="h6 fw-bold text-dark mb-0">{cert.courseTitle}</h3>
                  <span className="badge text-bg-light border text-dark">
                    {cert.certificateId}
                  </span>
                </div>
                <p className="text-muted small mb-0 d-inline-flex align-items-center gap-2">
                  <FaCalendarAlt size={12} className="text-primary" aria-hidden="true" />
                  <span>Issued on {formatCertificateDate(cert.issuedAt)}</span>
                </p>
              </div>

              <Link
                to={`/certificate/${cert.certificateId}`}
                className="btn btn-primary btn-sm fw-semibold d-inline-flex align-items-center gap-2 flex-shrink-0"
              >
                <FaEye size={13} aria-hidden="true" />
                <span>View Certificate</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-4 px-3 bg-light rounded-3 border">
          <p className="text-muted small mb-3">
            No certificates earned yet. Complete all lessons in an enrolled course and pass a quiz
            to generate your first certificate.
          </p>
          <Link to="/dashboard/my-courses" className="btn btn-outline-primary btn-sm fw-semibold">
            Go to My Courses
          </Link>
        </div>
      )}
    </section>
  );
}

export default RecentCertificatesSection;
