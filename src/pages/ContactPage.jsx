import { useEffect, useRef, useState } from 'react';
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaEnvelope,
  FaHeadset,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaQuestionCircle,
  FaTrashAlt,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { coursesData } from '../data/coursesData';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validateFullName } from '../utils/authValidation';
import './ContactPage.css';

const SUPPORT_REQUESTS_KEY = 'edumaster_support_requests';

const SUPPORT_CATEGORIES = [
  'Account Issues',
  'Course Access',
  'Video Learning',
  'Quiz and Results',
  'Certificates',
  'Other',
];

const SUPPORT_CATEGORY_DETAILS = {
  'Account Issues': {
    summary:
      'Manage your student session, update profile details or photo, or change your demo password.',
    tips: [
      'Edit your full name, phone number, or avatar inside Student Profile.',
      'Update your demo password anytime in Account Settings.',
      'Use Forgot Password if you need a password recovery simulation.',
    ],
    quickLinks: [
      { label: 'My Profile', to: '/dashboard/profile' },
      { label: 'Account Settings', to: '/dashboard/settings' },
    ],
    suggestedSubject: 'Help with student account or login',
  },
  'Course Access': {
    summary: `Browse all ${coursesData.length} courses, enroll in free or paid demo programs, and launch lessons from My Courses.`,
    tips: [
      'Enroll from the Course Details page before opening the learning player.',
      'Access all your active courses inside Dashboard -> My Courses.',
      'Save courses for later with the Wishlist heart button.',
    ],
    quickLinks: [
      { label: 'Explore Courses', to: '/courses' },
      { label: 'My Courses', to: '/dashboard/my-courses' },
    ],
    suggestedSubject: 'Question about course enrollment or access',
  },
  'Video Learning': {
    summary:
      'Adjust playback speed, autoplay defaults, and lesson completion tracking in the learning view.',
    tips: [
      'Set default autoplay and speed (0.5x–2x) under Learning Preferences.',
      'Mark lessons completed to update your overall course progress.',
      'Use the Curriculum drawer on mobile to switch between sections.',
    ],
    quickLinks: [
      { label: 'Learning Preferences', to: '/dashboard/settings' },
      { label: 'My Courses', to: '/dashboard/my-courses' },
    ],
    suggestedSubject: 'Help with video player or lesson progress',
  },
  'Quiz and Results': {
    summary:
      'Get help with timed quizzes, auto-saved answers, scoring thresholds, and detailed answer reviews.',
    tips: [
      'Open course quizzes from Course Details, My Courses, or the Learning page.',
      'Draft answers and timer progress stay saved locally during an active attempt.',
      'Review correct answers and explanations anytime from Quiz Results.',
    ],
    quickLinks: [
      { label: 'Student Dashboard', to: '/dashboard' },
      { label: 'My Courses', to: '/dashboard/my-courses' },
    ],
    suggestedSubject: 'Question about course quizzes or results',
  },
  Certificates: {
    summary:
      'Check completion requirements, generate eligible certificates, and print or save as A4 landscape PDF.',
    tips: [
      'Complete 100% of course lessons and pass at least one course quiz.',
      'Generate your certificate from My Courses or the Course Completed banner.',
      'Use Download/Print Certificate and choose Save as PDF in your browser.',
    ],
    quickLinks: [{ label: 'My Certificates', to: '/dashboard/certificates' }],
    suggestedSubject: 'Certificate eligibility or download question',
  },
  Other: {
    summary:
      'Have general feedback, a UI suggestion, or another question about EduMaster? Send us a message.',
    tips: [
      'Include the page route or steps if reporting a layout or navigation question.',
      'Mention your device or viewport size for display feedback.',
      'Submitted demo requests appear in your local browser history below.',
    ],
    quickLinks: [
      { label: 'Explore Courses', to: '/courses' },
      { label: 'Student Dashboard', to: '/dashboard' },
    ],
    suggestedSubject: 'General question about EduMaster',
  },
};

