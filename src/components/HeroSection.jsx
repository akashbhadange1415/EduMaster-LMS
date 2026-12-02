import { FaArrowRight, FaBookOpen, FaPlayCircle, FaStar, FaUserGraduate } from 'react-icons/fa';
import './HeroSection.css';

/**
 * Hero banner section for the EduMaster homepage.
 */
function HeroSection() {
  return (
    <section id="home" className="em-hero-section">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <span className="em-hero-badge d-inline-flex align-items-center gap-2 mb-3">
              <FaBookOpen size={14} aria-hidden="true" />
              <span>Trusted Online Learning Platform</span>
            </span>

            <h1 className="em-hero-title mb-3">
              Unlock Your Potential with Online Learning
            </h1>

            <p className="em-hero-subtitle mb-4">
              Master in-demand programming, data science, design, and marketing skills through
              expert-led courses built for real-world career growth.
            </p>

            <div className="d-flex flex-wrap gap-3 mb-4">
              <a
                href="#courses"
                className="btn btn-primary btn-lg em-hero-btn-primary d-inline-flex align-items-center gap-2"
              >
                <span>Explore Courses</span>
                <FaArrowRight size={14} aria-hidden="true" />
              </a>
              <a
                href="#categories"
                className="btn btn-outline-dark btn-lg em-hero-btn-secondary d-inline-flex align-items-center gap-2"
              >
                <FaPlayCircle size={16} aria-hidden="true" />
                <span>Start Learning</span>
              </a>
            </div>

            <div className="em-hero-stats d-flex flex-wrap gap-4 pt-2">
              <div className="d-flex align-items-center gap-2">
                <span className="em-hero-stat-icon" aria-hidden="true">
                  <FaUserGraduate size={16} />
                </span>
                <div>
                  <strong className="d-block text-dark lh-sm">120,000+</strong>
                  <small className="text-muted">Active Learners</small>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <span className="em-hero-stat-icon" aria-hidden="true">
                  <FaBookOpen size={16} />
                </span>
                <div>
                  <strong className="d-block text-dark lh-sm">450+</strong>
                  <small className="text-muted">Quality Courses</small>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <span className="em-hero-stat-icon em-hero-stat-amber" aria-hidden="true">
                  <FaStar size={16} />
                </span>
                <div>
                  <strong className="d-block text-dark lh-sm">4.8 / 5.0</strong>
                  <small className="text-muted">Student Rating</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="em-hero-image-card">
              <img
                src="/images/hero-learning.jpg"
                alt="Student learning online on EduMaster platform"
                className="img-fluid em-hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
