import { useRef, useState, type ChangeEvent } from 'react';
import { Download, HardDrive, Upload } from 'lucide-react';
import type { StudyDatabaseState } from '../types/progress';

function isValidBackup(raw: unknown): raw is StudyDatabaseState {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  return (
    typeof obj.vocabProgress === 'object' &&
    obj.vocabProgress !== null &&
    typeof obj.lessonProgress === 'object' &&
    obj.lessonProgress !== null &&
    typeof obj.settings === 'object' &&
    obj.settings !== null
  );
}

function downloadJson(db: StudyDatabaseState): void {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `minna-n5-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Local-first backup and restore controls exporting/importing StudyDatabaseState as JSON.
 */
export function ProgressBackupCard({ db, onImportDatabase }: { db: StudyDatabaseState; onImportDatabase?: (next: StudyDatabaseState) => void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const exportJson = () => { downloadJson(db); setNotice({ ok: true, text: 'Đã tải xuống file sao lưu JSON.' }); };
  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onImportDatabase) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isValidBackup(parsed)) { setNotice({ ok: false, text: 'File JSON không đúng định dạng sao lưu Minna N5.' }); return; }
      onImportDatabase(parsed);
      setNotice({ ok: true, text: 'Đã khôi phục toàn bộ tiến độ thành công.' });
    } catch {
      setNotice({ ok: false, text: 'Không đọc được file JSON. Hãy chọn file sao lưu hợp lệ.' });
    }
  };
  return (
    <section className="apple-card space-y-2.5 p-4">
      <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
        <HardDrive className="h-4 w-4 text-[var(--ux-mint)]" aria-hidden="true" /> Lưu trữ & sao lưu tiến độ
      </h3>
      <p className="text-xs text-[var(--ux-ink-2)]">Tiến độ tự động lưu trên máy. Nên xuất JSON định kỳ để không mất dữ liệu khi xóa cache hoặc đổi thiết bị.</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={exportJson} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--ux-accent)] px-3.5 text-xs font-bold text-[var(--ux-accent-ink)]">
          <Download className="h-3.5 w-3.5" aria-hidden="true" /> Xuất JSON
        </button>
        {onImportDatabase && (
          <>
            <button type="button" onClick={() => inputRef.current?.click()} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3.5 text-xs font-bold text-[var(--ux-ink)]">
              <Upload className="h-3.5 w-3.5 text-[var(--ux-accent)]" aria-hidden="true" /> Nhập JSON
            </button>
            <input ref={inputRef} type="file" accept="application/json,.json" onChange={handleImport} className="hidden" aria-label="Chọn file sao lưu JSON" />
          </>
        )}
      </div>
      {notice && <p className={`text-[11px] font-semibold ${notice.ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'}`}>{notice.text}</p>}
    </section>
  );
}
