import { MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreMenu: () => void;
}

export function Hero({ onExploreMenu }: HeroProps) {
  return (
    <section id="home" className="max-w-[1240px] mx-auto px-5 lg:px-8 pt-8 pb-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Copy Column */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5 lg:gap-6 lg:pr-4 order-2 lg:order-1">
          <span className="animate-fade-up font-label text-[11px] lg:text-[12px] leading-[16px] font-semibold text-secondary uppercase tracking-widest">
            Rajpur Foothills · {BUSINESS_CONFIG.city}
          </span>

          <h1 className="animate-fade-up-delay-1 font-display text-[32px] leading-[38px] tracking-[-0.25px] lg:text-[56px] lg:leading-[62px] lg:tracking-[-0.5px] font-semibold text-primary text-balance">
            {BUSINESS_CONFIG.tagline}
          </h1>

          <p className="animate-fade-up-delay-2 font-body text-[15px] leading-[24px] lg:text-[18px] lg:leading-[28px] text-on-surface-variant max-w-prose text-pretty">
            Small-batch Himalayan arabica, slow-steeped cold brews, and warm cedarwood mornings in the quiet foothills of {BUSINESS_CONFIG.city}.
          </p>

          <div className="animate-fade-up-delay-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 lg:gap-4 w-full sm:w-auto pt-1 lg:pt-2">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                onExploreMenu();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 lg:py-3 min-h-[44px] rounded bg-primary text-on-primary font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              Explore Our Menu
            </a>
            <a
              href={BUSINESS_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded border border-primary text-primary bg-transparent font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              <MapPin className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>

          <div className="pt-4 border-t border-outline-variant w-full flex flex-wrap items-center gap-6 lg:gap-8 text-on-surface-variant">
            <div>
              <span className="font-title text-[16px] leading-[24px] font-semibold text-primary block tabular-nums whitespace-nowrap">
                {BUSINESS_CONFIG.hours.time}
              </span>
              <span className="font-body text-[13px] leading-[20px]">Open daily</span>
            </div>
            <div className="hidden sm:block h-8 w-px bg-outline-variant" aria-hidden="true" />
            <div>
              <span className="font-title text-[16px] leading-[24px] font-semibold text-primary block whitespace-nowrap">
                Single-Origin Roast
              </span>
              <span className="font-body text-[13px] leading-[20px]">Brewed fresh to order</span>
            </div>
          </div>
        </div>

        {/* Visual Column */}
        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="rounded-md lg:rounded-lg overflow-hidden border border-outline-variant bg-surface-container">
            <ResilientImage
              src="/src/assets/images/hero_coffee_pour_1796282319653.jpg"
              alt="Freshly poured artisan espresso and V60 pour-over coffee on a cedarwood counter at The Pahadi Brew"
              loading="eager"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
