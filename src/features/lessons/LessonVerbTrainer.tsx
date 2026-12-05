import { useMemo, useState } from 'react';
import { BookCheck, CheckCircle2, ChevronRight, Lightbulb, Sparkles } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { classifyVerbHint } from '../../core/conjugation/conjugation-engine';
import { N5_VERB_CONJUGATIONS, type VerbConjugationItem } from '../../data/conjugation';

function VerbGroupRuleCard({ lessonId }: { lessonId: number }) {
  return (
    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs space-y-1.5">
      <p className="flex items-center gap-1.5 font-extrabold text-amber-800 dark:text-amber-300">
        <Lightbulb className="h-3.5 w-3.5" /> Mẹo nhận diện 3 Nhóm Động Từ & Trợ Từ
        {lessonId === 14 ? ' (Trọng tâm Bài 14)' : ''}
      </p>
      <ul className="list-disc space-y-1 pl-4 text-[var(--ux-ink-2)]">
        <li>
          <strong>Nhóm II ngoại lệ cột い:</strong>{' '}
          起きます・見ます・います・借ります・できます・浴びます・降ります(xuống
          xe)・着ます(mặc)・足ります.
        </li>
        <li>
          <strong>Mẹo Nhóm III (không có Kanji):</strong> Từ kết thúc します có{' '}
          <strong>≥ 3 chữ Hiragana</strong> phía trước (べんきょう・さんぽします) là Nhóm III; 1–2
          chữ (けします・はなします) thuộc Nhóm I. <strong>Katakana + (を)します</strong> luôn thuộc
          Nhóm III.
        </li>
        <li>
          <strong>Trợ từ:</strong> Đứng/ngồi/vào/đỗ xe dùng <strong>に</strong> (いすに
          座ります・まえに 立ちます・まえに 止めます); hiện tượng tự nhiên dùng <strong>が</strong>{' '}
          (雨が 降ります).
        </li>
      </ul>
    </div>
  );
}

function VerbGroupButtons({
  verb,
  checkedGroup,
  onPickGroup
}: {
  verb: VerbConjugationItem;
  checkedGroup?: 1 | 2 | 3;
  onPickGroup: (id: string, g: 1 | 2 | 3) => void;
}) {
  const ok = checkedGroup === verb.group;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-bold text-[var(--ux-ink-2)]">Chọn nhóm:</span>
      {([1, 2, 3] as const).map((g) => (
        <button
          key={g}
          type="button"
          onClick={() => onPickGroup(verb.id, g)}
          className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition ${
            checkedGroup === g
              ? ok
                ? 'bg-[var(--ux-mint)]/20 text-[var(--ux-mint)]'
                : 'bg-[var(--ux-danger)]/20 text-[var(--ux-danger)]'
              : 'border border-[var(--ux-line)] bg-[var(--ux-surface)]'
          }`}
        >
          Nhóm {g === 1 ? 'I' : g === 2 ? 'II' : 'III'}
        </button>
      ))}
      {checkedGroup !== undefined && (
        <span className="text-[11px] font-bold text-[var(--ux-ink-2)]">
          {ok ? '✓ Chuẩn!' : `✗ Nhóm ${verb.group}`} • て:{' '}
          <strong className="font-jp">{verb.te}</strong> • ない:{' '}
          <strong className="font-jp">{verb.nai}</strong>
        </span>
      )}
    </div>
  );
}

function VerbRowCard({
  verb,
  checkedGroup,
  onPickGroup
}: {
  verb: VerbConjugationItem;
  checkedGroup?: 1 | 2 | 3;
  onPickGroup: (id: string, g: 1 | 2 | 3) => void;
}) {
  const hint = classifyVerbHint(verb.masu);
  return (
    <div className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-jp text-sm font-extrabold">
            {verb.kanji ? `${verb.kanji} (${verb.masu})` : verb.masu}
          </span>
          <span className="ml-2 text-xs text-[var(--ux-ink-2)]">— {verb.meaningVi}</span>
        </div>
        <AudioButton text={verb.masu} size="sm" label="" />
      </div>
      <VerbGroupButtons verb={verb} checkedGroup={checkedGroup} onPickGroup={onPickGroup} />
      {checkedGroup !== undefined && (
        <p className="text-[11px] text-[var(--ux-ink-3)]">{verb.noteVi ?? hint.tipVi}</p>
      )}
    </div>
  );
}

function VerbTrainerHeader({
  lessonId,
  total,
  correctCount,
  isMastered,
  onMastered
}: {
  lessonId: number;
  total: number;
  correctCount: number;
  isMastered: boolean;
  onMastered: (lessonId: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent-ink)]">
          <BookCheck className="h-3 w-3" /> Pha 1 • Thuộc Động từ & Chia Nhóm ({total} từ)
        </span>
        <h3 className="mt-1 text-sm font-extrabold">
          Luyện nhận diện Nhóm I / II / III trước khi sang Pha 2 (Ngữ pháp & Đọc hiểu)
        </h3>
      </div>
      <button
        type="button"
        onClick={() => onMastered(lessonId)}
        className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
          isMastered
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
        }`}
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
        {isMastered ? 'Đã thuộc Pha 1 Động từ' : `Xác nhận xong Pha 1 (${correctCount}/${total})`}
      </button>
    </div>
  );
}

interface LessonVerbTrainerProps {
  readonly lessonId: number;
  readonly isMastered: boolean;
  readonly onMastered: (lessonId: number) => void;
}

/**
 * Phase 1 verb-mastery trainer embedded at the start of Step 2 so learners master verb groups before grammar/reading application.
 */
export function LessonVerbTrainer({ lessonId, isMastered, onMastered }: LessonVerbTrainerProps) {
  const verbs = useMemo(
    () => N5_VERB_CONJUGATIONS.filter((v) => v.lessonId === lessonId),
    [lessonId]
  );
  const [picks, setPicks] = useState<Record<string, 1 | 2 | 3>>({});
  const [showAll, setShowAll] = useState(verbs.length <= 6);
  if (verbs.length === 0) return null;

  const correctCount = verbs.filter((v) => picks[v.id] === v.group).length;
  const visible = showAll ? verbs : verbs.slice(0, 6);

  return (
    <section className="rounded-2xl border border-[var(--ux-accent)]/35 bg-[var(--ux-surface)] p-4 space-y-3">
      <VerbTrainerHeader
        lessonId={lessonId}
        total={verbs.length}
        correctCount={correctCount}
        isMastered={isMastered}
        onMastered={onMastered}
      />
      <VerbGroupRuleCard lessonId={lessonId} />
      <div className="space-y-2">
        {visible.map((verb) => (
          <VerbRowCard
            key={verb.id}
            verb={verb}
            checkedGroup={picks[verb.id]}
            onPickGroup={(id, g) => setPicks((p) => ({ ...p, [id]: g }))}
          />
        ))}
      </div>
      {verbs.length > 6 && (
        <button
          type="button"
          onClick={() => setShowAll((s) => !s)}
          className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ux-accent)]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {showAll
            ? 'Thu gọn danh sách động từ'
            : `Xem đủ cả ${verbs.length} động từ Bài ${lessonId}`}
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      )}
    </section>
  );
}
