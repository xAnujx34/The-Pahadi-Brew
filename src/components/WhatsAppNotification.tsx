import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export interface DemoNotice {
  type: 'whatsapp' | 'social';
  title: string;
  body: string;
  prefilledMessage?: string;
}

interface DemoNotificationProps {
  notice: DemoNotice | null;
  onClose: () => void;
}

export function DemoNotification({ notice, onClose }: DemoNotificationProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [notice]);

  useEffect(() => {
    if (!notice) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notice, onClose]);

  if (!notice) return null;

  const handleCopy = async () => {
    if (!notice.prefilledMessage) return;
    try {
      await navigator.clipboard.writeText(notice.prefilledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={notice.title}
      className="fixed bottom-18 right-4 left-4 sm:left-auto sm:w-[390px] z-50 rounded-md border border-outline-variant bg-surface-container-low shadow-lg p-4 text-on-surface"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
          <h3 className="font-title text-[15px] font-semibold text-primary">
            {notice.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-tertiary"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <p className="font-body text-[13px] leading-[20px] text-on-surface-variant mt-2 text-pretty">
        {notice.body}
      </p>

      {notice.prefilledMessage && (
        <div className="mt-3 p-3 rounded border border-outline-variant bg-surface flex flex-col gap-2">
          <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
            Prefilled Message Preview
          </span>
          <p className="font-body text-[13px] text-primary">
            “{notice.prefilledMessage}”
          </p>
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="font-body text-[11px] text-on-surface-variant">
              Configure <code className="text-primary">whatsappNumber</code> in config
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant bg-surface-container-low text-primary font-label text-[12px] font-semibold hover:bg-surface-container transition-colors duration-150 shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface FloatingWhatsAppButtonProps {
  onClick: () => void;
}

export function FloatingWhatsAppButton({ onClick }: FloatingWhatsAppButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`WhatsApp enquiry for ${BUSINESS_CONFIG.name}`}
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-secondary text-on-secondary font-label text-[12px] font-semibold shadow-md border border-on-secondary/20 whitespace-nowrap transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
    >
      <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </button>
  );
}
