import { useEffect, useRef } from 'react';
import {
  FaArrowRight,
  FaAward,
  FaCertificate,
  FaCheckCircle,
  FaClock,
  FaInfinity,
  FaUserTie,
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLearning } from '../hooks/useLearning';
import './FeatureDetailsModal.css';

const MODAL_ICONS = {
  instructors: FaUserTie,
  lifetime: FaInfinity,
  flexible: FaClock,
  certificate: FaCertificate,
};

/**
 * Reusable Bootstrap modal showing feature details and a real navigation CTA.
 */
function FeatureDetailsModal({ feature, onClose }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { certificates, enrolledCourses } = useLearning();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!feature) return undefined;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [feature, onClose]);

  if (!feature) return null;

  const IconComponent = MODAL_ICONS[feature.iconKey] || FaCertificate;

  const handleNavigateCta = () => {
    const targetRoute = feature.ctaTo;
    onClose();
    if (targetRoute) {
      navigate(targetRoute);
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal fade show d-block em-feature-modal-backdrop"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="featureDetailsModalTitle"
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        className="modal-dialog modal-dialog-centered modal-dialog-scrollable"
      >
        <div className="modal-content em-feature-modal-content">
          <div className="modal-header em-feature-modal-header pb-3">
            <div className="d-flex align-items-center gap-3 pe-2">
              <span
                className="em-feature-modal-icon"
                aria-hidden="true"
                style={{
                  backgroundColor: feature.bgTint,
                  color: feature.accentColor,
                }}
              >
                <IconComponent size={22} />
              </span>
              <div>
                <span
                  className="em-feature-modal-eyebrow d-block"
                  style={{ color: feature.accentColor }}
                >
                  {feature.title}
                </span>
                <h2 id="featureDetailsModalTitle" className="modal-title h5 fw-bold text-dark mb-0">
                  {feature.modalTitle}
                </h2>
              </div>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="btn-close"
              aria-label="Close modal"
              onClick={onClose}
            />
          </div>

          <div className="modal-body pt-2">
            <p className="text-secondary mb-3 em-feature-modal-desc">
              {feature.modalDescription}
            </p>

            <div className="em-feature-modal-list-box p-3 rounded-3">
              <h3 className="h6 fw-bold text-dark mb-3">Key Highlights</h3>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                {feature.highlights?.map((point) => (
                  <li key={point} className="d-flex align-items-start gap-2 small text-dark">
                    <FaCheckCircle
                      size={14}
                      className="text-primary mt-1 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {feature.id === 'certificates' && isAuthenticated && (
              <div className="alert alert-light border d-flex align-items-center gap-2 small mt-3 mb-0 py-2 px-3">
                <FaAward size={15} className="text-primary flex-shrink-0" aria-hidden="true" />
                <span>
                  {certificates.length > 0
                    ? `You currently have ${certificates.length} earned ${
                        certificates.length === 1 ? 'certificate' : 'certificates'
                      } in your account.`
                    : 'Complete all lessons and pass at least one course quiz to earn your first certificate.'}
                </span>
              </div>
            )}

            {feature.id === 'lifetime-access' && isAuthenticated && (
              <div className="alert alert-light border d-flex align-items-center gap-2 small mt-3 mb-0 py-2 px-3">
                <FaInfinity size={15} className="text-primary flex-shrink-0" aria-hidden="true" />
                <span>
                  {enrolledCourses.length > 0
                    ? `You have ${enrolledCourses.length} enrolled ${
                        enrolledCourses.length === 1 ? 'course' : 'courses'
                      } ready anytime in My Courses.`
                    : 'Enroll in any course from the catalog to unlock unlimited review access.'}
                </span>
              </div>
            )}
          </div>

          <div className="modal-footer border-top em-feature-modal-footer d-flex flex-wrap justify-content-between gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary fw-semibold"
              onClick={onClose}
            >
              Close
            </button>

            {feature.ctaTo && (
              <button
                type="button"
                className="btn btn-primary fw-semibold d-inline-flex align-items-center gap-2"
                onClick={handleNavigateCta}
              >
                <span>{feature.ctaLabel}</span>
                <FaArrowRight size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureDetailsModal;
