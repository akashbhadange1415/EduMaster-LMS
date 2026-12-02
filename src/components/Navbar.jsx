import { useEffect, useState } from 'react';
import {
  FaGraduationCap,
  FaSearch,
  FaSignOutAlt,
  FaTachometerAlt,
  FaTimes,
  FaUserCircle,
} from 'react-icons/fa';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Navbar.css';

/**
 * Sticky responsive top navigation bar for EduMaster.
 */
function Navbar({ searchQuery, onSearchChange }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, logoutUser } = useAuth();

  const isControlled = typeof onSearchChange === 'function';
  const currentQuery = isControlled ? (searchQuery ?? '') : localQuery;

  const isCategoriesHashActive =
    location.pathname === '/courses' && location.hash === '#course-categories';

  const handleQueryUpdate = (nextValue) => {
    if (isControlled) {
      onSearchChange(nextValue);
    } else {
      setLocalQuery(nextValue);
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = currentQuery.trim();

    if (location.pathname === '/courses') {
      const allCoursesEl = document.getElementById('all-courses');
      if (allCoursesEl) {
        allCoursesEl.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const targetUrl = trimmed
        ? `/courses?search=${encodeURIComponent(trimmed)}`
        : '/courses';
      navigate(targetUrl);
    }

    setIsMenuOpen(false);
  };

  const handleClearSearch = () => {
    handleQueryUpdate('');
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleHomeClick = () => {
    setIsMenuOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    logoutUser();
    setIsMenuOpen(false);
  };

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky-top em-navbar-wrapper">
      <nav className="navbar navbar-expand-lg bg-white em-navbar" aria-label="Main navigation">
        <div className="container-xxl px-3 px-lg-4">
          <Link
            className="navbar-brand d-flex align-items-center gap-2 em-brand"
            to="/"
            onClick={handleHomeClick}
          >
            <span className="em-brand-icon" aria-hidden="true">
              <FaGraduationCap size={20} />
            </span>
            <span className="em-brand-text">EduMaster</span>
          </Link>

          <button
            className="navbar-toggler em-toggler"
            type="button"
            aria-controls="eduMasterNavbar"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div
            className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}
            id="eduMasterNavbar"
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3 gap-lg-1">
              <li className="nav-item">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `nav-link em-nav-link ${
                      isActive && location.hash !== '#about' ? 'em-nav-link-active' : ''
                    }`
                  }
                  onClick={handleHomeClick}
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/courses"
                  className={({ isActive }) =>
                    `nav-link em-nav-link ${
                      isActive && !isCategoriesHashActive ? 'em-nav-link-active' : ''
                    }`
                  }
                  onClick={handleNavClick}
                >
                  Explore Courses
                </NavLink>
              </li>

              <li className="nav-item">
                <Link
                  to={
                    location.pathname === '/courses'
                      ? `/courses${location.search}#course-categories`
                      : '/courses#course-categories'
                  }
                  className={`nav-link em-nav-link ${
                    isCategoriesHashActive ? 'em-nav-link-active' : ''
                  }`}
                  onClick={handleNavClick}
                >
                  Categories
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/#about"
                  className={`nav-link em-nav-link ${
                    location.pathname === '/' && location.hash === '#about'
                      ? 'em-nav-link-active'
                      : ''
                  }`}
                  onClick={handleNavClick}
                >
                  About
                </Link>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `nav-link em-nav-link ${isActive ? 'em-nav-link-active' : ''}`
                  }
                  onClick={handleNavClick}
                >
                  Contact
                </NavLink>
              </li>
            </ul>

            <form
              className="d-flex em-search-form my-2 my-lg-0 me-lg-3"
              role="search"
              onSubmit={handleSearchSubmit}
            >
              <div className="input-group em-search-group">
                <span className="input-group-text em-search-icon" aria-hidden="true">
                  <FaSearch size={14} />
                </span>
                <input
                  type="text"
                  className="form-control em-search-input"
                  placeholder="Search courses..."
                  aria-label="Search courses"
                  value={currentQuery}
                  onChange={(e) => handleQueryUpdate(e.target.value)}
                />
                {currentQuery && (
                  <button
                    type="button"
                    className="btn em-search-clear-btn"
                    aria-label="Clear search"
                    onClick={handleClearSearch}
                  >
                    <FaTimes size={12} aria-hidden="true" />
                  </button>
                )}
              </div>
            </form>

            {isAuthenticated && currentUser ? (
              <div className="d-flex align-items-center gap-2 pt-2 pt-lg-0 flex-wrap">
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `btn btn-outline-primary em-btn-dashboard d-inline-flex align-items-center gap-1 ${
                      isActive ? 'active' : ''
                    }`
                  }
                  onClick={handleNavClick}
                >
                  <FaTachometerAlt size={13} aria-hidden="true" />
                  <span>Dashboard</span>
                </NavLink>
                <NavLink
                  to="/dashboard/profile"
                  className="em-user-badge d-inline-flex align-items-center gap-2 text-decoration-none"
                  title="View My Profile"
                  onClick={handleNavClick}
                >
                  {currentUser.avatarUrl ? (
                    <img
                      src={currentUser.avatarUrl}
                      alt=""
                      aria-hidden="true"
                      className="em-navbar-avatar flex-shrink-0"
                    />
                  ) : (
                    <FaUserCircle size={18} className="text-primary flex-shrink-0" aria-hidden="true" />
                  )}
                  <span className="em-user-name">{currentUser.fullName}</span>
                </NavLink>
                <button
                  type="button"
                  className="btn btn-outline-danger em-btn-logout d-inline-flex align-items-center gap-1"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt size={13} aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2 pt-2 pt-lg-0">
                <Link
                  to="/login"
                  className="btn btn-outline-dark em-btn-login"
                  onClick={handleNavClick}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary em-btn-signup"
                  onClick={handleNavClick}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
