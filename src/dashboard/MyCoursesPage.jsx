import { useEffect, useState } from 'react';
import {
  FaAward,
  FaBookOpen,
  FaCalendarCheck,
  FaChalkboardTeacher,
  FaCheckCircle,
  FaClipboardList,
  FaCompass,
  FaPlayCircle,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import Pagination from '../components/Pagination';
import { useAuth } from '../hooks/useAuth';
import { useLearning } from '../hooks/useLearning';
import DashboardHeader from './DashboardHeader';
import DashboardSidebar from './DashboardSidebar';
import './DashboardPage.css';
import './MyCoursesPage.css';

function formatEnrollmentDate(isoDate) {
  if (!isoDate) return 'Recently enrolled';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return 'Recently enrolled';
  }
}

/**
 * Authenticated My Courses page at /dashboard/my-courses.
 */
function MyCoursesPage() {
  const { currentUser, logoutUser } = useAuth();
  const {
    enrolledCourses,
    updateCourseProgress,
    getCourseQuizSummary,
    isCertificateEligible,
    getCertificateByCourseId,
    generateCertificate,
  } = useLearning();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('all');
  const [pageState, setPageState] = useState({ tab: 'all', page: 1 });
  const [certNotice, setCertNotice] = useState(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const inProgressCourses = enrolledCourses.filter(
    (item) => item.progressPercent < 100
  );
  const completedCourses = enrolledCourses.filter(
    (item) => item.progressPercent === 100
  );

  const visibleCourses =
    activeTab === 'in-progress'
      ? inProgressCourses
      : activeTab === 'completed'
        ? completedCourses
        : enrolledCourses;

  const myCoursesPerPage = 6;
  const totalMyCourses = visibleCourses.length;
  const totalMyPages = Math.max(1, Math.ceil(totalMyCourses / myCoursesPerPage));
  const rawMyPage = pageState.tab === activeTab ? pageState.page : 1;
  const currentMyPage = Math.min(rawMyPage, totalMyPages);
  const myCoursesStart = (currentMyPage - 1) * myCoursesPerPage;
  const paginatedVisibleCourses = visibleCourses.slice(
    myCoursesStart,
    myCoursesStart + myCoursesPerPage
  );

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    setPageState({ tab: nextTab, page: 1 });
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login', { replace: true });
  };

  const handleGenerateCertificate = (courseId) => {
    const result = generateCertificate(courseId);
    if (result.success && result.certificate) {
      setCertNotice({
        variant: 'success',
        message: result.message,
        certificateId: result.certificate.certificateId,
      });
    } else {
      setCertNotice({
        variant: 'warning',
        message: result.message || 'Certificate requirements not met yet.',
      });
    }
  };

  return (
    <div className="em-dash-shell d-flex min-vh-100">
      <DashboardSidebar
        onLogout={handleLogout}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      <div className="em-dash-content flex-grow-1 d-flex flex-column min-w-0">
        <DashboardHeader
          studentName={currentUser?.fullName}
          studentEmail={currentUser?.email}
          onOpenSidebar={() => setIsMobileSidebarOpen(true)}
        />

        <main className="flex-grow-1 p-3 p-md-4">
          <div className="container-fluid px-0 d-flex flex-column gap-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div>
                <h2 className="h4 fw-bold text-dark mb-1">My Courses</h2>
                <p className="text-muted small mb-0">
                  Manage your enrolled courses, track completion progress, and continue learning.
                </p>
              </div>
              <Link
                to="/courses"
                className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-2 align-self-start align-self-md-center fw-semibold"
              >
                <FaCompass size={13} aria-hidden="true" />
                <span>Explore More Courses</span>
              </Link>
            </div>

            {certNotice && (
              <div
                className={`alert alert-${certNotice.variant} d-flex flex-wrap align-items-center justify-content-between gap-2 small mb-0`}
                role="status"
              >
                <span className="d-inline-flex align-items-center gap-2">
                  <FaAward size={15} aria-hidden="true" />
                  <span>{certNotice.message}</span>
                </span>
                <div className="d-flex gap-2">
                  {certNotice.certificateId && (
                    <Link
                      to={`/certificate/${certNotice.certificateId}`}
                      className="btn btn-sm btn-success fw-semibold"
                    >
                      View Certificate
                    </Link>
                  )}
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setCertNotice(null)}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            <div className="em-mycourses-tabs d-flex flex-wrap gap-2" role="tablist" aria-label="Course progress filters">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                className={`btn em-tab-btn ${activeTab === 'all' ? 'em-tab-btn-active' : ''}`}
                onClick={() => handleTabChange('all')}
              >
                All Courses ({enrolledCourses.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'in-progress'}
                className={`btn em-tab-btn ${
                  activeTab === 'in-progress' ? 'em-tab-btn-active' : ''
                }`}
                onClick={() => handleTabChange('in-progress')}
              >
                In Progress ({inProgressCourses.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'completed'}
                className={`btn em-tab-btn ${
                  activeTab === 'completed' ? 'em-tab-btn-active' : ''
                }`}
                onClick={() => handleTabChange('completed')}
              >
                Completed ({completedCourses.length})
              </button>
            </div>

            {paginatedVisibleCourses.length > 0 ? (
              <>
                <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                  {paginatedVisibleCourses.map((entry) => {
                  const { course, enrolledAt, progressPercent } = entry;
                  const isCompleted = progressPercent === 100;
                  const quizSummary = getCourseQuizSummary(course.id);
                  const eligibility = isCertificateEligible(course.id);
                  const certificate = getCertificateByCourseId(course.id);

                  return (
                    <div className="col" key={course.id}>
                      <article className="card h-100 em-dash-card em-mycourse-card overflow-hidden">
                        <div className="em-mycourse-thumb-wrap">
                          <img
                            src={course.image}
                            alt={course.title}
                            className="em-mycourse-thumb"
                          />
                          {isCompleted && (
                            <span className="em-mycourse-completed-badge d-inline-flex align-items-center gap-1">
                              <FaCheckCircle size={11} aria-hidden="true" />
                              <span>Completed</span>
                            </span>
                          )}
                        </div>

                        <div className="card-body d-flex flex-column p-4">
                          <span className="em-mycourse-cat mb-2">{course.category}</span>
                          <h3 className="h5 fw-bold text-dark mb-2 em-dash-clamp-2">
                            {course.title}
                          </h3>

                          <p className="text-muted small d-flex align-items-center gap-2 mb-1">
                            <FaChalkboardTeacher size={13} aria-hidden="true" />
                            <span>{course.instructor}</span>
                          </p>

                          <p className="text-muted small d-flex align-items-center gap-2 mb-2">
                            <FaCalendarCheck size={12} aria-hidden="true" />
                            <span>Enrolled on {formatEnrollmentDate(enrolledAt)}</span>
                          </p>

                          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 small mb-3 p-2 rounded-2 bg-light border">
                            <span className="text-secondary d-inline-flex align-items-center gap-1">
                              <FaClipboardList size={12} className="text-primary" aria-hidden="true" />
                              <span>
                                Quizzes: <strong>{quizSummary.attemptedQuizzesCount}</strong>/
                                {quizSummary.totalQuizzes} attempted
                              </span>
                            </span>
                            {certificate ? (
                              <span className="badge text-bg-success d-inline-flex align-items-center gap-1">
                                <FaAward size={10} aria-hidden="true" />
                                <span>Certificate Earned</span>
                              </span>
                            ) : eligibility.eligible ? (
                              <span className="badge text-bg-primary">Certificate Ready</span>
                            ) : quizSummary.latestAttempt ? (
                              <span
                                className={`badge ${
                                  quizSummary.latestAttempt.status === 'passed'
                                    ? 'text-bg-success'
                                    : 'text-bg-danger'
                                }`}
                              >
                                Latest: {quizSummary.latestAttempt.percentage}%
                              </span>
                            ) : (
                              <span className="badge text-bg-light border text-secondary">
                                Certificate Locked
                              </span>
                            )}
                          </div>

                          <div className="mt-auto">
                            <div className="d-flex justify-content-between small mb-1">
                              <span className="text-muted">Course Progress</span>
                              <strong className={isCompleted ? 'text-success' : 'text-primary'}>
                                {progressPercent}%
                              </strong>
                            </div>
                            <div
                              className="progress em-dash-progress mb-3"
                              role="progressbar"
                              aria-valuenow={progressPercent}
                              aria-valuemin="0"
                              aria-valuemax="100"
                              aria-label={`${course.title} progress`}
                            >
                              <div
                                className={`progress-bar ${isCompleted ? 'bg-success' : ''}`}
                                style={{ width: `${progressPercent}%` }}
                              />
                            </div>

                            <div className="d-flex flex-wrap gap-2">
                              <Link
                                to={`/learn/${course.id}`}
                                className="btn btn-primary btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2 fw-semibold"
                              >
                                <FaPlayCircle size={13} aria-hidden="true" />
                                <span>
                                  {isCompleted ? 'Review Course' : 'Continue Learning'}
                                </span>
                              </Link>
                              <Link
                                to={`/course/${course.id}/quizzes`}
                                className="btn btn-outline-primary btn-sm fw-semibold"
                              >
                                View Quizzes
                              </Link>
                              <Link
                                to={`/course/${course.id}`}
                                className="btn btn-outline-secondary btn-sm fw-semibold"
                              >
                                View Course
                              </Link>
                            </div>

                            {certificate ? (
                              <Link
                                to={`/certificate/${certificate.certificateId}`}
                                className="btn btn-success btn-sm w-100 mt-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                              >
                                <FaAward size={13} aria-hidden="true" />
                                <span>View Certificate</span>
                              </Link>
                            ) : eligibility.eligible ? (
                              <button
                                type="button"
                                className="btn btn-outline-success btn-sm w-100 mt-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                                onClick={() => handleGenerateCertificate(course.id)}
                              >
                                <FaAward size={13} aria-hidden="true" />
                                <span>Generate Certificate</span>
                              </button>
                            ) : (
                              <div className="text-muted mt-2 em-cert-req-note">
                                Certificate requirement: {eligibility.reasons[0]}
                              </div>
                            )}

                            {!isCompleted && (
                              <button
                                type="button"
                                className="btn btn-link btn-sm p-0 mt-2 text-decoration-none em-demo-complete-btn"
                                onClick={() => updateCourseProgress(course.id, 100)}
                              >
                                Mark as Completed (Demo)
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
                </div>

                <Pagination
                  currentPage={currentMyPage}
                  totalPages={totalMyPages}
                  totalItems={totalMyCourses}
                  itemsPerPage={myCoursesPerPage}
                  itemLabel="enrolled courses"
                  onPageChange={(nextPage) => {
                    setPageState({
                      tab: activeTab,
                      page: Math.max(1, Math.min(nextPage, totalMyPages)),
                    });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </>
            ) : (
              <div className="card em-dash-card text-center p-5">
                <div className="em-empty-icon mx-auto mb-3" aria-hidden="true">
                  <FaBookOpen size={26} />
                </div>
                <h3 className="h5 fw-bold text-dark mb-2">
                  {enrolledCourses.length === 0
                    ? 'You have not enrolled in any courses yet'
                    : activeTab === 'completed'
                      ? 'No completed courses yet'
                      : 'No courses currently in progress'}
                </h3>
                <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '460px' }}>
                  {enrolledCourses.length === 0
                    ? 'Browse our catalog and click Enroll Now on any course to start building your learning library.'
                    : 'Switch tabs or explore additional courses to expand your learning progress.'}
                </p>
                <div className="d-flex justify-content-center gap-2 flex-wrap">
                  {enrolledCourses.length > 0 && activeTab !== 'all' && (
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={() => handleTabChange('all')}
                    >
                      View All Enrolled Courses
                    </button>
                  )}
                  <Link to="/courses" className="btn btn-primary">
                    Browse Courses
                  </Link>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default MyCoursesPage;
