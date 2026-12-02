import { useEffect } from 'react';
import {
  FaArrowLeft,
  FaDownload,
  FaExclamationTriangle,
  FaLock,
  FaPrint,
  FaTachometerAlt,
} from 'react-icons/fa';
import { Link, useLocation, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useLearning } from '../hooks/useLearning';
import CertificateTemplate from './CertificateTemplate';
import './CertificateDetailsPage.css';

/**
 * Protected Certificate Details & Print/Save-as-PDF page at /certificate/:certificateId.
 */
function CertificateDetailsPage() {
  const { certificateId } = useParams();
  const location = useLocation();
  const { getCertificateById, getCertificateAccessStatus } = useLearning();

  const accessStatus = getCertificateAccessStatus(certificateId);
  const certificate = accessStatus === 'owned' ? getCertificateById(certificateId) : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (certificate && location.state?.autoPrint) {
      const timerId = setTimeout(() => {
        window.print();
      }, 250);
      return () => clearTimeout(timerId);
    }

    return undefined;
  }, [certificateId, certificate, location.state]);

  const handlePrint = () => {
    window.print();
  };

  if (accessStatus === 'forbidden') {
    return (
      <div className="d-flex flex-column min-vh-100 bg-light">
        <Navbar />
        <main className="flex-grow-1 d-flex align-items-center py-5">
          <div className="container">
            <div className="card em-cert-status-card mx-auto text-center p-4 p-md-5">
              <div className="em-cert-denied-icon mx-auto mb-3" aria-hidden="true">
                <FaLock size={28} />
              </div>
              <h1 className="h3 fw-bold text-dark mb-2">Access Denied</h1>
              <p className="text-muted mb-4">
                Certificate <code>{certificateId}</code> belongs to another student account and
                cannot be viewed from this session.
              </p>
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <Link to="/dashboard/certificates" className="btn btn-primary">
                  Back to My Certificates
                </Link>
                <Link to="/dashboard" className="btn btn-outline-secondary">
                  Back to Dashboard
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!certificate) {
    return (
      <div className="d-flex flex-column min-vh-100 bg-light">
        <Navbar />
        <main className="flex-grow-1 d-flex align-items-center py-5">
          <div className="container">
            <div className="card em-cert-status-card mx-auto text-center p-4 p-md-5">
              <div className="em-cert-notfound-icon mx-auto mb-3" aria-hidden="true">
                <FaExclamationTriangle size={28} />
              </div>
              <h1 className="h3 fw-bold text-dark mb-2">Certificate Not Found</h1>
              <p className="text-muted mb-4">
                We could not find a certificate with ID <code>{certificateId}</code>.
              </p>
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <Link to="/dashboard/certificates" className="btn btn-primary">
                  Back to Certificates
                </Link>
                <Link to="/dashboard" className="btn btn-outline-secondary">
                  Back to Dashboard
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100 em-cert-details-bg">
      <div className="no-print">
        <Navbar />
      </div>

      <main className="flex-grow-1 py-4 py-md-5">
        <div className="container">
          <div className="no-print d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
            <div>
              <h1 className="h4 fw-bold text-dark mb-1">
                EduMaster Course Completion Certificate
              </h1>
              <p className="text-muted small mb-0">
                Use <strong>Download Certificate</strong> or <strong>Print Certificate</strong> and
                select &ldquo;Save as PDF&rdquo; for an A4 landscape copy.
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-primary d-inline-flex align-items-center gap-2 fw-semibold"
                onClick={handlePrint}
              >
                <FaDownload size={13} aria-hidden="true" />
                <span>Download Certificate</span>
              </button>

              <button
                type="button"
                className="btn btn-outline-primary d-inline-flex align-items-center gap-2 fw-semibold"
                onClick={handlePrint}
              >
                <FaPrint size={13} aria-hidden="true" />
                <span>Print Certificate</span>
              </button>

              <Link
                to="/dashboard/certificates"
                className="btn btn-outline-secondary d-inline-flex align-items-center gap-2 fw-semibold"
              >
                <FaArrowLeft size={12} aria-hidden="true" />
                <span>Back to Certificates</span>
              </Link>

              <Link
                to="/dashboard"
                className="btn btn-outline-dark d-inline-flex align-items-center gap-2 fw-semibold"
              >
                <FaTachometerAlt size={13} aria-hidden="true" />
                <span>Back to Dashboard</span>
              </Link>
            </div>
          </div>

          <div className="em-cert-print-area">
            <CertificateTemplate certificate={certificate} />
          </div>
        </div>
      </main>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}

export default CertificateDetailsPage;
