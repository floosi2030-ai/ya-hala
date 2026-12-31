import type { Translations } from '../data/translations';

interface CartToastProps {
  message: string | null;
  t: Translations;
  onViewCart: () => void;
}

export function CartToast({ message, t, onViewCart }: CartToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="page-enter fixed bottom-5 start-1/2 z-40 flex w-[calc(100%-2.5rem)] max-w-sm -translate-x-1/2 items-center justify-between gap-4 rounded-[2px] bg-[#2B1F1A] px-5 py-3.5 text-sm text-[#F6F0E6] rtl:translate-x-1/2"
    >
      <p className="truncate text-[13px] font-medium">{message}</p>
      <button
        type="button"
        onClick={onViewCart}
        className="shrink-0 text-xs font-medium text-[#E5D7C3] underline decoration-[#E5D7C3]/45 underline-offset-4 transition-colors hover:text-[#F6F0E6] whitespace-nowrap"
      >
        {t.cart.viewCart}
      </button>
    </div>
  );
}
