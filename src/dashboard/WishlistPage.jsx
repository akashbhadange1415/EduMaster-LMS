import { useEffect, useState } from 'react';
import {
  FaChalkboardTeacher,
  FaCheckCircle,
  FaCompass,
  FaHeart,
  FaStar,
  FaTrashAlt,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLearning } from '../hooks/useLearning';
import DashboardHeader from './DashboardHeader';
import DashboardSidebar from './DashboardSidebar';
import './DashboardPage.css';
import './WishlistPage.css';

/**
 * Authenticated Wishlist page at /dashboard/wishlist.
 */
function WishlistPage() {
  const { currentUser, logoutUser } = useAuth();
  const {
    wishlistCourses,
    removeFromWishlist,
    enrollInCourse,
    isEnrolled,
  } = useLearning();
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleRemove = (course) => {
    removeFromWishlist(course.id);
    setFeedback({
      variant: 'info',
      message: `Removed "${course.title}" from your wishlist.`,
    });
  };

  const handleEnroll = (course) => {
    const result = enrollInCourse(course.id);
    setFeedback({
      variant: result.success ? 'success' : 'warning',
      message: result.message,
      showMyCoursesLink: result.success || result.alreadyEnrolled,
    });
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login', { replace: true });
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
                <h2 className="h4 fw-bold text-dark mb-1">My Wishlist</h2>
                <p className="text-muted small mb-0">
                  Saved favourite courses ({wishlistCourses.length}) ready whenever you want to enroll.
                </p>
              </div>
              <Link
                to="/courses"
                className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-2 align-self-start align-self-md-center fw-semibold"
              >
                <FaCompass size={13} aria-hidden="true" />
                <span>Browse Courses</span>
              </Link>
            </div>

            {feedback && (
              <div
                className={`alert alert-${feedback.variant} d-flex flex-wrap align-items-center justify-content-between gap-2 small mb-0`}
                role="status"
              >
                <div className="d-flex align-items-center gap-2">
                  <FaCheckCircle size={15} className="flex-shrink-0" aria-hidden="true" />
                  <span>{feedback.message}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  {feedback.showMyCoursesLink && (
                    <Link to="/dashboard/my-courses" className="btn btn-sm btn-success">
                      Go to My Courses
                    </Link>
                  )}
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setFeedback(null)}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {wishlistCourses.length > 0 ? (
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                {wishlistCourses.map((course) => {
                  const enrolled = isEnrolled(course.id);
                  const effectivePrice =
                    typeof course.discountedPrice === 'number'
                      ? course.discountedPrice
                      : course.price;
                  const isFree = effectivePrice === 0;
                  const hasDiscount =
                    !isFree &&
                    typeof course.discountedPrice === 'number' &&
                    course.discountedPrice < course.price;
                  const courseRating = Number(course.rating ?? 0);

                  return (
                    <div className="col" key={course.id}>
                      <article className="card h-100 em-dash-card em-wishlist-card overflow-hidden">
                        <div className="em-wishlist-thumb-wrap">
                          <img
                            src={course.image}
                            alt={course.title}
                            className="em-wishlist-thumb"
                          />
                        </div>

                        <div className="card-body d-flex flex-column p-4">
                          <h3 className="h5 fw-bold text-dark mb-2 em-dash-clamp-2">
                            {course.title}
                          </h3>

                          <p className="text-muted small d-flex align-items-center gap-2 mb-2">
                            <FaChalkboardTeacher size={13} aria-hidden="true" />
                            <span>{course.instructor}</span>
                          </p>

                          <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                            <div className="d-inline-flex align-items-center gap-1 small">
                              <FaStar className="text-warning" size={14} aria-hidden="true" />
                              <strong className="text-dark">{courseRating.toFixed(1)}</strong>
                              {typeof course.reviewsCount === 'number' && (
                                <span className="text-muted">
                                  ({course.reviewsCount.toLocaleString()})
                                </span>
                              )}
                            </div>

                            <div className="d-inline-flex align-items-baseline gap-2 flex-wrap">
                              {isFree ? (
                                <span className="fw-bold text-success fs-5">Free</span>
                              ) : hasDiscount ? (
                                <>
                                  <span className="fw-bold text-dark fs-5">
                                    RS {course.discountedPrice.toFixed(2)}
                                  </span>
                                  <span className="text-muted text-decoration-line-through small">
                                    RS {course.price.toFixed(2)}
                                  </span>
                                </>
                              ) : (
                                <span className="fw-bold text-dark fs-5">
                                  RS {course.price.toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="mt-auto d-flex flex-column gap-2 pt-3 border-top">
                            <div className="d-flex gap-2">
                              {enrolled ? (
                                <Link
                                  to="/dashboard/my-courses"
                                  className="btn btn-success btn-sm flex-grow-1 fw-semibold"
                                >
                                  Enrolled — View
                                </Link>
                              ) : (
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm flex-grow-1 fw-semibold"
                                  onClick={() => handleEnroll(course)}
                                >
                                  Enroll Now
                                </button>
                              )}
                              <Link
                                to={`/course/${course.id}`}
                                className="btn btn-outline-primary btn-sm fw-semibold"
                              >
                                View Details
                              </Link>
                            </div>

                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-2"
                              onClick={() => handleRemove(course)}
                            >
                              <FaTrashAlt size={12} aria-hidden="true" />
                              <span>Remove from Wishlist</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="card em-dash-card text-center p-5">
                <div className="em-wishlist-empty-icon mx-auto mb-3" aria-hidden="true">
                  <FaHeart size={24} />
                </div>
                <h3 className="h5 fw-bold text-dark mb-2">Your wishlist is empty</h3>
                <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '460px' }}>
                  Click the heart icon on any course card or course details page to save favourite
                  courses here for later.
                </p>
                <div>
                  <Link to="/courses" className="btn btn-primary">
                    Explore Courses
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

export default WishlistPage;
