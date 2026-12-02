import { FaAward, FaCalendarAlt, FaEye, FaPrint, FaUserGraduate } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import { formatCertificateDate } from './certificateUtils';
import './CertificateCard.css';

/**
 * Reusable card displaying an earned certificate summary with view and print actions.
 */
function CertificateCard({ certificate }) {
  const course = coursesData.find((item) => item.id === certificate.courseId);
  const thumbnail = course?.image || '/images/course-web-dev.jpg';

  return (
    <article className="card h-100 em-cert-card overflow-hidden">
      <div className="em-cert-card-thumb-wrap">
        <img
          src={thumbnail}
          alt={certificate.courseTitle}
          className="em-cert-card-thumb"
        />
        <span className="em-cert-card-badge d-inline-flex align-items-center gap-1">
          <FaAward size={12} aria-hidden="true" />
          <span>Verified</span>
        </span>
      </div>

      <div className="card-body d-flex flex-column p-4">
        <span className="em-cert-card-id mb-2">{certificate.certificateId}</span>

        <h3 className="h5 fw-bold text-dark mb-2 em-cert-clamp-2">
          {certificate.courseTitle}
        </h3>

        <p className="text-muted small d-flex align-items-center gap-2 mb-1">
          <FaUserGraduate size={13} className="text-primary" aria-hidden="true" />
          <span>{certificate.studentName}</span>
        </p>

        <p className="text-muted small d-flex align-items-center gap-2 mb-3">
          <FaCalendarAlt size={12} className="text-primary" aria-hidden="true" />
          <span>Issued {formatCertificateDate(certificate.issuedAt)}</span>
        </p>

        <div className="mt-auto d-flex flex-wrap gap-2 pt-3 border-top">
          <Link
            to={`/certificate/${certificate.certificateId}`}
            className="btn btn-primary btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2 fw-semibold"
          >
            <FaEye size={13} aria-hidden="true" />
            <span>View Certificate</span>
          </Link>

          <Link
            to={`/certificate/${certificate.certificateId}`}
            state={{ autoPrint: true }}
            className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center justify-content-center gap-1 fw-semibold"
          >
            <FaPrint size={12} aria-hidden="true" />
            <span>Download / Print</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CertificateCard;
