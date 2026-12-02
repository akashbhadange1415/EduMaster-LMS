import { FaAward, FaCheckCircle, FaGraduationCap } from 'react-icons/fa';
import { formatCertificateDate } from './certificateUtils';
import './CertificateTemplate.css';

/**
 * Printable A4 landscape EduMaster Certificate of Completion built in HTML/CSS.
 */
function CertificateTemplate({ certificate }) {
  if (!certificate) return null;

  const completionDate = formatCertificateDate(
    certificate.completedAt || certificate.issuedAt
  );
  const issueDate = formatCertificateDate(certificate.issuedAt);

  return (
    <article
      className="em-cert-sheet"
      aria-label={`Certificate of Completion for ${certificate.studentName}`}
    >
      <div className="em-cert-outer-border">
        <div className="em-cert-inner-border">
          <span className="em-cert-corner em-cert-corner-tl" aria-hidden="true" />
          <span className="em-cert-corner em-cert-corner-tr" aria-hidden="true" />
          <span className="em-cert-corner em-cert-corner-bl" aria-hidden="true" />
          <span className="em-cert-corner em-cert-corner-br" aria-hidden="true" />

          <div className="em-cert-header d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div className="d-inline-flex align-items-center gap-2 em-cert-brand">
              <span className="em-cert-brand-icon" aria-hidden="true">
                <FaGraduationCap size={20} />
              </span>
              <div className="text-start">
                <div className="em-cert-brand-name">EduMaster</div>
                <div className="em-cert-brand-sub">Online Learning Management System</div>
              </div>
            </div>

            <div className="em-cert-id-badge">
              <span>Certificate ID: </span>
              <strong>{certificate.certificateId}</strong>
            </div>
          </div>

          <div className="em-cert-body text-center my-auto py-2">
            <p className="em-cert-eyebrow mb-1">Official Course Completion Certificate</p>
            <h2 className="em-cert-heading mb-3">Certificate of Completion</h2>

            <p className="em-cert-present-text mb-2">
              This certificate is proudly presented to
            </p>

            <div className="em-cert-student-name mb-3">
              {certificate.studentName}
            </div>

            <p className="em-cert-for-text mb-2">
              For successfully completing the course
            </p>

            <h3 className="em-cert-course-title mb-3">
              {certificate.courseTitle}
            </h3>

            <div className="em-cert-metrics d-flex flex-wrap justify-content-center gap-2 gap-md-3 mb-4">
              <span className="em-cert-metric-pill d-inline-flex align-items-center gap-1">
                <FaCheckCircle size={12} aria-hidden="true" />
                <span>
                  {certificate.completedLessons} / {certificate.totalLessons} Lessons Completed
                </span>
              </span>
              <span className="em-cert-metric-pill">
                Completion: <strong>{certificate.completionPercentage}%</strong>
              </span>
              <span className="em-cert-metric-pill">
                Completed on: <strong>{completionDate}</strong>
              </span>
            </div>
          </div>

          <div className="em-cert-footer row align-items-end g-3 pt-3">
            <div className="col-sm-4 text-center">
              <div className="em-cert-sign-line">{certificate.instructorName}</div>
              <div className="em-cert-sign-label">Course Instructor</div>
            </div>

            <div className="col-sm-4 text-center">
              <div className="em-cert-seal mx-auto mb-1" aria-hidden="true">
                <FaAward size={28} />
              </div>
              <div className="em-cert-issue-text">
                Issued on <strong>{issueDate}</strong>
              </div>
            </div>

            <div className="col-sm-4 text-center">
              <div className="em-cert-sign-line">EduMaster Academic Board</div>
              <div className="em-cert-sign-label">Authorized Signature</div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CertificateTemplate;
