import { useCallback, useEffect, useState } from 'react';
import { BUSINESS_CONFIG, getWhatsAppHref } from './config/business';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header, type SectionId } from './components/Header';
import { Hero } from './components/Hero';
import { InteractiveMenu } from './components/InteractiveMenu';
import { OurStory } from './components/OurStory';
import { SampleReviews } from './components/SampleReviews';
import { SignatureFavourites } from './components/SignatureFavourites';
import { VisitUs } from './components/VisitUs';
import {
  DemoNotification,
  FloatingWhatsAppButton,
  type DemoNotice,
} from './components/WhatsAppNotification';

const SECTION_IDS: SectionId[] = ['home', 'menu', 'story', 'gallery', 'visit'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [demoNotice, setDemoNotice] = useState<DemoNotice | null>(null);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleWhatsAppClick = useCallback(() => {
    const href = getWhatsAppHref(BUSINESS_CONFIG);
    if (href) {
      const link = document.createElement('a');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
      return;
    }

    setDemoNotice({
      type: 'whatsapp',
      title: 'WhatsApp Enquiry (Demo Mode)',
      body: 'No live WhatsApp business number is configured yet for this portfolio concept. Once configured, guests will be directed to WhatsApp with the message below.',
      prefilledMessage: BUSINESS_CONFIG.whatsappPrefilledMessage,
    });
  }, []);

  const handleSocialPlaceholderClick = useCallback((channel: string) => {
    setDemoNotice({
      type: 'social',
      title: `${channel} — Concept Link`,
      body: 'This is a portfolio demonstration site. Configure live social URLs inside src/config/business.ts before publishing.',
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative pb-16 lg:pb-0">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero onExploreMenu={() => scrollToSection('menu')} />
        <SignatureFavourites />
        <InteractiveMenu />
        <OurStory />
        <Gallery />
        <SampleReviews />
        <VisitUs onWhatsAppClick={handleWhatsAppClick} />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onWhatsAppClick={handleWhatsAppClick}
        onSocialPlaceholderClick={handleSocialPlaceholderClick}
      />

      <FloatingWhatsAppButton onClick={handleWhatsAppClick} />

      <DemoNotification
        notice={demoNotice}
        onClose={() => setDemoNotice(null)}
      />
    </div>
  );
}
