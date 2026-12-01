import { Download, Smartphone } from 'lucide-react';
import { usePwaInstall } from '../../hooks/usePwaInstall';

/**
 * Displays mobile PWA installation action (Android/Chrome prompt or iOS Safari guide).
 */
export function PwaInstallCard() {
  const { canPromptInstall, isInstalled, isIos, promptInstall } = usePwaInstall();

  return (
    <section className="space-y-2 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4">
      <div className="flex items-center gap-2">
        <Smartphone className="h-5 w-5 text-[var(--color-brand-primary)]" />
        <h3 className="text-sm font-bold text-[var(--color-text-primary)]">
          Cài ứng dụng PWA lên điện thoại
        </h3>
      </div>

      {isInstalled ? (
        <p className="text-xs font-semibold text-[var(--color-success)]">
          Ứng dụng đã được cài đặt trên thiết bị (đang chạy chế độ PWA độc lập).
        </p>
      ) : canPromptInstall ? (
        <button
          type="button"
          onClick={() => void promptInstall()}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-primary)] text-xs font-bold text-[var(--color-text-on-primary)]"
        >
          <Download className="h-4 w-4" />
          Cài đặt Minna N5 lên màn hình chính
        </button>
      ) : isIos ? (
        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
          Trên iPhone/iPad (Safari): bấm nút <strong>Chia sẻ (Share)</strong> ở thanh dưới cùng →
          chọn <strong>Thêm vào MH chính (Add to Home Screen)</strong> để học offline như app.
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
          Mở menu trình duyệt (Chrome/Edge) → chọn{' '}
          <strong>Cài đặt ứng dụng / Thêm vào màn hình chính</strong> để dùng offline hoàn toàn.
        </p>
      )}
    </section>
  );
}
