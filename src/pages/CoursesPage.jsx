import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  FaBookOpen,
  FaBullhorn,
  FaChartBar,
  FaCode,
  FaFilter,
  FaJava,
  FaLayerGroup,
  FaPalette,
  FaPython,
  FaSearch,
  FaSortAmountDown,
  FaStar,
  FaTimes,
} from 'react-icons/fa';
import CourseCard from '../components/CourseCard';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Pagination from '../components/Pagination';
import { categoriesData } from '../data/categoriesData';
import { coursesData } from '../data/coursesData';
import './CoursesPage.css';

const CATEGORY_ICONS = {
  code: FaCode,
  java: FaJava,
  python: FaPython,
  data: FaChartBar,
  design: FaPalette,
  marketing: FaBullhorn,
};

const PRICE_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'free', label: 'Free' },
  { value: 'paid', label: 'Paid' },
];

const RATING_OPTIONS = [
  { value: '0', label: 'All Ratings' },
  { value: '4.5', label: '4.5 and above' },
  { value: '4.0', label: '4.0 and above' },
  { value: '3.5', label: '3.5 and above' },
];

const LEVEL_OPTIONS = ['Beginner', 'Intermediate', 'Advanced'];

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'highest-rated', label: 'Highest Rated' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
];

const CATALOG_COURSES_PER_PAGE = 9;

/**
 * Returns the effective checkout price for a course.
 */
function getEffectivePrice(course) {
  if (course.discountedPrice !== null && course.discountedPrice !== undefined) {
    return course.discountedPrice;
  }
  return course.price;
}

/**
 * Full course catalog page with category navigation, search, multi-filters, and sorting at /courses.
 */
