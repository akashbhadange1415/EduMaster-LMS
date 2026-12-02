import { useState } from 'react';
import {
  FaCamera,
  FaEnvelope,
  FaExclamationCircle,
  FaPhoneAlt,
  FaSave,
  FaTimes,
  FaTrashAlt,
  FaUser,
} from 'react-icons/fa';
import { validateFullName, validatePhoneNumber } from '../utils/authValidation';
import './ProfileForm.css';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_AVATAR_BYTES = 300 * 1024;

function getInitials(name) {
  const parts = (name || 'Student').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Editable profile form for updating student name, phone number, and optional avatar image.
 */
function ProfileForm({ user, onSave, onCancel }) {
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const handleImageSelect = (event) => {
    const input = event.target;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        avatar: 'Please choose a JPEG, PNG, or WebP image file.',
      }));
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      setErrors((prev) => ({
        ...prev,
        avatar: 'Profile photo must be 300 KB or smaller.',
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
        setErrors((prev) => ({ ...prev, avatar: '' }));
      }
    };
    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        avatar: 'Could not read the selected image file.',
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError('');

    const nextErrors = {};
    const nameError = validateFullName(fullName);
    if (nameError) {
      nextErrors.fullName = nameError;
    }

    const phoneError = validatePhoneNumber(phone);
    if (phoneError) {
      nextErrors.phone = phoneError;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const result = onSave({
      fullName: fullName.trim(),
      phone: phone.replace(/[\s()-]/g, ''),
      avatarUrl,
    });

    if (!result.success) {
      setFormError(result.message || 'Unable to update profile.');
    }
  };

  return (
    <section className="card em-dash-card p-4" aria-label="Edit profile">
      <div className="d-flex justify-content-between align-items-center pb-3 mb-4 border-bottom">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Edit Profile</h2>
          <p className="text-muted small mb-0">
            Update your name, contact phone, or profile photo. Changes apply immediately.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-sm btn-light"
          aria-label="Cancel editing"
          onClick={onCancel}
        >
          <FaTimes size={14} aria-hidden="true" />
        </button>
      </div>

      {formError && (
        <div
          className="alert alert-danger d-flex align-items-center gap-2 small py-2 px-3 mb-3"
          role="alert"
        >
          <FaExclamationCircle size={14} aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-3 mb-4 p-3 bg-light rounded-3 border">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Profile preview"
              className="em-profile-form-avatar-img"
            />
          ) : (
            <span className="em-profile-form-avatar-fallback" aria-hidden="true">
              {getInitials(fullName)}
            </span>
          )}

          <div className="flex-grow-1">
            <div className="fw-semibold text-dark small mb-1">Profile Photo</div>
            <p className="text-muted em-profile-photo-hint mb-2">
              Optional JPEG, PNG, or WebP image (max 300 KB). Stored locally in your browser.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <label className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1 fw-semibold mb-0 em-profile-upload-label">
                <FaCamera size={12} aria-hidden="true" />
                <span>Upload Photo</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="visually-hidden"
                  onChange={handleImageSelect}
                />
              </label>

              {avatarUrl && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                  onClick={() => {
                    setAvatarUrl('');
                    setErrors((prev) => ({ ...prev, avatar: '' }));
                  }}
                >
                  <FaTrashAlt size={11} aria-hidden="true" />
                  <span>Remove</span>
                </button>
              )}
            </div>
            {errors.avatar && (
              <div className="text-danger small mt-2">{errors.avatar}</div>
            )}
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label htmlFor="profileFullName" className="form-label small fw-semibold text-dark">
              Full Name
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light text-muted" aria-hidden="true">
                <FaUser size={13} />
              </span>
              <input
                id="profileFullName"
                type="text"
                className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'profileFullNameError' : undefined}
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                }}
              />
            </div>
            {errors.fullName && (
              <div id="profileFullNameError" className="text-danger small mt-1">{errors.fullName}</div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="profilePhone" className="form-label small fw-semibold text-dark">
              Phone Number
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light text-muted" aria-hidden="true">
                <FaPhoneAlt size={13} />
              </span>
              <input
                id="profilePhone"
                type="tel"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'profilePhoneError' : undefined}
                placeholder="10-digit phone number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
              />
            </div>
            {errors.phone && (
              <div id="profilePhoneError" className="text-danger small mt-1">{errors.phone}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="profileEmailReadonly" className="form-label small fw-semibold text-dark">
              Email Address (Read-only)
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light text-muted" aria-hidden="true">
                <FaEnvelope size={13} />
              </span>
              <input
                id="profileEmailReadonly"
                type="email"
                className="form-control bg-light"
                value={user?.email || ''}
                readOnly
                disabled
              />
            </div>
            <div className="form-text">
              Email is locked to keep your enrollments, quizzes, and certificates linked safely to your demo account.
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <button
            type="submit"
            className="btn btn-primary d-inline-flex align-items-center gap-2 fw-semibold"
          >
            <FaSave size={13} aria-hidden="true" />
            <span>Save Changes</span>
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary d-inline-flex align-items-center gap-2 fw-semibold"
            onClick={onCancel}
          >
            <span>Cancel</span>
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProfileForm;
