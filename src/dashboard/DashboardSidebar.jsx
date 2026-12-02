import { useEffect } from 'react';
import {
  FaBookOpen,
  FaCertificate,
  FaCog,
  FaCompass,
  FaGraduationCap,
  FaHeart,
  FaHome,
  FaSignOutAlt,
  FaTachometerAlt,
  FaTimes,
  FaUser,
} from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import { dashboardSidebarItems } from './dashboardData';

const SIDEBAR_ICONS = {
  dashboard: FaTachometerAlt,
  courses: FaBookOpen,
  wishlist: FaHeart,
  certificates: FaCertificate,
  profile: FaUser,
  settings: FaCog,
};

/**
 * Collapsible student dashboard sidebar navigation.
 */
function DashboardSidebar({
  onSelectNav,
  onLogout,
  isOpen,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div
          className="em-dash-backdrop d-lg-none"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`em-dash-sidebar d-flex flex-column ${
          isOpen ? 'em-dash-sidebar-open' : ''
        }`}
        aria-label="Dashboard navigation"
      >
        <div className="em-dash-sidebar-top d-flex align-items-center justify-content-between px-4 py-3">
          <Link
            to="/"
            className="d-inline-flex align-items-center gap-2 em-dash-brand"
            onClick={onClose}
          >
            <span className="em-dash-brand-icon" aria-hidden="true">
              <FaGraduationCap size={19} />
            </span>
            <span>EduMaster</span>
          </Link>

          <button
            type="button"
            className="btn btn-sm btn-light d-lg-none"
            aria-label="Close sidebar"
            onClick={onClose}
          >
            <FaTimes size={14} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-grow-1 px-3 py-3">
          <p className="em-dash-nav-heading px-2 mb-2">Student Menu</p>
          <ul className="list-unstyled d-flex flex-column gap-1 mb-4">
            {dashboardSidebarItems.map((item) => {
              const IconComponent = SIDEBAR_ICONS[item.iconKey] || FaTachometerAlt;

              if (item.to) {
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/dashboard'}
                      className={({ isActive }) =>
                        `btn w-100 text-start d-flex align-items-center justify-content-between em-dash-nav-btn ${
                          isActive ? 'em-dash-nav-btn-active' : ''
                        }`
                      }
                      onClick={() => {
                        onSelectNav?.(item);
                        onClose();
                      }}
                    >
                      <span className="d-inline-flex align-items-center gap-2">
                        <IconComponent size={15} aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                    </NavLink>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className="btn w-100 text-start d-flex align-items-center justify-content-between em-dash-nav-btn"
                    onClick={() => {
                      onSelectNav?.(item);
                      onClose();
                    }}
                  >
                    <span className="d-inline-flex align-items-center gap-2">
                      <IconComponent size={15} aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.phaseNote && (
                      <span className="em-dash-nav-tag">Soon</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="em-dash-nav-heading px-2 mb-2">Explore</p>
          <ul className="list-unstyled d-flex flex-column gap-1 mb-0">
            <li>
              <Link
                to="/"
                className="btn w-100 text-start d-flex align-items-center gap-2 em-dash-nav-btn"
                onClick={onClose}
              >
                <FaHome size={15} aria-hidden="true" />
                <span>Homepage</span>
              </Link>
            </li>
            <li>
              <Link
                to="/courses"
                className="btn w-100 text-start d-flex align-items-center gap-2 em-dash-nav-btn"
                onClick={onClose}
              >
                <FaCompass size={15} aria-hidden="true" />
                <span>Browse Courses</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="p-3 border-top">
          <button
            type="button"
            className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold"
            onClick={onLogout}
          >
            <FaSignOutAlt size={14} aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default DashboardSidebar;
