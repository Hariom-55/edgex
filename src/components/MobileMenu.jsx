import { useEffect, useState } from 'react';
import { COURSE_MENU_ITEMS, NAV_LINKS } from '../data/siteContent';
import Icon from './Icon';
import Logo from './Logo';

export default function MobileMenu({
  isOpen,
  onClose,
  currentPage = 'home',
  currentRoute = '/',
  onNavigateHome,
  onNavigateAbout,
  onNavigateCourse,
  onNavigateBlog,
}) {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);

  useEffect(() => {
    const overflowValue = isOpen ? 'hidden' : '';
    document.body.style.overflow = overflowValue;
    document.documentElement.style.overflow = overflowValue;
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024 && isOpen) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (event, link) => {
    event.preventDefault();
    if (link.href === '#about') {
      onNavigateAbout();
      return;
    }
    if (link.href === '#insights' && onNavigateBlog) {
      onNavigateBlog();
      return;
    }
    onNavigateHome(link.href);
  };

  const handleCourseClick = (event, route) => {
    event.preventDefault();
    onNavigateCourse(route);
  };

  return (
    <div
      className={`mobile-menu ${isOpen ? 'active' : ''}`}
      id="mobileMenu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
    >
      <div className="mb-2">
        <Logo variant="mobile" tone="light" />
      </div>

      {NAV_LINKS.map((link) => {
        if (link.hasDropdown) {
          return (
            <div key={link.href} className="flex flex-col">
              <button
                type="button"
                onClick={() => setIsCoursesOpen((prev) => !prev)}
                aria-expanded={isCoursesOpen}
                tabIndex={isOpen ? 0 : -1}
                className={`inline-flex items-center justify-between w-full text-left bg-transparent border-0 p-0 cursor-pointer font-heading text-2xl font-semibold ${
                  currentPage === 'course'
                    ? 'text-gold opacity-100'
                    : 'text-white opacity-80 hover:opacity-100'
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <Icon name={link.icon} size={20} className="text-gold opacity-85" />
                  <span>{link.label}</span>
                </span>
                <Icon
                  name="chevronDown"
                  size={20}
                  className={`text-gold transition-transform duration-200 ${
                    isCoursesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isCoursesOpen && (
                <div className="mt-3 ml-8 pl-4 border-l border-gold/25 flex flex-col gap-3">
                  {COURSE_MENU_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={item.route}
                      onClick={(e) => handleCourseClick(e, item.route)}
                      tabIndex={isOpen ? 0 : -1}
                      className={`!text-lg !font-medium ${
                        currentRoute === item.route
                          ? '!text-gold'
                          : '!text-blue-200 hover:!text-gold'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        }

        const isActiveLink =
          (currentPage === 'about' && link.href === '#about') ||
          (currentPage === 'blog' && link.href === '#insights');

        return (
          <a
            key={link.href}
            href={
              link.href === '#about'
                ? '/about'
                : link.href === '#insights'
                  ? '/blog'
                  : link.href
            }
            onClick={(e) => handleLinkClick(e, link)}
            tabIndex={isOpen ? 0 : -1}
            className={`inline-flex items-center gap-3 ${isActiveLink ? '!text-gold !opacity-100' : ''}`}
          >
            <Icon name={link.icon} size={20} className="text-gold opacity-85" />
            <span>{link.label}</span>
          </a>
        );
      })}

      <div className="mt-6">
        <button
          type="button"
          className="btn-gold"
          tabIndex={isOpen ? 0 : -1}
          onClick={() => onNavigateHome('#contact')}
        >
          <span>Enquire Now</span>
          <Icon name="arrowRight" size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
