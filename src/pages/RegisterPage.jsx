import { useEffect, useRef, useState } from 'react';
import {
  FaCheckCircle,
  FaEnvelope,
  FaExclamationCircle,
  FaEye,
  FaEyeSlash,
  FaGraduationCap,
  FaLock,
  FaPhoneAlt,
  FaUser,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';
import {
  validateEmail,
  validateFullName,
  validatePasswordStrength,
  validatePhoneNumber,
} from '../utils/authValidation';
import './LoginPage.css';
import './RegisterPage.css';

/**
 * Frontend-only Registration page at /register.
 */
function RegisterPage() {
  const navigate = useNavigate();
  const { registerUser } = useAuth();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    const nameError = validateFullName(formData.fullName);
    if (nameError) {
      nextErrors.fullName = nameError;
    }

    const emailError = validateEmail(formData.email);
    if (emailError) {
      nextErrors.email = emailError;
    }

    const phoneError = validatePhoneNumber(formData.phone);
    if (phoneError) {
      nextErrors.phone = phoneError;
    }

    const passwordError = validatePasswordStrength(formData.password);
    if (passwordError) {
      nextErrors.password = passwordError;
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.agreeTerms) {
      nextErrors.agreeTerms = 'You must agree to the Terms and Conditions.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    const result = await registerUser({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone.replace(/[\s()-]/g, ''),
      password: formData.password,
    });

    if (!result.success) {
      setIsSubmitting(false);
      setFormError(result.message);
      return;
    }

    setSuccessMessage(result.message);
    redirectTimerRef.current = setTimeout(() => {
      navigate('/login', {
        replace: true,
        state: { registeredEmail: formData.email.trim().toLowerCase() },
      });
    }, 1100);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1 em-register-main d-flex align-items-center py-5">
        <div className="container">
          <div className="card em-register-card mx-auto p-4 p-md-5">
            <div className="text-center mb-4">
              <Link
                to="/"
                className="d-inline-flex align-items-center gap-2 em-auth-brand mb-3"
              >
                <span className="em-auth-brand-icon" aria-hidden="true">
                  <FaGraduationCap size={22} />
                </span>
                <span>EduMaster</span>
              </Link>
              <h1 className="h3 fw-bold text-dark mb-1">Create Your Account</h1>
              <p className="text-muted small mb-0">
                Join EduMaster and start exploring top-rated online courses.
              </p>
            </div>

            {formError && (
              <div
                className="alert alert-danger d-flex align-items-start gap-2 small py-2 px-3 mb-3"
                role="alert"
              >
                <FaExclamationCircle size={15} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            {successMessage && (
              <div
                className="alert alert-success d-flex align-items-start gap-2 small py-2 px-3 mb-3"
                role="status"
              >
                <FaCheckCircle size={15} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="registerName" className="form-label em-auth-label">
                  Full Name
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaUser size={14} />
                  </span>
                  <input
                    id="registerName"
                    type="text"
                    className={`form-control em-auth-input ${
                      errors.fullName ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'registerNameError' : undefined}
                    placeholder="Alex Johnson"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    autoComplete="name"
                  />
                </div>
                {errors.fullName && (
                  <div id="registerNameError" className="em-field-error mt-1">{errors.fullName}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="registerEmail" className="form-label em-auth-label">
                  Email Address
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaEnvelope size={14} />
                  </span>
                  <input
                    id="registerEmail"
                    type="email"
                    className={`form-control em-auth-input ${
                      errors.email ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'registerEmailError' : undefined}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    autoComplete="email"
                  />
                </div>
                {errors.email && (
                  <div id="registerEmailError" className="em-field-error mt-1">{errors.email}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="registerPhone" className="form-label em-auth-label">
                  Phone Number
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaPhoneAlt size={13} />
                  </span>
                  <input
                    id="registerPhone"
                    type="tel"
                    className={`form-control em-auth-input ${
                      errors.phone ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'registerPhoneError' : undefined}
                    placeholder="10-digit phone number (e.g. 5551234567)"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    autoComplete="tel"
                  />
                </div>
                {errors.phone && (
                  <div id="registerPhoneError" className="em-field-error mt-1">{errors.phone}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="registerPassword" className="form-label em-auth-label">
                  Password
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaLock size={14} />
                  </span>
                  <input
                    id="registerPassword"
                    type={showPassword ? 'text' : 'password'}
                    className={`form-control em-auth-input ${
                      errors.password ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'registerPasswordHint registerPasswordError' : 'registerPasswordHint'
                    }
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e) => updateField('password', e.target.value)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="btn em-password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? (
                      <FaEyeSlash size={15} aria-hidden="true" />
                    ) : (
                      <FaEye size={15} aria-hidden="true" />
                    )}
                  </button>
                </div>
                <div id="registerPasswordHint" className="form-text em-password-hint">
                  Use at least 8 characters with uppercase, lowercase, and a number.
                </div>
                {errors.password && (
                  <div id="registerPasswordError" className="em-field-error mt-1">{errors.password}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="registerConfirmPassword" className="form-label em-auth-label">
                  Confirm Password
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaLock size={14} />
                  </span>
                  <input
                    id="registerConfirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    className={`form-control em-auth-input ${
                      errors.confirmPassword ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? 'registerConfirmError' : undefined}
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="btn em-password-toggle"
                    aria-label={
                      showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                    }
                    aria-pressed={showConfirmPassword}
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                  >
                    {showConfirmPassword ? (
                      <FaEyeSlash size={15} aria-hidden="true" />
                    ) : (
                      <FaEye size={15} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <div id="registerConfirmError" className="em-field-error mt-1">{errors.confirmPassword}</div>
                )}
              </div>

              <div className="mb-4">
                <div className="form-check">
                  <input
                    id="agreeTermsCheck"
                    type="checkbox"
                    className={`form-check-input ${
                      errors.agreeTerms ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.agreeTerms)}
                    aria-describedby={errors.agreeTerms ? 'registerTermsError' : undefined}
                    checked={formData.agreeTerms}
                    onChange={(e) => updateField('agreeTerms', e.target.checked)}
                  />
                  <label htmlFor="agreeTermsCheck" className="form-check-label small text-secondary">
                    I agree to the EduMaster Terms and Conditions
                  </label>
                </div>
                {errors.agreeTerms && (
                  <div id="registerTermsError" className="em-field-error mt-1">{errors.agreeTerms}</div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 fw-semibold em-auth-submit-btn mb-3"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-muted small mb-3">
              Already have an account?{' '}
              <Link to="/login" className="em-auth-link fw-semibold">
                Login
              </Link>
            </p>

            <div className="em-demo-note small text-muted text-center pt-3 border-top">
              Frontend Demo Mode: Registration saves a simulated profile locally in your browser.
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default RegisterPage;
