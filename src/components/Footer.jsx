import { useState } from 'react';
import {
  FaEnvelope,
  FaFacebookF,
  FaGraduationCap,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { categoriesData } from '../data/categoriesData';
import { isConfiguredSocialUrl, socialLinks } from '../data/socialLinks';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

const CONTACT_EMAIL = 'akashbhadange1415@gmail.com';
const CONTACT_PHONE_DISPLAY = '+91 7028377787';
const CONTACT_PHONE_HREF = 'tel:+917028377787';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Courses', to: '/courses' },
  { label: 'Categories', to: '/courses#course-categories' },
  { label: 'About Us', to: '/#about' },
  { label: 'Contact', to: '/contact' },
];

const FOOTER_CATEGORIES = categoriesData.slice(0, 5);

const SOCIAL_ICONS = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
};

/**
 * Site footer with brand overview, quick navigation, popular categories,
 * clickable contact details, and centralized social media links.
 */
function Footer({ onSelectCategory }) {
  const [pendingSocialNotice, setPendingSocialNotice] = useState(null);

  const handleCategoryClick = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
  };

  const handlePlaceholderSocialClick = (social) => {
    setPendingSocialNotice((prev) =>
      prev?.id === social.id ? null : social
    );
  };

  return (
    <footer id="contact" className="em-footer mt-auto">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="d-inline-flex align-items-center gap-2 em-footer-brand mb-3">
              <span className="em-footer-brand-icon" aria-hidden="true">
                <FaGraduationCap size={20} />
              </span>
              <span>EduMaster</span>
            </Link>
            <p className="em-footer-text mb-4">
              EduMaster is a modern online learning management platform empowering learners worldwide
              with practical courses taught by industry experts.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-2" aria-label="Social media">
              {socialLinks.map((social) => {
                const IconComponent = SOCIAL_ICONS[social.id];
                if (!IconComponent) return null;

                const isConfigured = isConfiguredSocialUrl(social.url);

                if (isConfigured) {
                  return (
                    <a
                      key={social.id}
                      href={social.url.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`em-social-link em-social-${social.id}`}
                      aria-label={`Visit EduMaster on ${social.name} (opens in a new tab)`}
                      title={`EduMaster on ${social.name}`}
                    >
                      <IconComponent size={16} aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <button
                    key={social.id}
                    type="button"
                    className={`em-social-link em-social-${social.id}`}
                    aria-label={`${social.name} profile URL placeholder (not configured yet)`}
                    aria-pressed={pendingSocialNotice?.id === social.id}
                    title={`${social.name} — URL pending configuration`}
                    onClick={() => handlePlaceholderSocialClick(social)}
                  >
                    <IconComponent size={16} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {pendingSocialNotice && (
              <p className="em-social-placeholder-note small mt-2 mb-0" role="status">
                {pendingSocialNotice.placeholderNotice}
              </p>
            )}
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h3 className="em-footer-heading mb-3">Quick Links</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link to={link.to} className="em-footer-link">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="em-footer-link">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 col-6">
            <h3 className="em-footer-heading mb-3">Popular Categories</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/courses?category=${encodeURIComponent(category.name)}`}
                    className="em-footer-link"
                    onClick={() => handleCategoryClick(category.name)}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h3 className="em-footer-heading mb-3">Contact Us</h3>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0 em-footer-text">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="em-footer-contact-link d-inline-flex align-items-start gap-2"
                  aria-label={`Email ${CONTACT_EMAIL}`}
                >
                  <FaEnvelope
                    size={15}
                    className="mt-1 em-footer-contact-icon"
                    aria-hidden="true"
                  />
                  <span className="text-break">{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="em-footer-contact-link d-inline-flex align-items-center gap-2"
                  aria-label={`Call ${CONTACT_PHONE_DISPLAY}`}
                >
                  <FaPhoneAlt
                    size={14}
                    className="em-footer-contact-icon"
                    aria-hidden="true"
                  />
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="em-footer-bottom">
        <div className="container py-3 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 text-center text-sm-start">
          <p className="mb-0 small em-footer-copy">
            &copy; {CURRENT_YEAR} EduMaster. All rights reserved.
          </p>
          <p className="mb-0 small em-footer-copy">
            Online Learning Management System
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
