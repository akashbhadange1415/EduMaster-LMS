import { useState } from 'react';
import {
  FaCheckCircle,
  FaEdit,
  FaExclamationCircle,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaUserShield,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { validatePasswordStrength } from '../utils/authValidation';

/**
 * Displays student account summary and demo password change form.
 */
function AccountSettings() {
  const { currentUser, changePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showFields, setShowFields] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleVisibility = (field) => {
    setShowFields((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const nextErrors = {};
    if (!currentPassword) {
      nextErrors.currentPassword = 'Current password is required.';
    }

    const strengthError = validatePasswordStrength(newPassword);
    if (strengthError) {
      nextErrors.newPassword = strengthError;
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your new password.';
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = 'New passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    const result = await changePassword({ currentPassword, newPassword });
    setIsSubmitting(false);

    if (!result.success) {
      setFormError(result.message);
      return;
    }

    setSuccessMessage(result.message);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setErrors({});
  };

  return (
    <div className="d-flex flex-column gap-4">
      <section className="card em-dash-card p-4" aria-label="Account details">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-3 mb-3 border-bottom">
          <div>
            <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
              <FaUserShield size={16} className="text-primary" aria-hidden="true" />
              <span>Account Information</span>
            </h2>
            <p className="text-muted small mb-0">
              Your registered student details and account status.
            </p>
          </div>

          <Link
            to="/dashboard/profile"
            className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1 fw-semibold"
          >
            <FaEdit size={12} aria-hidden="true" />
            <span>Edit Profile</span>
          </Link>
        </div>

        <div className="row g-3 small">
          <div className="col-sm-6">
            <div className="p-3 bg-light rounded-3 border h-100">
              <div className="text-muted mb-1">Full Name</div>
              <div className="fw-bold text-dark">{currentUser?.fullName || 'Student'}</div>
            </div>
          </div>
          <div className="col-sm-6">
            <div className="p-3 bg-light rounded-3 border h-100">
              <div className="text-muted mb-1">Email Address</div>
              <div className="fw-bold text-dark text-break">{currentUser?.email}</div>
            </div>
          </div>
          <div className="col-sm-6">
            <div className="p-3 bg-light rounded-3 border h-100">
              <div className="text-muted mb-1">Phone Number</div>
              <div className="fw-bold text-dark">{currentUser?.phone || 'Not provided'}</div>
            </div>
          </div>
          <div className="col-sm-6">
            <div className="p-3 bg-light rounded-3 border h-100">
              <div className="text-muted mb-1">Account Status</div>
              <span className="badge text-bg-success">Active (Demo Account)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="card em-dash-card p-4" aria-label="Change password">
        <h2 className="h5 fw-bold text-dark mb-1 d-inline-flex align-items-center gap-2">
          <FaLock size={15} className="text-primary" aria-hidden="true" />
          <span>Change Password (Demo)</span>
        </h2>
        <p className="text-muted small mb-4">
          Updates your simulated demo credentials stored in browser LocalStorage. Not intended for
          production security.
        </p>

        {formError && (
          <div
            className="alert alert-danger d-flex align-items-center gap-2 small py-2 px-3 mb-3"
            role="alert"
          >
            <FaExclamationCircle size={14} aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        {successMessage && (
          <div
            className="alert alert-success d-flex align-items-center gap-2 small py-2 px-3 mb-3"
            role="status"
          >
            <FaCheckCircle size={14} aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} noValidate>
          <div className="row g-3 mb-4">
            <div className="col-12">
              <label htmlFor="currentPasswordInput" className="form-label small fw-semibold text-dark">
                Current Password
              </label>
              <div className="input-group">
                <input
                  id="currentPasswordInput"
                  type={showFields.current ? 'text' : 'password'}
                  className={`form-control ${errors.currentPassword ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.currentPassword)}
                  aria-describedby={errors.currentPassword ? 'currentPasswordError' : undefined}
                  value={currentPassword}
                  onChange={(e) => {
                    setCurrentPassword(e.target.value);
                    if (formError) setFormError('');
                    if (successMessage) setSuccessMessage('');
                    if (errors.currentPassword) {
                      setErrors((prev) => ({ ...prev, currentPassword: '' }));
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  aria-label={showFields.current ? 'Hide current password' : 'Show current password'}
                  aria-pressed={showFields.current}
                  onClick={() => toggleVisibility('current')}
                >
                  {showFields.current ? (
                    <FaEyeSlash size={14} aria-hidden="true" />
                  ) : (
                    <FaEye size={14} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.currentPassword && (
                <div id="currentPasswordError" className="text-danger small mt-1">{errors.currentPassword}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="newPasswordInput" className="form-label small fw-semibold text-dark">
                New Password
              </label>
              <div className="input-group">
                <input
                  id="newPasswordInput"
                  type={showFields.next ? 'text' : 'password'}
                  className={`form-control ${errors.newPassword ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.newPassword)}
                  aria-describedby={
                    errors.newPassword ? 'newPasswordHint newPasswordError' : 'newPasswordHint'
                  }
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (formError) setFormError('');
                    if (successMessage) setSuccessMessage('');
                    if (errors.newPassword) {
                      setErrors((prev) => ({ ...prev, newPassword: '' }));
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  aria-label={showFields.next ? 'Hide new password' : 'Show new password'}
                  aria-pressed={showFields.next}
                  onClick={() => toggleVisibility('next')}
                >
                  {showFields.next ? (
                    <FaEyeSlash size={14} aria-hidden="true" />
                  ) : (
                    <FaEye size={14} aria-hidden="true" />
                  )}
                </button>
              </div>
              <div id="newPasswordHint" className="form-text">
                Minimum 8 characters with uppercase, lowercase, and a number.
              </div>
              {errors.newPassword && (
                <div id="newPasswordError" className="text-danger small mt-1">{errors.newPassword}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="confirmNewPasswordInput" className="form-label small fw-semibold text-dark">
                Confirm New Password
              </label>
              <div className="input-group">
                <input
                  id="confirmNewPasswordInput"
                  type={showFields.confirm ? 'text' : 'password'}
                  className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={errors.confirmPassword ? 'confirmPasswordError' : undefined}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (formError) setFormError('');
                    if (successMessage) setSuccessMessage('');
                    if (errors.confirmPassword) {
                      setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  aria-label={showFields.confirm ? 'Hide confirm password' : 'Show confirm password'}
                  aria-pressed={showFields.confirm}
                  onClick={() => toggleVisibility('confirm')}
                >
                  {showFields.confirm ? (
                    <FaEyeSlash size={14} aria-hidden="true" />
                  ) : (
                    <FaEye size={14} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <div id="confirmPasswordError" className="text-danger small mt-1">{errors.confirmPassword}</div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary fw-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </section>
    </div>
  );
}

export default AccountSettings;
