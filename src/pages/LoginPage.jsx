import { useEffect, useRef, useState } from 'react';
import {
  FaCheckCircle,
  FaEnvelope,
  FaExclamationCircle,
  FaEye,
  FaEyeSlash,
  FaGraduationCap,
  FaInfoCircle,
  FaLock,
} from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';
import { getRememberedEmail, validateEmail } from '../utils/authValidation';
import './LoginPage.css';

/**
 * Frontend-only Login page at /login.
 */
function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const redirectTimerRef = useRef(null);

  const prefilledEmail =
    location.state?.registeredEmail || getRememberedEmail() || '';

  const [email, setEmail] = useState(prefilledEmail);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(Boolean(getRememberedEmail()));
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = location.state?.from;
  const intendedDestination = from
    ? `${from.pathname || '/'}${from.search || ''}${from.hash || ''}`
    : '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validateForm = () => {
    const nextErrors = {};
    const emailError = validateEmail(email);
    if (emailError) {
      nextErrors.email = emailError;
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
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
    const result = await loginUser({ email, password, rememberMe });

    if (!result.success) {
      setIsSubmitting(false);
      setFormError(result.message);
      return;
    }

    setSuccessMessage(`${result.message} Redirecting...`);
    redirectTimerRef.current = setTimeout(() => {
      navigate(intendedDestination, { replace: true });
    }, 900);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1 em-auth-main d-flex align-items-center py-5">
        <div className="container">
          <div className="card em-auth-card mx-auto p-4 p-md-5">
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
              <h1 className="h3 fw-bold text-dark mb-1">Welcome Back</h1>
              <p className="text-muted small mb-0">
                Sign in to continue your learning journey on EduMaster.
              </p>
            </div>

            {location.state?.from && !successMessage && (
              <div
                className="alert alert-info d-flex align-items-start gap-2 small py-2 px-3 mb-3"
                role="status"
              >
                <FaInfoCircle size={15} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <span>
                  {location.state.authNotice || 'Please log in to access that page.'}
                </span>
              </div>
            )}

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
                <label htmlFor="loginEmail" className="form-label em-auth-label">
                  Email Address
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaEnvelope size={14} />
                  </span>
                  <input
                    id="loginEmail"
                    type="email"
                    className={`form-control em-auth-input ${
                      errors.email ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'loginEmailError' : undefined}
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    autoComplete="email"
                  />
                </div>
                {errors.email && (
                  <div id="loginEmailError" className="em-field-error mt-1">{errors.email}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="loginPassword" className="form-label em-auth-label">
                  Password
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaLock size={14} />
                  </span>
                  <input
                    id="loginPassword"
                    type={showPassword ? 'text' : 'password'}
                    className={`form-control em-auth-input ${
                      errors.password ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? 'loginPasswordError' : undefined}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                    }}
                    autoComplete="current-password"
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
                {errors.password && (
                  <div id="loginPasswordError" className="em-field-error mt-1">{errors.password}</div>
                )}
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input
                    id="rememberMeCheck"
                    type="checkbox"
                    className="form-check-input"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label htmlFor="rememberMeCheck" className="form-check-label small text-secondary">
                    Remember Me
                  </label>
                </div>

                <Link to="/forgot-password" className="small em-auth-link">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 fw-semibold em-auth-submit-btn mb-3"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing In...' : 'Login'}
              </button>
            </form>

            <p className="text-center text-muted small mb-3">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="em-auth-link fw-semibold">
                Register
              </Link>
            </p>

            <div className="em-demo-note small text-muted text-center pt-3 border-top">
              Frontend Demo Mode: Session state is stored locally in your browser via LocalStorage.
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LoginPage;
