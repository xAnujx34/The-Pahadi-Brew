import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export type SectionId = 'home' | 'menu' | 'story' | 'gallery' | 'visit';

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'visit', label: 'Visit Us' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* 1. Slim Announcement Bar (scrolls away naturally so mobile sticky header stays compact) */}
      <div className="bg-primary text-on-primary py-2 px-4 lg:px-6 text-center border-b border-primary-container">
        <p className="font-label text-[11px] sm:text-[12px] leading-[16px] tracking-wider font-semibold">
          {BUSINESS_CONFIG.announcement}
        </p>
      </div>

      {/* 2. Sticky Navigation */}
      <header
        className={`sticky top-0 z-30 border-b border-outline-variant transition-colors duration-200 ${
          isScrolled
            ? 'bg-surface/95 backdrop-blur-md shadow-[0_2px_10px_rgba(48,32,25,0.06)]'
            : 'bg-surface'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-5 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Custom Typography-Based Café Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 lg:gap-3 shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="text-secondary shrink-0 w-[22px] h-[22px] lg:w-[26px] lg:h-[26px]"
            >
              <path
                d="M4 21L11.5 9.5L16.5 16.5L20 12L24 21H4Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M14 4C15.8 4 17 5.2 17 6.8C17 8.4 15.8 9.6 14 9.6C12.2 9.6 11 8.4 11 6.8"
                stroke="#C58D52"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="flex flex-col">
              <span className="font-display text-[20px] lg:text-[22px] leading-none font-medium text-primary tracking-tight whitespace-nowrap">
                {BUSINESS_CONFIG.name}
              </span>
              <span className="hidden lg:block font-label text-[11px] leading-[14px] font-medium text-on-surface-variant tracking-widest uppercase mt-0.5">
                {BUSINESS_CONFIG.city}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-[14px] leading-[20px] font-semibold pb-1 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary rounded-xs ${
                    isActive
                      ? 'text-primary border-tertiary'
                      : 'text-on-surface-variant border-transparent hover:text-primary hover:border-outline-variant'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#menu"
              onClick={(e) => handleLinkClick(e, 'menu')}
              className="inline-flex items-center justify-center px-3.5 py-2 lg:px-5 lg:py-2.5 min-h-[40px] lg:min-h-[44px] rounded bg-primary text-on-primary font-label text-[12px] lg:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              View Menu
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline-variant bg-surface-container-low text-primary transition-colors duration-150 hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-outline-variant bg-surface-container-low px-5 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-[14px] font-semibold min-h-[44px] flex items-center px-3 rounded transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-tertiary ${
                    isActive
                      ? 'text-primary bg-surface-container'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}
