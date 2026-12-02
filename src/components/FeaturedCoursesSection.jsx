import { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import CourseCard from './CourseCard';
import Pagination from './Pagination';
import './FeaturedCoursesSection.css';

const HOME_COURSES_PER_PAGE = 6;

/**
 * Displays paginated courses with optional client-side category and search filtering.
 */
function FeaturedCoursesSection({
  searchQuery = '',
  selectedCategory = '',
  onResetFilters,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilter = Boolean(normalizedQuery || selectedCategory);
  const filterKey = `${normalizedQuery}::${selectedCategory}`;

  const [pageState, setPageState] = useState({ filterKey, page: 1 });

  const matchingCourses = coursesData.filter((course) => {
    const matchesCategory =
      !selectedCategory || course.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.instructor.toLowerCase().includes(normalizedQuery) ||
      course.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const totalItems = matchingCourses.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / HOME_COURSES_PER_PAGE));
  const rawPage = pageState.filterKey === filterKey ? pageState.page : 1;
  const currentPage = Math.min(rawPage, totalPages);
  const startIndex = (currentPage - 1) * HOME_COURSES_PER_PAGE;
  const displayedCourses = matchingCourses.slice(
    startIndex,
    startIndex + HOME_COURSES_PER_PAGE
  );

  const handlePageChange = (nextPage) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setPageState({ filterKey, page: clamped });
    const coursesEl = document.getElementById('courses');
    if (coursesEl) {
      coursesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="courses" className="section-padding em-courses-section">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 mb-md-5 gap-3">
          <div>
            <h2 className="section-heading h2 mb-2">Featured Courses</h2>
            <p className="section-subheading mb-0">
              Explore {coursesData.length} handpicked, top-rated courses designed to take you from
              fundamentals to job-ready mastery.
            </p>
          </div>

          {hasActiveFilter && (
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <span className="badge text-bg-light border text-dark py-2 px-3">
                Showing {totalItems} of {coursesData.length} courses
              </span>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                onClick={onResetFilters}
              >
                Show All Courses
              </button>
            </div>
          )}
        </div>

        {displayedCourses.length > 0 ? (
          <>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {displayedCourses.map((course) => (
                <div className="col" key={course.id}>
                  <CourseCard course={course} />
                </div>
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={HOME_COURSES_PER_PAGE}
              itemLabel="courses"
              onPageChange={handlePageChange}
            />

            <div className="text-center mt-4 pt-2">
              <Link
                to="/courses"
                className="btn btn-primary btn-lg em-view-all-btn d-inline-flex align-items-center gap-2"
              >
                <span>View All {coursesData.length} Courses</span>
                <FaArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </>
        ) : (
          <div className="card border text-center p-5 bg-white">
            <h3 className="h5 fw-bold text-dark mb-2">No matching courses found</h3>
            <p className="text-muted mb-3">
              Try adjusting your search keywords or clearing the category filter.
            </p>
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onResetFilters}
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedCoursesSection;
