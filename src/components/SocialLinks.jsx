import { siFacebook, siInstagram, siWhatsapp, siYoutube } from 'simple-icons';
import { SOCIAL_LINKS } from '../data/socialLinks';

// LinkedIn official brand path (24x24 viewBox, matches Simple Icons geometry)
const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

const BRAND_ICONS = {
  facebook: { path: siFacebook.path, title: siFacebook.title },
  instagram: { path: siInstagram.path, title: siInstagram.title },
  youtube: { path: siYoutube.path, title: siYoutube.title },
  linkedin: { path: LINKEDIN_PATH, title: 'LinkedIn' },
  whatsapp: { path: siWhatsapp.path, title: siWhatsapp.title },
};

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`.trim()}>
      {SOCIAL_LINKS.map((item) => {
        const icon = BRAND_ICONS[item.id];
        if (!icon) return null;

        const isExternal = !item.isPlaceholder && item.url.startsWith('http');

        return (
          <a
            key={item.id}
            href={item.url}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={item.platform}
            onClick={
              item.isPlaceholder
                ? (event) => {
                    event.preventDefault();
                  }
                : undefined
            }
            className="w-9 h-9 rounded-lg flex items-center justify-center transition text-blue-200/60 hover:text-gold hover:border-gold/40"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              role="img"
              aria-hidden="true"
            >
              <path d={icon.path} />
            </svg>
          </a>
        );
      })}
    </div>
  );
}
