import { useState } from 'react';
import {
  FaArrowRight,
  FaCertificate,
  FaClock,
  FaInfinity,
  FaUserTie,
} from 'react-icons/fa';
import { whyChooseData } from '../data/featuresData';
import FeatureDetailsModal from './FeatureDetailsModal';
import './WhyChooseSection.css';

const FEATURE_ICONS = {
  instructors: FaUserTie,
  lifetime: FaInfinity,
  flexible: FaClock,
  certificate: FaCertificate,
};

/**
 * Highlights key platform benefits in the interactive "Why Choose EduMaster?" section.
 */
function WhyChooseSection() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <section id="about" className="section-padding em-why-section">
      <div className="container">
        <div className="text-center mb-4 mb-md-5">
          <h2 className="section-heading h2 mb-2">Why Choose EduMaster?</h2>
          <p className="section-subheading mx-auto mb-0">
            Everything you need for a focused, practical, and rewarding online learning experience.
          </p>
        </div>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
          {whyChooseData.map((item) => {
            const IconComponent = FEATURE_ICONS[item.iconKey] || FaCertificate;

            return (
              <div className="col" key={item.id}>
                <button
                  type="button"
                  className="card h-100 w-100 text-start em-feature-card p-4"
                  aria-haspopup="dialog"
                  aria-label={`Learn more about ${item.title}`}
                  style={{
                    '--em-card-accent': item.accentColor,
                    '--em-card-tint': item.bgTint,
                    '--em-card-tint-hover': item.hoverBgTint,
                  }}
                  onClick={() => setSelectedFeature(item)}
                >
                  <div className="em-feature-icon mb-3" aria-hidden="true">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-muted small mb-0 em-feature-desc">
                    {item.description}
                  </p>
                  <span className="em-feature-learn-more mt-auto pt-3 d-inline-flex align-items-center gap-1">
                    <span>Learn More</span>
                    <FaArrowRight size={11} className="em-feature-arrow" aria-hidden="true" />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <FeatureDetailsModal
        feature={selectedFeature}
        onClose={() => setSelectedFeature(null)}
      />
    </section>
  );
}

export default WhyChooseSection;
