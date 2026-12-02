import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaBookOpen,
  FaCertificate,
  FaChalkboardTeacher,
  FaCheck,
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp,
  FaClock,
  FaExclamationTriangle,
  FaHeart,
  FaInfinity,
  FaPlayCircle,
  FaRegHeart,
  FaRegStar,
  FaSignal,
  FaStar,
  FaStarHalfAlt,
  FaUsers,
} from 'react-icons/fa';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { coursesData } from '../data/coursesData';
import { useLearning } from '../hooks/useLearning';
import './CourseDetailsPage.css';

/**
 * Renders 5-star icons matching a decimal rating.
 */
function DetailRatingStars({ rating }) {
  const safeRating = Number(rating ?? 0);
  const stars = [];
  for (let i = 1; i <= 5; i += 1) {
    if (safeRating >= i) {
      stars.push(<FaStar key={i} size={14} aria-hidden="true" />);
    } else if (safeRating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} size={14} aria-hidden="true" />);
    } else {
      stars.push(<FaRegStar key={i} size={14} aria-hidden="true" />);
    }
  }
  return (
    <span
      className="em-details-stars d-inline-flex align-items-center gap-1"
      aria-hidden="true"
    >
      {stars}
    </span>
  );
}

/**
 * Inner content for Course Details, keyed by course ID so UI state resets cleanly on navigation.
 */
