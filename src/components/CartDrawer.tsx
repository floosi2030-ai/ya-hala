import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, Language, OrderType } from '../types';
import {
  buildWhatsAppUrl,
  getDishUnitPrice,
  MENU_ITEMS,
  RESTAURANT_CONFIG,
} from '../data/restaurantConfig';
import type { Translations } from '../data/translations';
import { PhotoFrame } from './PhotoFrame';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  language: Language;
  t: Translations;
  onClose: () => void;
  onUpdateQuantity: (dishId: string, quantity: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

function isMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

export function CartDrawer({
  open,
  items,
  language,
  t,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const isRtl = language === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [confirmingEmpty, setConfirmingEmpty] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('takeaway');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; address?: string }>({});
  const [copied, setCopied] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmingEmpty(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const enrichedItems = useMemo(() => {
    return items
      .map((entry) => {
        const dish = MENU_ITEMS.find((m) => m.id === entry.dishId);
        if (!dish) return null;
        const unitPrice = getDishUnitPrice(dish) ?? 0;
        return {
          ...entry,
          dish,
          unitPrice,
          subtotal: unitPrice * entry.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [items]);

  const totalMad = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.subtotal, 0),
    [enrichedItems]
  );

  const orderMessage = useMemo(() => {
    const lines: string[] = [];
    if (!RESTAURANT_CONFIG.pricesConfirmed) {
      lines.push(t.cart.draftTag);
    }
    lines.push(t.cart.orderHeader);
    lines.push('');
    lines.push(`${t.cart.msgCustomer}: ${customerName.trim() || '—'}`);
    lines.push(
      `${t.cart.msgType}: ${
        orderType === 'delivery' ? t.cart.delivery : t.cart.takeaway
      }`
    );
    if (orderType === 'delivery') {
      lines.push(`${t.cart.msgAddress}: ${deliveryAddress.trim() || '—'}`);
    }
    lines.push('');
    lines.push(`${t.cart.msgDetails}:`);
    for (const entry of enrichedItems) {
      lines.push(
        `- ${entry.dish.name[language]} × ${entry.quantity} = ${entry.subtotal} ${RESTAURANT_CONFIG.currency}`
      );
    }
    lines.push('');
    lines.push(`${t.cart.msgTotal}: ${totalMad} ${RESTAURANT_CONFIG.currency}`);
    lines.push(
      `${t.cart.msgNotes}: ${notes.trim() ? notes.trim() : t.cart.msgNone}`
    );
    lines.push('');
    lines.push(t.cart.msgClosing);
    return lines.join('\n');
  }, [customerName, deliveryAddress, enrichedItems, language, notes, orderType, t, totalMad]);

  useEffect(() => {
    if (enrichedItems.length === 0 && step === 'checkout') {
      setStep('cart');
      setLastWhatsAppUrl(null);
    }
  }, [enrichedItems.length, step]);

  if (!open) return null;

  const validateCheckout = (): boolean => {
    const nextErrors: { name?: string; address?: string } = {};
    if (!customerName.trim()) {
      nextErrors.name = t.cart.nameRequired;
    }
    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      nextErrors.address = t.cart.addressRequired;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const launchWhatsApp = () => {
    if (enrichedItems.length === 0) return;
    if (!validateCheckout()) return;

    const url = buildWhatsAppUrl(orderMessage, isMobileDevice());
    setLastWhatsAppUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = orderMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2B1F1A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
      onClick={onClose}
    >
      <div
        className={`drawer-enter flex h-full w-full max-w-[440px] flex-col bg-[#F6F0E6] text-[#2B1F1A] ${
          isRtl ? 'border-e border-[#2B1F1A]/14' : 'border-s border-[#2B1F1A]/14'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#2B1F1A]/12 px-6 py-5">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label={t.cart.backToCart}
                className="inline-flex h-8 w-8 items-center justify-center text-[#2B1F1A] transition-colors hover:text-[#A85130]"
              >
                <BackIcon className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-serif-display text-2xl font-medium text-[#2B1F1A]">
              {step === 'cart' ? t.cart.title : t.cart.checkoutTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="inline-flex h-9 w-9 items-center justify-center text-[#5C493E] transition-colors hover:text-[#2B1F1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {enrichedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-7 w-7 text-[#5C493E]/55 stroke-[1.25]" aria-hidden="true" />
              <h3 className="mt-4 font-serif-display text-2xl font-medium text-[#2B1F1A]">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-[#5C493E]">
                {t.cart.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMenu();
                }}
                className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#2B1F1A] px-6 py-2.5 text-sm font-medium text-[#F6F0E6] transition-colors hover:bg-[#A85130]"
              >
                {t.cart.browseMenu}
              </button>
            </div>
          ) : step === 'cart' ? (
            <div>
              {!RESTAURANT_CONFIG.pricesConfirmed && (
                <p className="mb-4 border-b border-[#2B1F1A]/10 pb-3 text-xs text-[#5C493E]">
                  {t.cart.samplePriceBadge}
                </p>
              )}

              <ul className="divide-y divide-[#2B1F1A]/10">
                {enrichedItems.map((entry) => (
                  <li key={entry.dishId} className="flex gap-4 py-4">
                    <div className="w-[72px] shrink-0">
                      <PhotoFrame
                        src={entry.dish.imageSrc}
                        alt={entry.dish.name[language]}
                        label={entry.dish.name[language]}
                        pendingLabel=""
                        emblem={entry.dish.emblem}
                        tone={entry.dish.tone}
                        aspectClass="aspect-square"
                        thumbnail
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-serif-display text-xl font-medium leading-tight text-[#2B1F1A]">
                            {entry.dish.name[language]}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#5C493E] tabular-nums">
                            {entry.unitPrice} {RESTAURANT_CONFIG.currency}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.dishId)}
                          aria-label={`${t.cart.removeItem}: ${entry.dish.name[language]}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#5C493E]/70 transition-colors hover:text-[#A85130]"
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#2B1F1A]/18">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(entry.dishId, entry.quantity - 1)
                            }
                            aria-label={t.cart.decreaseQty}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#2B1F1A] transition-colors hover:bg-[#E5D7C3]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2rem] text-center text-xs font-medium tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(entry.dishId, entry.quantity + 1)
                            }
                            aria-label={t.cart.increaseQty}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#2B1F1A] transition-colors hover:bg-[#E5D7C3]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-sm font-medium text-[#2B1F1A] tabular-nums">
                          {entry.subtotal} {RESTAURANT_CONFIG.currency}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-2 border-t border-[#2B1F1A]/10 pt-4">
                {confirmingEmpty ? (
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#2B1F1A]">{t.cart.emptyConfirm} ?</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onClearCart();
                          setConfirmingEmpty(false);
                        }}
                        className="font-medium text-[#A85130] underline underline-offset-4"
                      >
                        {t.cart.emptyCart}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingEmpty(false)}
                        className="text-[#5C493E] hover:text-[#2B1F1A]"
                      >
                        {t.cart.cancel}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingEmpty(true)}
                    className="text-xs text-[#5C493E] underline decoration-[#2B1F1A]/20 underline-offset-4 transition-colors hover:text-[#A85130]"
                  >
                    {t.cart.emptyCart}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Hairline Order Summary */}
              <div className="border-b border-[#2B1F1A]/12 pb-5">
                <h3 className="text-xs font-medium tracking-[0.04em] text-[#5C493E]">
                  {t.cart.summaryTitle}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {enrichedItems.map((entry) => (
                    <li
                      key={entry.dishId}
                      className="flex items-baseline justify-between gap-3"
                    >
                      <span className="text-[#2B1F1A]">
                        {entry.dish.name[language]} ×{' '}
                        <span className="tabular-nums">{entry.quantity}</span>
                      </span>
                      <span className="shrink-0 tabular-nums text-[#5C493E]">
                        {entry.subtotal} {RESTAURANT_CONFIG.currency}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {!RESTAURANT_CONFIG.pricesConfirmed && (
                <div className="bg-[#EFE7DA] px-4 py-3.5 text-xs leading-relaxed text-[#5C493E]">
                  <p className="font-medium text-[#2B1F1A]">{t.cart.priceGateTitle}</p>
                  <p className="mt-1">{t.cart.priceGateBody}</p>
                </div>
              )}

              {/* Form */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-[#2B1F1A]"
                  >
                    {t.cart.nameLabel} *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder={t.cart.namePlaceholder}
                    className="mt-1.5 min-h-[44px] w-full rounded-[2px] border border-[#2B1F1A]/20 bg-transparent px-3.5 py-2 text-sm text-[#2B1F1A] placeholder:text-[#5C493E]/55 focus:border-[#A85130] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#A85130]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-[#2B1F1A]">
                    {t.cart.orderTypeLabel}
                  </p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(['takeaway', 'delivery'] as OrderType[]).map((type) => {
                      const active = orderType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setOrderType(type);
                            if (type === 'takeaway' && errors.address) {
                              setErrors((prev) => ({
                                ...prev,
                                address: undefined,
                              }));
                            }
                          }}
                          aria-pressed={active}
                          className={`min-h-[42px] rounded-[2px] border px-4 py-2 text-sm transition-colors ${
                            active
                              ? 'border-[#2B1F1A] bg-[#2B1F1A] text-[#F6F0E6]'
                              : 'border-[#2B1F1A]/20 bg-transparent text-[#2B1F1A] hover:border-[#2B1F1A]/50'
                          }`}
                        >
                          {type === 'takeaway' ? t.cart.takeaway : t.cart.delivery}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {orderType === 'delivery' && (
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-medium text-[#2B1F1A]"
                    >
                      {t.cart.addressLabel} *
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => {
                        setDeliveryAddress(e.target.value);
                        if (errors.address) {
                          setErrors((prev) => ({ ...prev, address: undefined }));
                        }
                      }}
                      placeholder={t.cart.addressPlaceholder}
                      className="mt-1.5 min-h-[44px] w-full rounded-[2px] border border-[#2B1F1A]/20 bg-transparent px-3.5 py-2 text-sm text-[#2B1F1A] placeholder:text-[#5C493E]/55 focus:border-[#A85130] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-[#A85130]">{errors.address}</p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-medium text-[#2B1F1A]"
                  >
                    {t.cart.notesLabel}
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.cart.notesPlaceholder}
                    className="mt-1.5 w-full resize-none rounded-[2px] border border-[#2B1F1A]/20 bg-transparent px-3.5 py-2 text-sm text-[#2B1F1A] placeholder:text-[#5C493E]/55 focus:border-[#A85130] focus:outline-none"
                  />
                </div>
              </div>

              {/* Message Preview */}
              <div>
                <p className="text-xs font-medium text-[#5C493E]">
                  {t.cart.messagePreviewTitle}
                </p>
                <pre
                  dir={isRtl ? 'rtl' : 'ltr'}
                  className="mt-2 max-h-40 overflow-y-auto whitespace-pre-wrap bg-[#EFE7DA] p-3.5 font-sans text-xs leading-relaxed text-[#2B1F1A]"
                >
                  {orderMessage}
                </pre>
              </div>

              {lastWhatsAppUrl && (
                <div className="border-t border-[#2B1F1A]/12 pt-4 text-xs leading-relaxed text-[#5C493E]">
                  <p>{t.cart.redirectNotice}</p>
                  <div className="mt-2 flex flex-wrap gap-4">
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#535E3A] underline underline-offset-4"
                    >
                      <span>{t.cart.openAgain}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onClearCart();
                        setLastWhatsAppUrl(null);
                      }}
                      className="font-medium text-[#A85130] underline underline-offset-4"
                    >
                      {t.cart.clearAfterOrder}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {enrichedItems.length > 0 && (
          <div className="border-t border-[#2B1F1A]/12 bg-[#EFE7DA]/70 px-6 py-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-[#5C493E]">{t.cart.total}</span>
              <span className="font-serif-display text-3xl font-medium text-[#2B1F1A] tabular-nums">
                {totalMad} {RESTAURANT_CONFIG.currency}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[#5C493E]">
              {t.cart.whatsappNotice}
            </p>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#535E3A] px-5 py-3 text-sm font-medium text-[#F6F0E6] transition-colors hover:bg-[#3F482B]"
              >
                <MessageCircle className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                <span>{t.cart.proceedToConfirm}</span>
              </button>
            ) : (
              <div className="mt-4 flex flex-col gap-2">
                {RESTAURANT_CONFIG.pricesConfirmed ? (
                  <button
                    type="button"
                    onClick={launchWhatsApp}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#535E3A] px-5 py-3 text-sm font-medium text-[#F6F0E6] transition-colors hover:bg-[#3F482B]"
                  >
                    <MessageCircle className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    <span>{t.cart.confirmButton}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={launchWhatsApp}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#535E3A] px-5 py-2.5 text-sm font-medium text-[#F6F0E6] transition-colors hover:bg-[#3F482B]"
                  >
                    <MessageCircle className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    <span>{t.cart.testDraftButton}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#2B1F1A]/20 bg-transparent px-4 py-2 text-xs font-medium text-[#2B1F1A] transition-colors hover:border-[#2B1F1A]/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#535E3A]" aria-hidden="true" />
                      <span>{t.cart.copiedOrder}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                      <span>{t.cart.copyOrder}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