function CoursesPage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  const [priceFilter, setPriceFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('0');
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [sortBy, setSortBy] = useState('popular');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filterKey = `${selectedCategory}::${searchQuery.trim().toLowerCase()}::${priceFilter}::${ratingFilter}::${selectedLevels.join(',')}::${sortBy}`;
  const [pageState, setPageState] = useState({ filterKey, page: 1 });
  const prevHashRef = useRef(location.hash);

  useEffect(() => {
    const prevHash = prevHashRef.current;
    prevHashRef.current = location.hash;

    if (location.hash === '#course-categories') {
      const categoryEl = document.getElementById('course-categories');
      if (categoryEl) {
        categoryEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (location.hash === '#contact') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (!prevHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  const updateSearchParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    });
    setSearchParams(next, { replace: true });
  };

  const handleCategorySelect = (categoryName) => {
    updateSearchParams({ category: categoryName });
  };

  const handleSearchChange = (nextQuery) => {
    updateSearchParams({ search: nextQuery });
  };

  const handleClearSearch = () => {
    updateSearchParams({ search: '' });
  };

  const handleLevelToggle = (level) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((item) => item !== level) : [...prev, level]
    );
  };

  const handleResetFilters = () => {
    setPriceFilter('all');
    setRatingFilter('0');
    setSelectedLevels([]);
    setSortBy('popular');
    setSearchParams({}, { replace: true });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const minRating = Number(ratingFilter);

  const filteredCourses = coursesData.filter((course) => {
    const matchesCategory =
      !selectedCategory || course.category === selectedCategory;

    const matchesQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.instructor.toLowerCase().includes(normalizedQuery) ||
      course.category.toLowerCase().includes(normalizedQuery);

    const effectivePrice = getEffectivePrice(course);
    const matchesPrice =
      priceFilter === 'all' ||
      (priceFilter === 'free' && effectivePrice === 0) ||
      (priceFilter === 'paid' && effectivePrice > 0);

    const matchesRating = course.rating >= minRating;

    const matchesLevel =
      selectedLevels.length === 0 || selectedLevels.includes(course.level);

    return (
      matchesCategory &&
      matchesQuery &&
      matchesPrice &&
      matchesRating &&
      matchesLevel
    );
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === 'highest-rated') {
      return b.rating - a.rating || (b.reviewsCount || 0) - (a.reviewsCount || 0);
    }
    if (sortBy === 'price-low-high') {
      return getEffectivePrice(a) - getEffectivePrice(b);
    }
    if (sortBy === 'price-high-low') {
      return getEffectivePrice(b) - getEffectivePrice(a);
    }
    return b.students - a.students;
  });

  const hasActiveFilters = Boolean(
    selectedCategory ||
      normalizedQuery ||
      priceFilter !== 'all' ||
      ratingFilter !== '0' ||
      selectedLevels.length > 0
  );

  const getCategoryCourseCount = (categoryName) =>
    coursesData.filter((course) => course.category === categoryName).length;

  const totalCatalogItems = sortedCourses.length;
  const totalCatalogPages = Math.max(
    1,
    Math.ceil(totalCatalogItems / CATALOG_COURSES_PER_PAGE)
  );
  const rawCatalogPage = pageState.filterKey === filterKey ? pageState.page : 1;
  const currentCatalogPage = Math.min(rawCatalogPage, totalCatalogPages);
  const catalogStartIndex = (currentCatalogPage - 1) * CATALOG_COURSES_PER_PAGE;
  const paginatedCourses = sortedCourses.slice(
    catalogStartIndex,
    catalogStartIndex + CATALOG_COURSES_PER_PAGE
  );

  const handleCatalogPageChange = (nextPage) => {
    const clamped = Math.max(1, Math.min(nextPage, totalCatalogPages));
    setPageState({ filterKey, page: clamped });
    const allCoursesEl = document.getElementById('all-courses');
    if (allCoursesEl) {
      allCoursesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar searchQuery={searchQuery} onSearchChange={handleSearchChange} />

      <main className="flex-grow-1">
        <section className="em-courses-page-header">
          <div className="container">
            <nav aria-label="breadcrumb" className="mb-3">
              <ol className="breadcrumb mb-0 small">
                <li className="breadcrumb-item">
                  <Link to="/" className="em-breadcrumb-link">
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Courses
                </li>
              </ol>
            </nav>

            <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3">
              <div>
                <h1 className="em-courses-page-title mb-2">Explore Our Courses</h1>
                <p className="em-courses-page-subtitle mb-0">
                  Discover practical, instructor-led courses across development, data science,
                  design, and digital marketing.
                </p>
              </div>

              <div className="em-total-courses-pill d-inline-flex align-items-center gap-2 align-self-start align-self-lg-end">
                <FaBookOpen size={16} aria-hidden="true" />
                <span>
                  <strong>{coursesData.length}</strong> Total Courses Available
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="course-categories" className="em-category-nav-section">
          <div className="container">
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
              <h2 className="h5 fw-bold text-dark mb-0">Browse by Category</h2>
              <span className="text-muted small">
                {selectedCategory
                  ? `Filtered by: ${selectedCategory}`
                  : 'Showing all 6 categories'}
              </span>
            </div>

            <div className="d-flex flex-wrap gap-2" role="group" aria-label="Course categories">
              <button
                type="button"
                aria-pressed={selectedCategory === ''}
                className={`btn em-cat-filter-btn ${
                  selectedCategory === '' ? 'em-cat-filter-btn-active' : ''
                }`}
                onClick={() => handleCategorySelect('')}
              >
                <span
                  className="em-cat-btn-icon"
                  style={{
                    '--em-cat-accent': '#2563eb',
                    '--em-cat-bg': '#eff6ff',
                  }}
                  aria-hidden="true"
                >
                  <FaLayerGroup size={15} />
                </span>
                <span>All Courses</span>
                <span className="em-cat-count">{coursesData.length}</span>
              </button>

              {categoriesData.map((category) => {
                const IconComponent = CATEGORY_ICONS[category.iconKey] || FaCode;
                const isSelected = selectedCategory === category.name;
                const count = getCategoryCourseCount(category.name);

                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={`btn em-cat-filter-btn ${
                      isSelected ? 'em-cat-filter-btn-active' : ''
                    }`}
                    onClick={() => handleCategorySelect(category.name)}
                  >
                    <span
                      className="em-cat-btn-icon"
                      style={{
                        '--em-cat-accent': category.accentColor,
                        '--em-cat-bg': category.bgTint,
                      }}
                      aria-hidden="true"
                    >
                      <IconComponent size={15} />
                    </span>
                    <span>{category.name}</span>
                    <span className="em-cat-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="all-courses" className="section-padding em-all-courses-section">
          <div className="container">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
              <div>
                <h2 className="section-heading h3 mb-1">
                  {selectedCategory ? `${selectedCategory} Courses` : 'All Courses'}
                </h2>
                <p className="text-muted small mb-0">
                  Showing {sortedCourses.length} of {coursesData.length} courses
                </p>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline-dark d-lg-none d-inline-flex align-items-center gap-2"
                  aria-expanded={showMobileFilters}
                  aria-controls="courseFilterSidebar"
                  onClick={() => setShowMobileFilters((prev) => !prev)}
                >
                  <FaFilter size={13} aria-hidden="true" />
                  <span>{showMobileFilters ? 'Hide Filters' : 'Filters'}</span>
                </button>

                <div className="d-inline-flex align-items-center gap-2">
                  <label
                    htmlFor="courseSortSelect"
                    className="small fw-semibold text-dark d-inline-flex align-items-center gap-1 text-nowrap mb-0"
                  >
                    <FaSortAmountDown size={13} aria-hidden="true" />
                    <span>Sort by:</span>
                  </label>
                  <select
                    id="courseSortSelect"
                    className="form-select form-select-sm em-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {normalizedQuery && (
              <div className="em-active-search-bar d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
                <span className="small text-dark d-inline-flex align-items-center gap-2">
                  <FaSearch size={13} className="text-primary" aria-hidden="true" />
                  <span>
                    Search results for <strong>&ldquo;{searchQuery.trim()}&rdquo;</strong>
                  </span>
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
                  onClick={handleClearSearch}
                >
                  <FaTimes size={11} aria-hidden="true" />
                  <span>Clear Search</span>
                </button>
              </div>
            )}

            <div className="row g-4 align-items-start">
              <aside
                id="courseFilterSidebar"
                className={`col-lg-3 ${showMobileFilters ? 'd-block' : 'd-none d-lg-block'}`}
                aria-label="Course filters"
              >
                <div className="card em-filter-sidebar p-4">
                  <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
                    <h3 className="h6 fw-bold text-dark mb-0 d-inline-flex align-items-center gap-2">
                      <FaFilter size={13} className="text-primary" aria-hidden="true" />
                      <span>Filter Courses</span>
                    </h3>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
                        onClick={handleResetFilters}
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  <div className="mb-4">
                    <h4 className="em-filter-group-title mb-2">Category</h4>
                    <div className="d-flex flex-column gap-2">
                      <label className="form-check em-filter-option">
                        <input
                          type="radio"
                          name="sidebarCategory"
                          className="form-check-input"
                          checked={selectedCategory === ''}
                          onChange={() => handleCategorySelect('')}
                        />
                        <span className="form-check-label">All Categories</span>
                      </label>
                      {categoriesData.map((category) => (
                        <label className="form-check em-filter-option" key={category.id}>
                          <input
                            type="radio"
                            name="sidebarCategory"
                            className="form-check-input"
                            checked={selectedCategory === category.name}
                            onChange={() => handleCategorySelect(category.name)}
                          />
                          <span className="form-check-label">{category.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="em-filter-group-title mb-2">Price</h4>
                    <div className="d-flex flex-column gap-2">
                      {PRICE_OPTIONS.map((option) => (
                        <label className="form-check em-filter-option" key={option.value}>
                          <input
                            type="radio"
                            name="priceFilter"
                            className="form-check-input"
                            checked={priceFilter === option.value}
                            onChange={() => setPriceFilter(option.value)}
                          />
                          <span className="form-check-label">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="em-filter-group-title mb-2">Rating</h4>
                    <div className="d-flex flex-column gap-2">
                      {RATING_OPTIONS.map((option) => (
                        <label className="form-check em-filter-option" key={option.value}>
                          <input
                            type="radio"
                            name="ratingFilter"
                            className="form-check-input"
                            checked={ratingFilter === option.value}
                            onChange={() => setRatingFilter(option.value)}
                          />
                          <span className="form-check-label d-inline-flex align-items-center gap-1">
                            {option.value !== '0' && (
                              <FaStar size={12} className="text-warning" aria-hidden="true" />
                            )}
                            <span>{option.label}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="em-filter-group-title mb-2">Course Level</h4>
                    <div className="d-flex flex-column gap-2">
                      {LEVEL_OPTIONS.map((level) => (
                        <label className="form-check em-filter-option" key={level}>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={selectedLevels.includes(level)}
                            onChange={() => handleLevelToggle(level)}
                          />
                          <span className="form-check-label">{level}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline-primary w-100 fw-semibold"
                    onClick={handleResetFilters}
                    disabled={!hasActiveFilters && sortBy === 'popular'}
                  >
                    Clear All Filters
                  </button>
                </div>
              </aside>

              <div className="col-lg-9">
                {paginatedCourses.length > 0 ? (
                  <>
                    <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                      {paginatedCourses.map((course) => (
                        <div className="col" key={course.id}>
                          <CourseCard course={course} />
                        </div>
                      ))}
                    </div>

                    <Pagination
                      currentPage={currentCatalogPage}
                      totalPages={totalCatalogPages}
                      totalItems={totalCatalogItems}
                      itemsPerPage={CATALOG_COURSES_PER_PAGE}
                      itemLabel="courses"
                      onPageChange={handleCatalogPageChange}
                    />
                  </>
                ) : (
                  <div className="card border text-center p-5 bg-white">
                    <h3 className="h5 fw-bold text-dark mb-2">No Courses Found</h3>
                    <p className="text-muted mb-4">
                      No courses matched your current search or selected filters. Try adjusting
                      your criteria or resetting all filters.
                    </p>
                    <div className="d-flex justify-content-center gap-2 flex-wrap">
                      {normalizedQuery && (
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={handleClearSearch}
                        >
                          Clear Search
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleResetFilters}
                      >
                        Clear All Filters
                      </button>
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

export default CoursesPage;
