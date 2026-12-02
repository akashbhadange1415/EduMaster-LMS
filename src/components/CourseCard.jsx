import { useEffect, useRef, useState } from 'react';
import {
  FaChalkboardTeacher,
  FaHeart,
  FaRegHeart,
  FaRegStar,
  FaSignal,
  FaStar,
  FaStarHalfAlt,
  FaUsers,
} from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLearning } from '../hooks/useLearning';
import './CourseCard.css';

/**
 * Renders 5-star icons matching a decimal rating.
 */
function RatingStars({ rating }) {
  const safeRating = Number(rating ?? 0);
  const stars = [];
  for (let i = 1; i <= 5; i += 1) {
    if (safeRating >= i) {
      stars.push(<FaStar key={i} size={13} aria-hidden="true" />);
    } else if (safeRating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} size={13} aria-hidden="true" />);
    } else {
      stars.push(<FaRegStar key={i} size={13} aria-hidden="true" />);
    }
  }
  return (
    <span
      className="em-course-stars d-inline-flex align-items-center gap-1"
      aria-hidden="true"
    >
      {stars}
    </span>
  );
}

/**
 * Reusable course card displaying course metadata, pricing, wishlist button, and action link.
 */
function CourseCard({ course }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isInWishlist, isEnrolled, toggleWishlist } = useLearning();
  const [wishlistFeedback, setWishlistFeedback] = useState('');
  const feedbackTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const thumbnailSrc = course.image || course.thumbnail;
  const studentTotal = course.students ?? course.studentsCount ?? 0;
  const finalDiscountedPrice = course.discountedPrice ?? course.discountPrice ?? null;
  const effectivePrice = finalDiscountedPrice !== null ? finalDiscountedPrice : course.price;
  const isFree = effectivePrice === 0;
  const hasDiscount =
    !isFree && finalDiscountedPrice !== null && finalDiscountedPrice < course.price;

  const savedInWishlist = isInWishlist(course.id);
  const enrolled = isEnrolled(course.id);

  const handleWishlistClick = (event) => {
    event.preventDefault();
    event.stopPropagation();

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

    setWishlistFeedback(result.added ? 'Saved to wishlist' : 'Removed from wishlist');
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = setTimeout(() => {
      setWishlistFeedback('');
    }, 2000);
  };

  return (
    <article className="card h-100 em-course-card">
      <div className="em-course-thumb-wrapper">
        <Link
          to={`/course/${course.id}`}
          className="d-block w-100 h-100"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={thumbnailSrc}
            className="card-img-top em-course-thumb"
            alt=""
          />
        </Link>
        {course.badge && <span className="em-course-badge">{course.badge}</span>}
        <button
          type="button"
          className={`btn em-wishlist-icon-btn ${
            savedInWishlist ? 'em-wishlist-icon-btn-active' : ''
          }`}
          aria-label={
            savedInWishlist
              ? `Remove ${course.title} from wishlist`
              : `Add ${course.title} to wishlist`
          }
          aria-pressed={savedInWishlist}
          onClick={handleWishlistClick}
        >
          {savedInWishlist ? (
            <FaHeart size={15} aria-hidden="true" />
          ) : (
            <FaRegHeart size={15} aria-hidden="true" />
          )}
        </button>
        {wishlistFeedback && (
          <span className="em-wishlist-toast" role="status">
            {wishlistFeedback}
          </span>
        )}
      </div>

      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-2 flex-wrap">
          <span className="em-course-category">{course.category}</span>
          {course.level && (
            <span className="em-course-level d-inline-flex align-items-center gap-1">
              <FaSignal size={11} aria-hidden="true" />
              <span>{course.level}</span>
            </span>
          )}
        </div>

        <h3 className="h5 fw-bold em-course-title mb-2">
          <Link to={`/course/${course.id}`} className="text-decoration-none text-reset">
            {course.title}
          </Link>
        </h3>

        <p className="em-course-instructor d-flex align-items-center gap-2 mb-2">
          <FaChalkboardTeacher size={14} aria-hidden="true" />
          <span>{course.instructor}</span>
        </p>

        <div className="d-flex align-items-center gap-2 mb-2">
          <span className="fw-bold em-course-rating-score">
            {Number(course.rating ?? 0).toFixed(1)}
          </span>
          <RatingStars rating={course.rating} />
          {typeof course.reviewsCount === 'number' && (
            <span className="text-muted small">
              ({course.reviewsCount.toLocaleString()})
            </span>
          )}
        </div>

        <p className="text-muted small d-flex align-items-center gap-2 mb-3">
          <FaUsers size={14} aria-hidden="true" />
          <span>{studentTotal.toLocaleString()} students</span>
          {enrolled && (
            <span className="badge text-bg-success ms-auto">Enrolled</span>
          )}
        </p>

        <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between gap-2 flex-wrap">
          <div className="d-flex align-items-baseline gap-2 flex-wrap">
            {isFree ? (
              <span className="em-course-price text-success">Free</span>
            ) : hasDiscount ? (
              <>
                <span className="em-course-price">RS {finalDiscountedPrice.toFixed(2)}</span>
                <span className="em-course-old-price">RS {course.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="em-course-price">RS {course.price.toFixed(2)}</span>
            )}
          </div>

          <Link
            to={`/course/${course.id}`}
            className="btn btn-outline-primary em-course-details-btn"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