const CONTACT_CHANNELS = [
  {
    id: 'email',
    icon: FaEnvelope,
    label: 'Support Email',
    value: 'akashbhadange1415@gmail.com',
    hint: 'Student inquiry email address',
  },
  {
    id: 'phone',
    icon: FaPhoneAlt,
    label: 'Student Helpline',
    value: '+91 7028377787',
    hint: 'Mon - Fri, 9:00 AM - 6:00 PM',
  },
  {
    id: 'hours',
    icon: FaClock,
    label: 'Typical Response Window',
    value: 'Within 24 Hours (Demo)',
    hint: 'Saved locally in your browser',
  },
  {
    id: 'location',
    icon: FaMapMarkerAlt,
    label: 'Campus Desk (Demo)',
    value: '420 Learning Ave, Suite 300',
    hint: 'Remote-first student support team',
  },
];

function readSavedSupportRequests() {
  try {
    const raw = localStorage.getItem(SUPPORT_REQUESTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSupportRequests(requests) {
  try {
    localStorage.setItem(SUPPORT_REQUESTS_KEY, JSON.stringify(requests));
    return true;
  } catch {
    return false;
  }
}

function formatSubmittedTimestamp(isoDate) {
  if (!isoDate) return 'Just now';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Just now';
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Public Contact & Support page allowing visitors and students to submit validated inquiries saved in LocalStorage.
 */
function ContactPage() {
  const { currentUser } = useAuth();
  const inquiryCardRef = useRef(null);
  const subjectInputRef = useRef(null);
  const focusTimerRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      if (focusTimerRef.current) {
        clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const [formData, setFormData] = useState(() => ({
    fullName: currentUser?.fullName || '',
    email: currentUser?.email || '',
    category: SUPPORT_CATEGORIES[0],
    subject: '',
    message: '',
  }));
  const [errors, setErrors] = useState({});
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [savedRequests, setSavedRequests] = useState(() => readSavedSupportRequests());

  const activeCategoryGuide =
    SUPPORT_CATEGORY_DETAILS[formData.category] || SUPPORT_CATEGORY_DETAILS.Other;

  const handleSelectSupportCategory = (category) => {
    setFormData((prev) => ({
      ...prev,
      category,
    }));
    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: '' }));
    }
    if (submittedTicket) {
      setSubmittedTicket(null);
    }
  };

  const handleStartCategoryInquiry = (category) => {
    const guide = SUPPORT_CATEGORY_DETAILS[category];
    const allSuggestedSubjects = new Set(
      Object.values(SUPPORT_CATEGORY_DETAILS).map((item) => item.suggestedSubject)
    );

    setFormData((prev) => {
      const currentSubject = prev.subject.trim();
      const shouldPopulateSubject =
        !currentSubject || allSuggestedSubjects.has(currentSubject);
      return {
        ...prev,
        category,
        subject: shouldPopulateSubject && guide?.suggestedSubject
          ? guide.suggestedSubject
          : prev.subject,
      };
    });

    setErrors((prev) => ({ ...prev, category: '', subject: '' }));
    if (submittedTicket) {
      setSubmittedTicket(null);
    }

    inquiryCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (focusTimerRef.current) {
      clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = setTimeout(() => {
      subjectInputRef.current?.focus();
    }, 180);
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedTicket) {
      setSubmittedTicket(null);
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    const nameError = validateFullName(formData.fullName);
    if (nameError) {
      nextErrors.fullName = nameError;
    }

    const emailError = validateEmail(formData.email);
    if (emailError) {
      nextErrors.email = emailError;
    }

    if (!SUPPORT_CATEGORIES.includes(formData.category)) {
      nextErrors.category = 'Please choose a support category.';
    }

    if (!trimmedSubject) {
      nextErrors.subject = 'Subject is required.';
    } else if (trimmedSubject.length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter details about your question or issue.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const now = new Date();
    const uniqueSuffix = `${String(now.getTime()).slice(-6)}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;
    const requestRecord = {
      id: `SUP-${uniqueSuffix}`,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      category: formData.category,
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      submittedAt: now.toISOString(),
      status: 'Saved in Demo Queue',
    };

    const updatedRequests = [requestRecord, ...savedRequests].slice(0, 12);
    saveSupportRequests(updatedRequests);
    setSavedRequests(updatedRequests);
    setSubmittedTicket(requestRecord);
    setErrors({});
    setFormData((prev) => ({
      ...prev,
      subject: '',
      message: '',
    }));
  };

  const handleClearSavedRequests = () => {
    try {
      localStorage.removeItem(SUPPORT_REQUESTS_KEY);
    } catch {
      // Ignore storage removal errors in restricted environments
    }
    setSavedRequests([]);
    setSubmittedTicket(null);
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />

      <main className="flex-grow-1">
        <section className="em-contact-hero py-5">
          <div className="container py-2">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="badge rounded-pill em-contact-pill mb-3">
                  <FaHeadset className="me-1" aria-hidden="true" />
                  Student Help &amp; Support Center
                </span>
                <h1 className="display-6 fw-bold text-white mb-2">Contact EduMaster Support</h1>
                <p className="text-white mb-0 em-contact-hero-copy">
                  Need help with course enrollment, video lessons, quizzes, certificates, or your
                  student profile? Send us a support request below.
                </p>
              </div>
              <div className="col-lg-4">
                <div className="em-contact-demo-box p-3 rounded-3">
                  <div className="d-flex align-items-start gap-2 text-white small">
                    <FaInfoCircle className="mt-1 flex-shrink-0" aria-hidden="true" />
                    <span>
                      Frontend Demo Mode: Submitted requests are stored locally in{' '}
                      <code>localStorage</code> and are not transmitted over email or a backend API.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-5">
                <div className="card em-contact-card p-4 mb-4">
                  <h2 className="h5 fw-bold text-dark mb-1">Support Channels</h2>
                  <p className="text-muted small mb-4">
                    Reach out through our demo channels or pick a category matching your question.
                  </p>

                  <div className="d-flex flex-column gap-3">
                    {CONTACT_CHANNELS.map((channel) => {
                      const IconComponent = channel.icon;
                      return (
                        <div key={channel.id} className="em-contact-channel-item d-flex gap-3 p-3">
                          <span className="em-contact-channel-icon" aria-hidden="true">
                            <IconComponent size={16} />
                          </span>
                          <div className="min-w-0">
                            <div className="small fw-semibold text-muted">{channel.label}</div>
                            <div className="fw-semibold text-dark text-break">{channel.value}</div>
                            <div className="small text-muted">{channel.hint}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="card em-contact-card p-4">
                  <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <FaQuestionCircle className="text-primary" aria-hidden="true" />
                      <h2 className="h5 fw-bold text-dark mb-0">Support Categories Covered</h2>
                    </div>
                  </div>
                  <div
                    className="d-flex flex-wrap gap-2 mb-3"
                    role="group"
                    aria-label="Support categories"
                  >
                    {SUPPORT_CATEGORIES.map((category) => {
                      const isActive = formData.category === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={isActive}
                          className={`btn btn-sm ${
                            isActive ? 'btn-primary' : 'btn-outline-secondary'
                          }`}
                          onClick={() => handleSelectSupportCategory(category)}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className="em-contact-topic-panel p-3"
                    role="region"
                    aria-live="polite"
                    aria-label={`${formData.category} guidance`}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                      <h3 className="h6 fw-bold text-dark mb-0">{formData.category}</h3>
                      <span className="badge rounded-pill em-contact-topic-badge">
                        Selected in Form
                      </span>
                    </div>
                    <p className="small text-secondary mb-2">{activeCategoryGuide.summary}</p>
                    <ul className="list-unstyled d-flex flex-column gap-1 mb-3 small text-dark">
                      {activeCategoryGuide.tips.map((tip) => (
                        <li key={tip} className="d-flex align-items-start gap-2">
                          <FaCheckCircle
                            size={12}
                            className="text-primary mt-1 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="d-flex flex-wrap align-items-center gap-2">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm d-inline-flex align-items-center gap-1 fw-semibold"
                        onClick={() => handleStartCategoryInquiry(formData.category)}
                      >
                        <span>Write Inquiry</span>
                        <FaArrowRight size={11} aria-hidden="true" />
                      </button>

                      {activeCategoryGuide.quickLinks.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="btn btn-outline-primary btn-sm fw-semibold"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div
                  ref={inquiryCardRef}
                  id="support-inquiry-form"
                  className="card em-contact-card p-4 mb-4"
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                    <h2 className="h4 fw-bold text-dark mb-0">Send a Support Inquiry</h2>
                    <span className="badge rounded-pill text-bg-light border text-primary">
                      Topic: {formData.category}
                    </span>
                  </div>
                  <p className="text-muted small mb-4">
                    Fill out the form below. Required fields are validated before saving locally.
                  </p>

                  {submittedTicket && (
                    <div
                      className="alert alert-success d-flex align-items-start gap-2 mb-4"
                      role="status"
                    >
                      <FaCheckCircle className="mt-1 flex-shrink-0" aria-hidden="true" />
                      <div>
                        <div className="fw-semibold">
                          Support request {submittedTicket.id} recorded in LocalStorage!
                        </div>
                        <div className="small">
                          Category: {submittedTicket.category} &bull; Demo confirmation only (no real
                          email sent).
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="contact-fullName" className="form-label fw-semibold small">
                          Full Name <span className="text-danger">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
                          placeholder="Enter your full name"
                          value={formData.fullName}
                          onChange={handleFieldChange}
                        />
                        {errors.fullName && (
                          <div id="contact-fullName-error" className="invalid-feedback">{errors.fullName}</div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="contact-email" className="form-label fw-semibold small">
                          Email Address <span className="text-danger">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleFieldChange}
                        />
                        {errors.email && (
                          <div id="contact-email-error" className="invalid-feedback">{errors.email}</div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="contact-category" className="form-label fw-semibold small">
                          Support Category <span className="text-danger">*</span>
                        </label>
                        <select
                          id="contact-category"
                          name="category"
                          className={`form-select ${errors.category ? 'is-invalid' : ''}`}
                          aria-invalid={Boolean(errors.category)}
                          aria-describedby={errors.category ? 'contact-category-error' : undefined}
                          value={formData.category}
                          onChange={handleFieldChange}
                        >
                          {SUPPORT_CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                        {errors.category && (
                          <div id="contact-category-error" className="invalid-feedback">{errors.category}</div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="contact-subject" className="form-label fw-semibold small">
                          Subject <span className="text-danger">*</span>
                        </label>
                        <input
                          ref={subjectInputRef}
                          id="contact-subject"
                          name="subject"
                          type="text"
                          className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                          placeholder="Brief summary of your question"
                          value={formData.subject}
                          onChange={handleFieldChange}
                        />
                        {errors.subject && (
                          <div id="contact-subject-error" className="invalid-feedback">{errors.subject}</div>
                        )}
                      </div>

                      <div className="col-12">
                        <label htmlFor="contact-message" className="form-label fw-semibold small">
                          Message <span className="text-danger">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          placeholder="Describe your question, lesson or quiz details, or account issue..."
                          value={formData.message}
                          onChange={handleFieldChange}
                        />
                        {errors.message && (
                          <div id="contact-message-error" className="invalid-feedback">{errors.message}</div>
                        )}
                      </div>

                      <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2">
                        <span className="small text-muted">
                          Stored locally in browser key <code>edumaster_support_requests</code>.
                        </span>
                        <button
                          type="submit"
                          className="btn btn-primary d-inline-flex align-items-center gap-2 px-4 fw-semibold"
                        >
                          <FaPaperPlane size={13} aria-hidden="true" />
                          <span>Submit Request</span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>

                {savedRequests.length > 0 && (
                  <div className="card em-contact-card p-4">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                      <div>
                        <h3 className="h6 fw-bold text-dark mb-0">
                          Recent Local Demo Inquiries ({savedRequests.length})
                        </h3>
                        <small className="text-muted">
                          Saved in this browser for your reference.
                        </small>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm d-inline-flex align-items-center gap-1"
                        onClick={handleClearSavedRequests}
                      >
                        <FaTrashAlt size={11} aria-hidden="true" />
                        <span>Clear History</span>
                      </button>
                    </div>

                    <div className="d-flex flex-column gap-2">
                      {savedRequests.map((req) => (
                        <div key={req.id} className="em-contact-saved-item p-3">
                          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                            <span className="fw-semibold text-dark small text-break">
                              {req.id} &bull; {req.subject}
                            </span>
                            <span className="badge text-bg-light border text-primary">
                              {req.category}
                            </span>
                          </div>
                          <p className="small text-secondary mb-1 text-break">{req.message}</p>
                          <small className="text-muted text-break d-block">
                            {req.fullName} ({req.email}) &bull;{' '}
                            {formatSubmittedTimestamp(req.submittedAt)}
                          </small>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;
