export function MoroccanStarMark({
  className = 'w-4 h-4',
  strokeWidth = 1,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        transform="rotate(45 16 16)"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

export function MoroccanDivider({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light' | 'terracotta';
  className?: string;
}) {
  const lineClass =
    tone === 'light'
      ? 'bg-[#F6F0E6]/18'
      : tone === 'terracotta'
        ? 'bg-[#A85130]/28'
        : 'bg-[#2B1F1A]/12';

  const iconClass =
    tone === 'light'
      ? 'text-[#E5D7C3]/55'
      : tone === 'terracotta'
        ? 'text-[#A85130]/80'
        : 'text-[#A85130]/70';

  return (
    <div className={`flex items-center gap-5 ${className}`} aria-hidden="true">
      <div className={`h-px flex-1 ${lineClass}`} />
      <MoroccanStarMark className={`h-3.5 w-3.5 shrink-0 ${iconClass}`} strokeWidth={1} />
      <div className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}

export function MoroccanArchOutline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 280"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M28 276V132C28 76 70 42 120 16C170 42 212 76 212 132V276"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}
