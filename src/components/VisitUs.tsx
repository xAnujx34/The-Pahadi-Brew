import { MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { InteractiveMap } from './InteractiveMap';

interface VisitUsProps {
  onWhatsAppClick: () => void;
}

export function VisitUs({ onWhatsAppClick }: VisitUsProps) {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="max-w-[1240px] mx-auto px-5 lg:px-8 py-10 lg:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center bg-surface-container-low border border-outline-variant rounded-lg p-5 lg:p-8">
        <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
          <div className="flex flex-col gap-1.5 lg:gap-2">
            <span className="font-label text-[11px] lg:text-[12px] leading-[16px] font-semibold text-secondary uppercase tracking-widest">
              Visit Us
            </span>
            <h2
              id="visit-heading"
              className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] tracking-[-0.15px] lg:tracking-[-0.25px] font-medium text-primary"
            >
              Find Us in the Foothills
            </h2>
          </div>

          <div className="flex flex-col gap-4 border-t border-outline-variant pt-5">
            <div>
              <span className="font-label text-[11px] leading-[14px] font-medium text-on-surface-variant uppercase tracking-wider block mb-1">
                Fictional Address Placeholder
              </span>
              <p className="font-body text-[15px] leading-[24px] text-primary">
                {BUSINESS_CONFIG.address.line1}
                <br />
                {BUSINESS_CONFIG.address.line2} ({BUSINESS_CONFIG.address.note})
              </p>
            </div>

            <div>
              <span className="font-label text-[11px] leading-[14px] font-medium text-on-surface-variant uppercase tracking-wider block mb-1">
                Opening Hours
              </span>
              <p className="font-body text-[15px] leading-[24px] text-primary tabular-nums">
                {BUSINESS_CONFIG.hours.days} · {BUSINESS_CONFIG.hours.time}
              </p>
            </div>

            <div>
              <span className="font-label text-[11px] leading-[14px] font-medium text-on-surface-variant uppercase tracking-wider block mb-1">
                Contact
              </span>
              <p className="font-body text-[15px] leading-[24px] text-primary tabular-nums">
                {BUSINESS_CONFIG.phone} · {BUSINESS_CONFIG.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onWhatsAppClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-secondary text-on-secondary font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </button>

            <a
              href={BUSINESS_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded border border-outline-variant bg-surface text-primary font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              <MapPin className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <InteractiveMap />
        </div>
      </div>
    </section>
  );
}
