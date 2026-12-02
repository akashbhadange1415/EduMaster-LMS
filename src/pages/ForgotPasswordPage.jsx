import { useEffect, useState } from 'react';
import {
  FaArrowLeft,
  FaEnvelope,
  FaGraduationCap,
  FaInfoCircle,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';
import { validateEmail } from '../utils/authValidation';
import './LoginPage.css';
import './ForgotPasswordPage.css';

/**
 * Frontend-only Forgot Password demo page at /forgot-password.
 */
function ForgotPasswordPage() {
  const { isEmailRegistered } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [demoNotice, setDemoNotice] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setDemoNotice('');

    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }

    setError('');
    const registered = isEmailRegistered(email);
    setDemoNotice(
      registered
        ? `Demo Simulation: Account found for ${email.trim().toLowerCase()}. Password reset is simulated in this frontend-only app, so no actual email is sent.`
        : `Demo Simulation: Password reset request processed for ${email.trim().toLowerCase()}. No email is sent because this is a frontend-only demonstration.`
    );
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1 em-forgot-main d-flex align-items-center py-5">
        <div className="container">
          <div className="card em-forgot-card mx-auto p-4 p-md-5">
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
              <h1 className="h3 fw-bold text-dark mb-1">Forgot Password</h1>
              <p className="text-muted small mb-0">
                Enter your registered email address to simulate a password reset request.
              </p>
            </div>

            {demoNotice && (
              <div
                className="alert alert-info d-flex align-items-start gap-2 small py-2 px-3 mb-3"
                role="status"
              >
                <FaInfoCircle size={16} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <span>{demoNotice}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-4">
                <label htmlFor="forgotEmail" className="form-label em-auth-label">
                  Registered Email Address
                </label>
                <div className="input-group">
                  <span className="input-group-text em-auth-input-icon" aria-hidden="true">
                    <FaEnvelope size={14} />
                  </span>
                  <input
                    id="forgotEmail"
                    type="email"
                    className={`form-control em-auth-input ${
                      error ? 'is-invalid' : ''
                    }`}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'forgotEmailError' : undefined}
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    autoComplete="email"
                  />
                </div>
                {error && <div id="forgotEmailError" className="em-field-error mt-1">{error}</div>}
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 fw-semibold em-auth-submit-btn mb-3"
              >
                Reset Password
              </button>
            </form>

            <div className="text-center">
              <Link
                to="/login"
                className="em-auth-link small fw-semibold d-inline-flex align-items-center gap-2"
              >
                <FaArrowLeft size={12} aria-hidden="true" />
                <span>Back to Login</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ForgotPasswordPage;
