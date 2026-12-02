import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import CategoriesSection from '../components/CategoriesSection';
import FeaturedCoursesSection from '../components/FeaturedCoursesSection';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import Navbar from '../components/Navbar';
import WhyChooseSection from '../components/WhyChooseSection';

/**
 * Main EduMaster homepage composing all Phase 2 UI sections.
 */
function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-grow-1">
        <HeroSection />
        <CategoriesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <FeaturedCoursesSection
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onResetFilters={handleResetFilters}
        />
        <WhyChooseSection />
      </main>
      <Footer onSelectCategory={setSelectedCategory} />
    </div>
  );
}

export default HomePage;
