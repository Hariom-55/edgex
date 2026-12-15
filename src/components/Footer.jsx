import {
  FOOTER_COURSES,
  FOOTER_QUICK_LINKS,
  QUICK_CONTACT,
} from '../data/siteContent';
import Icon from './Icon';
import Logo from './Logo';
import SocialLinks from './SocialLinks';

export default function Footer({
  onNavigateHome,
  onNavigateAbout,
  onNavigateCourse,
  onNavigateBlog,
  onNavigateRoute,
}) {
  const handleNavClick = (event, href) => {
    event.preventDefault();
    if (href === '#about') {
      onNavigateAbout();
      return;
    }
    if (href === '#insights' && onNavigateBlog) {
      onNavigateBlog();
      return;
    }
    onNavigateHome(href);
  };

  const handleRouteClick = (event, route) => {
    event.preventDefault();
    if (onNavigateRoute) {
      onNavigateRoute(route);
      return;
    }
    onNavigateHome('#contact');
  };

  const handleCourseClick = (event, route) => {
    event.preventDefault();
    if (onNavigateCourse) {
      onNavigateCourse(route);
    } else {
      onNavigateHome('#courses');
    }
  };

  return (
    <footer className="bg-navy pt-16 pb-8 px-6 md:px-8">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="mb-4">
              <a
                href="/"
                onClick={(e) => handleNavClick(e, '#')}
                className="inline-flex items-center no-underline"
                aria-label="EdgeX Learning Home"
              >
                <Logo variant="footer" tone="light" />
              </a>
            </div>

            <p className="text-blue-200 opacity-35 text-sm leading-relaxed mb-5 max-w-xs">
              Building capable professionals through expert-led coaching, structured mentorship, and
              intimate batch sizes.
            </p>

            <SocialLinks />
          </div>

          {/* Courses */}
          <div>
            <p className="text-gold font-bold text-sm mb-4 font-heading">Courses</p>
            <div className="space-y-2.5">
              {FOOTER_COURSES.map((item) => (
                <a
                  key={item.label}
                  href={item.route}
                  onClick={(e) => handleCourseClick(e, item.route)}
                  className="block text-blue-200 opacity-45 text-sm hover:opacity-70 transition no-underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-gold font-bold text-sm mb-4 font-heading">Quick Links</p>
            <div className="space-y-2.5">
              {FOOTER_QUICK_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={
                    item.href === '#about'
                      ? '/about'
                      : item.href === '#insights'
                        ? '/blog'
                        : item.href
                  }
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block text-blue-200 opacity-45 text-sm hover:opacity-70 transition no-underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-gold font-bold text-sm mb-4 font-heading">Contact</p>
            <div className="space-y-3 text-blue-200 opacity-45 text-sm">
              <p className="flex items-start gap-2">
                <Icon name="location" size={14} className="mt-0.5 flex-shrink-0" />
                <span>Borivali &amp; Andheri East, Mumbai</span>
              </p>
              <p className="flex items-center gap-2">
                <Icon name="phone" size={14} className="flex-shrink-0" />
                <span>+91 98200 88974</span>
              </p>
              <p className="flex items-center gap-2">
                <Icon name="phone" size={14} className="flex-shrink-0" />
                <span>+91 85910 21923</span>
              </p>
              <p className="flex items-center gap-2">
                <Icon name="mail" size={14} className="flex-shrink-0" />
                <span>{QUICK_CONTACT.email}</span>
              </p>
            </div>
          </div>
        </div>

        <div
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-blue-200 opacity-25 text-xs">
            © 2026 EdgeX Learning. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy-policy-3"
              onClick={(e) => handleRouteClick(e, '/privacy-policy-3')}
              className="text-blue-200 opacity-25 text-xs hover:opacity-45 transition no-underline"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-conditions"
              onClick={(e) => handleRouteClick(e, '/terms-conditions')}
              className="text-blue-200 opacity-25 text-xs hover:opacity-45 transition no-underline"
            >
              Terms of Service
            </a>
            <a
              href="/terms-conditions"
              onClick={(e) => handleRouteClick(e, '/terms-conditions')}
              className="text-blue-200 opacity-25 text-xs hover:opacity-45 transition no-underline"
            >
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
