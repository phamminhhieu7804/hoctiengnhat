import { Award } from 'lucide-react';

function MilestoneBannerCard({
  title,
  subtitle,
  badge,
  done,
  onClick
}: {
  title: string;
  subtitle: string;
  badge: string;
  done?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] p-4 text-left hover:border-[var(--ux-accent)]"
    >
      <div>
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase text-[var(--ux-accent)]">
          <Award className="h-3.5 w-3.5" /> {badge}
        </span>
        <h3 className="mt-0.5 text-sm font-extrabold">{title}</h3>
        <p className="text-xs text-[var(--ux-ink-2)]">{subtitle}</p>
      </div>
      <span
        className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold ${
          done
            ? 'bg-[var(--ux-mint)]/20 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
        }`}
      >
        {done ? '✓ Đã đạt' : 'Mở đề'}
      </span>
    </button>
  );
}

export function RoadmapMilestoneSection({
  completedSet,
  onOpenExam
}: {
  readonly completedSet: ReadonlySet<string>;
  readonly onOpenExam: (id: string) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <MilestoneBannerCard
        badge="Sau Bài 13 • Chặng 1"
        title="Mini Test Chặng 1 (30 Câu)"
        subtitle="Tổng kiểm tra Trợ từ, Tính từ, Lượng từ & Mong muốn."
        done={completedSet.has('u-milestone-c1-exam')}
        onClick={() => onOpenExam('exam-mini-c1')}
      />
      <MilestoneBannerCard
        badge="Sau Bài 25 • Đầu ra N5"
        title="Đề Thi Thử JLPT N5 (40 Câu)"
        subtitle="Đánh giá toàn diện 25 bài: Kanji, Chia 5 thể & Điều kiện."
        done={completedSet.has('u-milestone-n5-exam')}
        onClick={() => onOpenExam('exam-mock-n5')}
      />
    </div>
  );
}
