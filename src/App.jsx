import { useCallback, useEffect, useState } from 'react';
import Footer from './components/Footer';
import MobileMenu from './components/MobileMenu';
import Navbar from './components/Navbar';
import Chatbot from './components/chatbot/Chatbot';
import { BLOG_POST_BY_ROUTE } from './data/blogPosts';
import { COURSE_PAGES, COURSE_ROUTE_LIST } from './data/coursePagesData';
import { LEGAL_PAGES, LEGAL_ROUTE_ALIASES } from './data/legalPagesData';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import CourseDetailPage from './pages/CourseDetailPage';
import LegalPage from './pages/LegalPage';
import About from './sections/About';
import Contact from './sections/Contact';
import Courses from './sections/Courses';
import Faculty from './sections/Faculty';
import Hero from './sections/Hero';
import Insights from './sections/Insights';
import Testimonials from './sections/Testimonials';
import WhyEdgeX from './sections/WhyEdgeX';
import { scrollToSection } from './utils/scroll';

function normalizePath(pathname) {
  return (pathname || '/').replace(/\/+$/, '') || '/';
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [preselectedCourse, setPreselectedCourse] = useState('');
  const [blogSearchQuery, setBlogSearchQuery] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentRoute === '/about') {
      document.title = 'About EdgeX Learning | Coaching Institute in Mumbai';
    } else if (COURSE_PAGES[currentRoute]) {
      document.title = `${COURSE_PAGES[currentRoute].hero.titleLine1} — EdgeX Learning`;
    } else if (currentRoute === '/blog') {
      document.title = 'Insights & Exam Guides — EdgeX Learning';
    } else if (currentRoute === '/category/blog') {
      document.title = 'Blog Articles — EdgeX Learning';
    } else if (currentRoute === '/category/uncategorized') {
      document.title = 'Uncategorized Articles — EdgeX Learning';
    } else if (BLOG_POST_BY_ROUTE[currentRoute]) {
      document.title = `${BLOG_POST_BY_ROUTE[currentRoute].title} — EdgeX Learning`;
    } else if (LEGAL_PAGES[LEGAL_ROUTE_ALIASES[currentRoute] || currentRoute]) {
      document.title = LEGAL_PAGES[LEGAL_ROUTE_ALIASES[currentRoute] || currentRoute].pageTitle;
    } else {
      document.title = 'EdgeX Learning — Premium Coaching for CA, ACCA, CFA & Commerce';
    }
  }, [currentRoute]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const navigateHome = useCallback((hash = '#', scrollOptions = {}, courseChoice = '') => {
    setIsMenuOpen(false);
    if (courseChoice) {
      setPreselectedCourse(courseChoice);
    }

    if (normalizePath(window.location.pathname) !== '/') {
      window.history.pushState({}, '', '/');
    }

    setCurrentRoute((prev) => {
      if (prev !== '/') {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToSection(hash, scrollOptions);
          });
        });
      } else {
        scrollToSection(hash, scrollOptions);
      }
      return '/';
    });
  }, []);

  const navigateRoute = useCallback((targetRoute) => {
    const normalized = normalizePath(targetRoute);
    setIsMenuOpen(false);
    if (normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateAbout = useCallback(() => {
    navigateRoute('/about');
  }, [navigateRoute]);

  const navigateBlog = useCallback(
    ({ category = 'All', query = '' } = {}) => {
      setBlogSearchQuery(query);
      if (category === 'Blog') {
        navigateRoute('/category/blog');
      } else if (category === 'Uncategorized') {
        navigateRoute('/category/uncategorized');
      } else {
        navigateRoute('/blog');
      }
    },
    [navigateRoute]
  );

  const navigateCourse = useCallback(
    (courseRoute) => {
      if (COURSE_ROUTE_LIST.includes(normalizePath(courseRoute))) {
        navigateRoute(courseRoute);
      } else {
        navigateHome('#courses');
      }
    },
    [navigateHome, navigateRoute]
  );

  const handleCourseEnquire = useCallback(
    (courseOption) => {
      navigateHome('#contact', {}, courseOption);
    },
    [navigateHome]
  );

  const activeCourse = COURSE_PAGES[currentRoute] || null;
  const activePost = BLOG_POST_BY_ROUTE[currentRoute] || null;
  const activeLegalPage = LEGAL_PAGES[LEGAL_ROUTE_ALIASES[currentRoute] || currentRoute] || null;
  const isBlogIndexRoute =
    currentRoute === '/blog' ||
    currentRoute === '/category/blog' ||
    currentRoute === '/category/uncategorized';
  const blogInitialCategory =
    currentRoute === '/category/blog'
      ? 'Blog'
      : currentRoute === '/category/uncategorized'
        ? 'Uncategorized'
        : 'All';
  const currentPage =
    currentRoute === '/about'
      ? 'about'
      : activeCourse
        ? 'course'
        : isBlogIndexRoute || activePost
          ? 'blog'
          : activeLegalPage
            ? 'legal'
            : 'home';

  return (
    <>
      <Navbar
        isMenuOpen={isMenuOpen}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
        currentPage={currentPage}
        currentRoute={currentRoute}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateCourse={navigateCourse}
        onNavigateBlog={() => navigateBlog()}
      />
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        currentPage={currentPage}
        currentRoute={currentRoute}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateCourse={navigateCourse}
        onNavigateBlog={() => navigateBlog()}
      />

      <main key={currentRoute}>
        {currentRoute === '/about' ? (
          <AboutPage onNavigateHome={navigateHome} />
        ) : activeCourse ? (
          <CourseDetailPage course={activeCourse} onEnquire={handleCourseEnquire} />
        ) : activeLegalPage ? (
          <LegalPage
            key={activeLegalPage.route}
            page={activeLegalPage}
            onNavigateHome={navigateHome}
            onNavigateRoute={navigateRoute}
          />
        ) : activePost ? (
          <BlogPostPage
            key={activePost.slug}
            post={activePost}
            onNavigateRoute={navigateRoute}
            onNavigateBlog={navigateBlog}
            onNavigateHome={navigateHome}
          />
        ) : isBlogIndexRoute ? (
          <BlogPage
            key={`${currentRoute}-${blogSearchQuery}`}
            initialQuery={blogSearchQuery}
            initialCategory={blogInitialCategory}
            onSelectPost={navigateRoute}
            onNavigateHome={navigateHome}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Courses onSelectCourse={navigateCourse} />
            <Faculty />
            <WhyEdgeX />
            <Testimonials />
            <Insights
              onNavigateBlog={() => navigateBlog()}
              onNavigateRoute={navigateRoute}
            />
            <Contact preselectedCourse={preselectedCourse} />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateCourse={navigateCourse}
        onNavigateBlog={() => navigateBlog()}
        onNavigateRoute={navigateRoute}
      />

      <Chatbot onNavigateRoute={navigateRoute} onNavigateHome={navigateHome} />
    </>
  );
}