function CourseDetailsContent({ courseId }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isEnrolled, isInWishlist, enrollInCourse, toggleWishlist } = useLearning();

  const course = coursesData.find((item) => item.id === courseId);

  const [openSectionIndex, setOpenSectionIndex] = useState(0);
  const [actionFeedback, setActionFeedback] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [courseId]);

  if (!course) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1 d-flex align-items-center py-5 bg-light">
          <div className="container">
            <div className="card em-not-found-card mx-auto text-center p-4 p-md-5">
              <div className="em-not-found-icon mx-auto mb-3" aria-hidden="true">
                <FaExclamationTriangle size={30} />
              </div>
              <h1 className="h2 fw-bold text-dark mb-2">Course Not Found</h1>
              <p className="text-muted mb-4">
                We couldn&apos;t find a course matching ID <code>{courseId}</code>. It may have been
                moved or the link may be incorrect.
              </p>
              <div>
                <Link
                  to="/courses"
                  className="btn btn-primary btn-lg d-inline-flex align-items-center gap-2"
                >
                  <FaArrowLeft size={14} aria-hidden="true" />
                  <span>Back to Courses</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const savedInWishlist = isInWishlist(course.id);

  const effectivePrice =
    typeof course.discountedPrice === 'number'
      ? course.discountedPrice
      : course.price;
  const isFree = effectivePrice === 0;
  const hasDiscount =
    !isFree &&
    typeof course.discountedPrice === 'number' &&
    course.discountedPrice < course.price;
  const studentTotal = course.students ?? course.studentsCount ?? 0;
  const courseRating = Number(course.rating ?? 0);
  const discountPercent = hasDiscount
    ? Math.round(((course.price - course.discountedPrice) / course.price) * 100)
    : 0;

  const toggleSection = (index) => {
    setOpenSectionIndex((prev) => (prev === index ? -1 : index));
  };

  const handleEnrollClick = () => {
    const result = enrollInCourse(course.id);
    if (result.requiresAuth) {
      navigate('/login', {
        state: {
          from: location,
          authNotice: result.message,
        },
      });
      return;
    }

    setActionFeedback({
      variant: result.success ? 'success' : 'info',
      message: result.message,
      showMyCourses: true,
    });
  };

  const handleWishlistClick = () => {
    const result = toggleWishlist(course.id);
    if (result.requiresAuth) {
      navigate('/login', {
        state: {
          from: location,
          authNotice: result.message,
        },
      });
      return;
    }

    setActionFeedback({
      variant: result.added ? 'success' : 'info',
      message: result.message,
      showWishlist: result.added,
    });
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1">
        <section className="em-course-hero">
          <div className="container">
            <nav aria-label="breadcrumb" className="mb-3">
              <ol className="breadcrumb mb-0 small">
                <li className="breadcrumb-item">
                  <Link to="/" className="em-hero-crumb-link">
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-item">
                  <Link to="/courses" className="em-hero-crumb-link">
                    Courses
                  </Link>
                </li>
                <li className="breadcrumb-item active text-light opacity-75" aria-current="page">
                  {course.category}
                </li>
              </ol>
            </nav>

            <div className="row g-4 align-items-center">
              <div className="col-lg-8">
                <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                  <Link
                    to={`/courses?category=${encodeURIComponent(course.category)}`}
                    className="em-details-cat-badge text-decoration-none"
                  >
                    {course.category}
                  </Link>
                  <span className="em-details-level-badge d-inline-flex align-items-center gap-1">
                    <FaSignal size={11} aria-hidden="true" />
                    <span>{course.level}</span>
                  </span>
                  {course.badge && (
                    <span className="em-details-highlight-badge">{course.badge}</span>
                  )}
                </div>

                <h1 className="em-course-details-title mb-3">{course.title}</h1>
                <p className="em-course-details-desc mb-4">{course.description}</p>

                <div className="d-flex flex-wrap align-items-center gap-3 gap-md-4 mb-3 small">
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-bold text-warning">{courseRating.toFixed(1)}</span>
                    <DetailRatingStars rating={courseRating} />
                    {typeof course.reviewsCount === 'number' && (
                      <span className="text-light opacity-75">
                        ({course.reviewsCount.toLocaleString()} ratings)
                      </span>
                    )}
                  </div>

                  <div className="d-flex align-items-center gap-2 text-light">
                    <FaUsers size={14} aria-hidden="true" />
                    <span>{studentTotal.toLocaleString()} students</span>
                  </div>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-3 gap-md-4 small text-light">
                  <span className="d-inline-flex align-items-center gap-2">
                    <FaChalkboardTeacher size={14} aria-hidden="true" />
                    <span>
                      Created by <strong>{course.instructor}</strong>
                    </span>
                  </span>
                  <span className="d-inline-flex align-items-center gap-2">
                    <FaClock size={14} aria-hidden="true" />
                    <span>{course.duration} total length</span>
                  </span>
                  <span className="d-inline-flex align-items-center gap-2">
                    <FaBookOpen size={14} aria-hidden="true" />
                    <span>{course.lectures} lectures</span>
                  </span>
                </div>
              </div>

              <div className="col-lg-4 d-lg-none">
                <div className="em-mobile-banner-wrapper">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="img-fluid rounded-3 w-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-light">
          <div className="container">
            <div className="row g-4 g-lg-5 align-items-start">
              <div className="col-lg-8 order-2 order-lg-1">
                <div className="card em-details-card p-4 mb-4">
                  <h2 className="h4 fw-bold text-dark mb-3">What You Will Learn</h2>
                  <div className="row g-3">
                    {course.whatYouWillLearn?.map((outcome) => (
                      <div className="col-md-6" key={outcome}>
                        <div className="d-flex align-items-start gap-2">
                          <FaCheck className="text-primary mt-1 flex-shrink-0" size={14} aria-hidden="true" />
                          <span className="em-details-list-text">{outcome}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card em-details-card p-4 mb-4">
                  <h2 className="h4 fw-bold text-dark mb-3">Course Requirements</h2>
                  <ul className="mb-0 ps-3 d-flex flex-column gap-2">
                    {course.requirements?.map((req) => (
                      <li key={req} className="em-details-list-text">
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card em-details-card p-4">
                  <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
                    <h2 className="h4 fw-bold text-dark mb-0">Course Curriculum</h2>
                    <span className="text-muted small">
                      {course.curriculum?.length || 0} sections &bull; {course.lectures} lectures &bull;{' '}
                      {course.duration}
                    </span>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    {course.curriculum?.map((section, index) => {
                      const isOpen = openSectionIndex === index;
                      const panelId = `course-section-${section.sectionId || index}`;

                      return (
                        <div className="em-curriculum-item" key={section.sectionId || index}>
                          <button
                            type="button"
                            className="em-curriculum-trigger w-100 d-flex flex-wrap justify-content-between align-items-center gap-2 text-start"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleSection(index)}
                          >
                            <div className="d-flex align-items-center gap-2 pe-2">
                              {isOpen ? (
                                <FaChevronUp size={12} className="text-primary flex-shrink-0" aria-hidden="true" />
                              ) : (
                                <FaChevronDown size={12} className="text-muted flex-shrink-0" aria-hidden="true" />
                              )}
                              <span className="fw-bold text-dark">{section.sectionTitle}</span>
                            </div>
                            <span className="text-muted small text-nowrap">
                              {section.lecturesCount} lectures &bull; {section.duration}
                            </span>
                          </button>

                          {isOpen && (
                            <ul id={panelId} className="list-unstyled mb-0 em-curriculum-lessons">
                              {(section.lessons || []).map((lesson, lessonIdx) => {
                                const lessonKey =
                                  typeof lesson === 'string' ? lesson : lesson.lessonId || lessonIdx;
                                const lessonTitle =
                                  typeof lesson === 'string' ? lesson : lesson.title;
                                const lessonDuration =
                                  typeof lesson === 'string' ? '' : lesson.duration;

                                return (
                                  <li
                                    key={lessonKey}
                                    className="d-flex align-items-center justify-content-between gap-2 py-2 em-curriculum-lesson"
                                  >
                                    <span className="d-flex align-items-center gap-2">
                                      <FaPlayCircle
                                        size={14}
                                        className="text-primary flex-shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span>{lessonTitle}</span>
                                    </span>
                                    {lessonDuration && (
                                      <span className="text-muted small text-nowrap">
                                        {lessonDuration}
                                      </span>
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <aside className="col-lg-4 order-1 order-lg-2">
                <div className="card em-enroll-sidebar-card">
                  <div className="d-none d-lg-block em-sidebar-thumb-wrap">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="card-img-top em-sidebar-thumb"
                    />
                  </div>

                  <div className="card-body p-4">
                    <div className="d-flex align-items-baseline gap-2 flex-wrap mb-3">
                      {isFree ? (
                        <span className="em-sidebar-price text-success">Free</span>
                      ) : hasDiscount ? (
                        <>
                          <span className="em-sidebar-price">
                            RS {course.discountedPrice.toFixed(2)}
                          </span>
                          <span className="em-sidebar-old-price">
                            RS {course.price.toFixed(2)}
                          </span>
                          <span className="badge text-bg-success ms-auto">
                            {discountPercent}% off
                          </span>
                        </>
                      ) : (
                        <span className="em-sidebar-price">RS {course.price.toFixed(2)}</span>
                      )}
                    </div>

                    <div className="d-grid gap-2 mb-3">
                      {enrolled ? (
                        <Link
                          to={`/learn/${course.id}`}
                          className="btn btn-primary btn-lg fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                        >
                          <FaPlayCircle size={16} aria-hidden="true" />
                          <span>Continue Learning</span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-primary btn-lg fw-semibold"
                          onClick={handleEnrollClick}
                        >
                          Enroll Now
                        </button>
                      )}

                      {enrolled && (
                        <Link
                          to="/dashboard/my-courses"
                          className="btn btn-outline-success btn-sm fw-semibold"
                        >
                          Enrolled — View in My Courses
                        </Link>
                      )}

                      <button
                        type="button"
                        className={`btn d-inline-flex align-items-center justify-content-center gap-2 fw-semibold ${
                          savedInWishlist ? 'btn-outline-danger' : 'btn-outline-dark'
                        }`}
                        aria-pressed={savedInWishlist}
                        onClick={handleWishlistClick}
                      >
                        {savedInWishlist ? (
                          <FaHeart className="text-danger" size={15} aria-hidden="true" />
                        ) : (
                          <FaRegHeart size={15} aria-hidden="true" />
                        )}
                        <span>
                          {savedInWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
                        </span>
                      </button>
                    </div>

                    {location.state?.enrollmentRequiredNotice && !enrolled && !actionFeedback && (
                      <div
                        className="alert alert-warning small py-2 px-3 mb-3"
                        role="status"
                      >
                        {location.state.enrollmentRequiredNotice}
                      </div>
                    )}

                    {actionFeedback && (
                      <div
                        className={`alert alert-${actionFeedback.variant} small py-2 px-3 mb-3`}
                        role="status"
                      >
                        <div className="d-flex align-items-start gap-2">
                          <FaCheckCircle size={14} className="mt-1 flex-shrink-0" aria-hidden="true" />
                          <div>
                            <div>{actionFeedback.message}</div>
                            {actionFeedback.showMyCourses && (
                              <Link
                                to="/dashboard/my-courses"
                                className="fw-semibold text-decoration-none d-inline-block mt-1"
                              >
                                View in My Courses &rarr;
                              </Link>
                            )}
                            {actionFeedback.showWishlist && (
                              <Link
                                to="/dashboard/wishlist"
                                className="fw-semibold text-decoration-none d-inline-block mt-1"
                              >
                                View Wishlist &rarr;
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    <h3 className="h6 fw-bold text-dark mb-3">This course includes:</h3>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-4 small text-secondary">
                      <li className="d-flex align-items-center gap-2">
                        <FaClock size={14} className="text-primary" aria-hidden="true" />
                        <span>{course.duration} on-demand video</span>
                      </li>
                      <li className="d-flex align-items-center gap-2">
                        <FaBookOpen size={14} className="text-primary" aria-hidden="true" />
                        <span>{course.lectures} structured lectures</span>
                      </li>
                      <li className="d-flex align-items-center gap-2">
                        <FaSignal size={14} className="text-primary" aria-hidden="true" />
                        <span>Level: {course.level}</span>
                      </li>
                      <li className="d-flex align-items-center gap-2">
                        <FaInfinity size={14} className="text-primary" aria-hidden="true" />
                        <span>Full lifetime access</span>
                      </li>
                      <li className="d-flex align-items-center gap-2">
                        <FaCertificate size={14} className="text-primary" aria-hidden="true" />
                        <span>Certificate of completion</span>
                      </li>
                    </ul>

                    <Link
                      to="/courses"
                      className="btn btn-outline-secondary w-100 d-inline-flex align-items-center justify-content-center gap-2"
                    >
                      <FaArrowLeft size={13} aria-hidden="true" />
                      <span>Browse All Courses</span>
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/**
 * Route wrapper for /course/:id.
 */
function CourseDetailsPage() {
  const { id } = useParams();
  return <CourseDetailsContent key={id} courseId={id} />;
}

export default CourseDetailsPage;
