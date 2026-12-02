import {
  FaBullhorn,
  FaChartBar,
  FaCode,
  FaJava,
  FaPalette,
  FaPython,
} from 'react-icons/fa';
import { categoriesData } from '../data/categoriesData';
import './CategoriesSection.css';

const CATEGORY_ICONS = {
  code: FaCode,
  java: FaJava,
  python: FaPython,
  data: FaChartBar,
  design: FaPalette,
  marketing: FaBullhorn,
};

/**
 * Displays popular course categories in a responsive grid.
 */
function CategoriesSection({ selectedCategory, onSelectCategory }) {
  const handleCategoryClick = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(selectedCategory === categoryName ? '' : categoryName);
      const coursesSection = document.getElementById('courses');
      if (coursesSection) {
        coursesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="categories" className="section-padding bg-white">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 mb-md-5 gap-2">
          <div>
            <h2 className="section-heading h2 mb-2">Popular Categories</h2>
            <p className="section-subheading mb-0">
              Explore structured learning paths across the fastest-growing technical and creative fields.
            </p>
          </div>
          {selectedCategory && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary align-self-start align-self-md-end"
              onClick={() => onSelectCategory('')}
            >
              Clear Filter
            </button>
          )}
        </div>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {categoriesData.map((category) => {
            const IconComponent = CATEGORY_ICONS[category.iconKey] || FaCode;
            const isSelected = selectedCategory === category.name;

            return (
              <div className="col" key={category.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  className={`card h-100 w-100 text-start em-category-card ${
                    isSelected ? 'em-category-card-active' : ''
                  }`}
                  onClick={() => handleCategoryClick(category.name)}
                >
                  <div className="card-body d-flex align-items-center gap-3 p-4">
                    <div
                      className="em-category-icon"
                      style={{
                        backgroundColor: category.bgTint,
                        color: category.accentColor,
                      }}
                      aria-hidden="true"
                    >
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <h3 className="h5 fw-bold text-dark mb-1">{category.name}</h3>
                      <p className="text-muted mb-0 small">
                        {category.courseCount} Courses
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
