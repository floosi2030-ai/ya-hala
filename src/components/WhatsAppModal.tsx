import { useEffect } from 'react';
import { Mail, MessageCircle, Phone, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { Translations } from '../data/translations';

interface WhatsAppModalProps {
  open: boolean;
  t: Translations;
  onClose: () => void;
}

export function WhatsAppModal({ open, t, onClose }: WhatsAppModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    t.whatsappModal.prefilledMessage
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1F1A]/65 p-5 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="page-enter w-full max-w-md rounded-[2px] bg-[#F6F0E6] p-7 text-[#2B1F1A]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2B1F1A]/10 pb-4">
          <h2
            id="whatsapp-modal-title"
            className="font-serif-display text-2xl font-medium text-[#2B1F1A]"
          >
            {t.whatsappModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#5C493E] transition-colors hover:text-[#2B1F1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#5C493E]">
          {t.whatsappModal.body}
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[2px] bg-[#535E3A] px-5 py-2.5 text-sm font-medium text-[#F6F0E6] transition-colors hover:bg-[#3F482B]"
          >
            <MessageCircle className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span>{t.whatsappModal.openWhatsapp}</span>
          </a>

          <a
            href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[2px] border border-[#2B1F1A]/20 px-5 py-2.5 text-sm font-medium text-[#2B1F1A] transition-colors hover:border-[#2B1F1A]/50"
          >
            <Phone className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            <span>
              {t.whatsappModal.callInstead} ·{' '}
              <span dir="ltr" className="tabular-nums">
                {RESTAURANT_CONFIG.phoneDisplay}
              </span>
            </span>
          </a>

          <a
            href={`mailto:${RESTAURANT_CONFIG.email}`}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 px-5 py-2 text-xs font-medium text-[#5C493E] underline decoration-[#2B1F1A]/25 underline-offset-4 transition-colors hover:text-[#2B1F1A]"
          >
            <Mail className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            <span>{t.whatsappModal.emailInstead}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
