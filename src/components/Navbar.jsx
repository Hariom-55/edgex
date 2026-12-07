import { useEffect, useRef, useState } from 'react';
import { COURSE_MENU_ITEMS, NAV_LINKS } from '../data/siteContent';
import { useNavbarScroll } from '../hooks/useNavbarScroll';
import Icon from './Icon';
import Logo from './Logo';

export default function Navbar({
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  currentPage = 'home',
  onNavigateHome,
  onNavigateAbout,
}) {
  const isScrolled = useNavbarScroll(60);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openCourses = () => {
    clearCloseTimer();
    setIsCoursesOpen(true);
  };

  const scheduleCloseCourses = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setIsCoursesOpen(false);
    }, 120);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCoursesOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCoursesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      clearCloseTimer();
    };
  }, []);

  const handleLinkClick = (event, link) => {
    event.preventDefault();
    setIsCoursesOpen(false);
    if (isMenuOpen) onCloseMenu();

    if (link.href === '#about') {
      onNavigateAbout();
      return;
    }

    onNavigateHome(link.href);
  };

  const handleCourseSelect = (event, href) => {
    event.preventDefault();
    setIsCoursesOpen(false);
    onNavigateHome(href, { block: 'center', inline: 'center' });
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Original Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setIsCoursesOpen(false);
            onNavigateHome('#');
          }}
          className="inline-flex items-center no-underline flex-shrink-0"
          aria-label="EdgeX Learning Home"
        >
          <Logo variant="navbar" tone={isScrolled ? 'dark' : 'light'} />
        </a>

        {/* Desktop Navigation */}
        <div className="desktop-nav flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openCourses}
                  onMouseLeave={scheduleCloseCourses}
                >
                  <button
                    type="button"
                    onClick={() => setIsCoursesOpen((prev) => !prev)}
                    aria-expanded={isCoursesOpen}
                    aria-haspopup="menu"
                    className={`nav-link inline-flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer ${
                      isCoursesOpen
                        ? isScrolled
                          ? '!text-[#C99B3B]'
                          : '!text-gold'
                        : ''
                    }`}
                  >
                    <span>{link.label}</span>
                    <Icon
                      name="chevronDown"
                      size={13}
                      strokeWidth={2}
                      className={`transition-transform duration-200 ${
                        isCoursesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isCoursesOpen && (
                    <div
                      role="menu"
                      aria-label="Courses menu"
                      className="absolute left-0 top-full pt-3 z-50"
                    >
                      <div
                        className="min-w-[220px] rounded-xl py-2.5 px-1.5 border border-navy/10"
                        style={{
                          backgroundColor: '#FFFFFF',
                          boxShadow: '0 14px 36px rgba(17, 34, 80, 0.14)',
                        }}
                      >
                        {COURSE_MENU_ITEMS.map((item) => (
                          <a
                            key={item.id}
                            role="menuitem"
                            href={item.href}
                            onClick={(e) => handleCourseSelect(e, item.href)}
                            className="block px-4 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-soft-white hover:text-royal transition no-underline font-sans"
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const isActiveAbout = currentPage === 'about' && link.href === '#about';

            return (
              <a
                key={link.href}
                href={link.href === '#about' ? '/about' : link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`nav-link ${
                  isActiveAbout ? (isScrolled ? '!text-[#C99B3B]' : '!text-gold') : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="nav-cta hidden md:block"
            onClick={() => onNavigateHome('#contact')}
          >
            Enquire Now
          </button>
          <button
            type="button"
            className={`hamburger ${
              isMenuOpen ? 'text-white' : isScrolled ? 'text-navy' : 'text-white'
            }`}
            id="menuToggle"
            onClick={onToggleMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobileMenu"
            aria-expanded={isMenuOpen}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} size={24} strokeWidth={2} />
          </button>
        </div>
      </div>
    </nav>
  );
}
