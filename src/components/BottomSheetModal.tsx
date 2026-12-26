import { useEffect, type ReactNode } from 'react';

interface BottomSheetModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly ariaLabel: string;
  readonly zIndexClass?: string;
  readonly maxWidthClass?: string;
  readonly children: ReactNode;
}

/**
 * Apple-style bottom sheet on mobile and centered modal card on desktop with Escape and scrim dismiss.
 */
export function BottomSheetModal({
  open,
  onClose,
  ariaLabel,
  zIndexClass = 'z-[70]',
  maxWidthClass = 'max-w-lg',
  children
}: BottomSheetModalProps) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 ${zIndexClass} flex items-end justify-center bg-black/40 backdrop-blur-md sm:items-center sm:p-4`}
    >
      <div
        className={`w-full ${maxWidthClass} max-h-[90dvh] overflow-y-auto rounded-t-[28px] bg-[var(--ux-surface)] p-5 pb-10 shadow-2xl pb-safe sm:rounded-[28px] sm:pb-6`}
      >
        <div
          className="mx-auto mb-3 h-1 w-9 rounded-full bg-black/15 sm:hidden"
          aria-hidden="true"
        />
        {children}
      </div>
    </div>
  );
}
