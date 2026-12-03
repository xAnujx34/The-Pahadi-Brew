import { BUSINESS_CONFIG } from '../config/business';
import type { SectionId } from './Header';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
  onWhatsAppClick: () => void;
  onSocialPlaceholderClick: (channel: string) => void;
}

const FOOTER_LINKS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'visit', label: 'Visit Us' },
];

export function Footer({
  onNavigate,
  onWhatsAppClick,
  onSocialPlaceholderClick,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-on-primary border-t border-primary-container py-10 lg:py-12">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 pb-8 lg:pb-10 border-b border-primary-container">
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-display text-[22px] leading-[28px] font-medium text-on-primary">
              {BUSINESS_CONFIG.name}
            </span>
            <p className="font-body text-[13px] leading-[20px] text-on-primary-container max-w-sm">
              {BUSINESS_CONFIG.tagline}. {BUSINESS_CONFIG.description}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-label text-[11px] leading-[14px] font-medium text-tertiary uppercase tracking-wider mb-1">
              Navigation
            </span>
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="font-body text-[13px] leading-[20px] text-on-primary-container hover:text-on-primary transition-colors duration-150 w-fit py-0.5 focus-visible:outline-2 focus-visible:outline-tertiary rounded-xs"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <span className="font-label text-[11px] leading-[14px] font-medium text-tertiary uppercase tracking-wider mb-1">
              Hours
            </span>
            <span className="font-body text-[13px] leading-[20px] text-on-primary-container tabular-nums">
              {BUSINESS_CONFIG.hours.shortDays}
            </span>
            <span className="font-body text-[13px] leading-[20px] text-on-primary-container tabular-nums whitespace-nowrap">
              {BUSINESS_CONFIG.hours.time}
            </span>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <span className="font-label text-[11px] leading-[14px] font-medium text-tertiary uppercase tracking-wider mb-1">
              Social
            </span>
            {BUSINESS_CONFIG.social.instagramUrl ? (
              <a
                href={BUSINESS_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-[13px] leading-[20px] text-on-primary-container hover:text-on-primary transition-colors duration-150 w-fit py-0.5"
              >
                {BUSINESS_CONFIG.social.instagramLabel}
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onSocialPlaceholderClick(
                    `${BUSINESS_CONFIG.social.instagramLabel} (${BUSINESS_CONFIG.social.instagramHandle})`,
                  )
                }
                className="font-body text-[13px] leading-[20px] text-on-primary-container hover:text-on-primary transition-colors duration-150 text-left w-fit py-0.5 focus-visible:outline-2 focus-visible:outline-tertiary rounded-xs"
              >
                {BUSINESS_CONFIG.social.instagramLabel}
              </button>
            )}
            <button
              type="button"
              onClick={onWhatsAppClick}
              className="font-body text-[13px] leading-[20px] text-on-primary-container hover:text-on-primary transition-colors duration-150 text-left w-fit py-0.5 focus-visible:outline-2 focus-visible:outline-tertiary rounded-xs"
            >
              WhatsApp
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="font-body text-[13px] leading-[20px] text-on-primary-container/80 tabular-nums">
            © {currentYear} {BUSINESS_CONFIG.name} · {BUSINESS_CONFIG.city},{' '}
            {BUSINESS_CONFIG.region}
          </span>
          <span className="font-label text-[11px] leading-[14px] font-medium text-on-primary-container/75 tracking-wide">
            Concept website — portfolio demonstration
          </span>
        </div>
      </div>
    </footer>
  );
}
