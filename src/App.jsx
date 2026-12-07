import { useCallback, useEffect, useState } from 'react';
import Footer from './components/Footer';
import MobileMenu from './components/MobileMenu';
import Navbar from './components/Navbar';
import AboutPage from './pages/AboutPage';
import About from './sections/About';
import Contact from './sections/Contact';
import Courses from './sections/Courses';
import Faculty from './sections/Faculty';
import Hero from './sections/Hero';
import Insights from './sections/Insights';
import Testimonials from './sections/Testimonials';
import WhyEdgeX from './sections/WhyEdgeX';
import { scrollToSection } from './utils/scroll';

function getPageFromPath(pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/about' ? 'about' : 'home';
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(() =>
    typeof window !== 'undefined' ? getPageFromPath(window.location.pathname) : 'home'
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const navigateHome = useCallback((hash = '#', scrollOptions = {}) => {
    setIsMenuOpen(false);
    if (window.location.pathname.replace(/\/+$/, '') !== '') {
      window.history.pushState({}, '', '/');
    }

    setCurrentPage((prev) => {
      if (prev !== 'home') {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToSection(hash, scrollOptions);
          });
        });
      } else {
        scrollToSection(hash, scrollOptions);
      }
      return 'home';
    });
  }, []);

  const navigateAbout = useCallback(() => {
    setIsMenuOpen(false);
    if (window.location.pathname.replace(/\/+$/, '') !== '/about') {
      window.history.pushState({}, '', '/about');
    }
    setCurrentPage('about');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <>
      <Navbar
        isMenuOpen={isMenuOpen}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
        currentPage={currentPage}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
      />
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        currentPage={currentPage}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
      />

      <main>
        {currentPage === 'about' ? (
          <AboutPage onNavigateHome={navigateHome} />
        ) : (
          <>
            <Hero />
            <About />
            <Courses />
            <Faculty />
            <WhyEdgeX />
            <Testimonials />
            <Insights />
            <Contact />
          </>
        )}
      </main>

      <Footer onNavigateHome={navigateHome} onNavigateAbout={navigateAbout} />
    </>
  );
}
