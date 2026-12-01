import { Download, Upload } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';
import { parseBackup, serializeBackup } from '../../storage/backup';
import type { StudyDatabaseState } from '../../types/progress';

interface BackupPanelProps {
  readonly db: StudyDatabaseState;
  readonly onImport: (nextState: StudyDatabaseState) => void;
}

function downloadJsonBackup(db: StudyDatabaseState) {
  const blob = new Blob([serializeBackup(db)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `minna-n5-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

async function importBackupFile(
  e: ChangeEvent<HTMLInputElement>,
  onImport: (next: StudyDatabaseState) => void,
  setMsg: (m: string) => void
) {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    onImport(parseBackup(await file.text()));
    setMsg('Khôi phục dữ liệu thành công!');
  } catch (err) {
    setMsg(err instanceof Error ? err.message : 'Lỗi đọc file sao lưu.');
  }
  e.target.value = '';
}

/**
 * Provides JSON progress export and import for offline backup across devices.
 */
export function BackupPanel({ db, onImport }: BackupPanelProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  return (
    <section className="space-y-2.5 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4">
      <h3 className="text-sm font-bold">Sao lưu & Khôi phục</h3>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            downloadJsonBackup(db);
            setMessage('Đã xuất file sao lưu.');
          }}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border-default)] text-xs font-bold"
        >
          <Download className="h-4 w-4 text-[var(--color-brand-primary)]" /> Xuất JSON
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border-default)] text-xs font-bold"
        >
          <Upload className="h-4 w-4 text-[var(--color-brand-primary)]" /> Nhập JSON
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={(e) => void importBackupFile(e, onImport, setMessage)}
      />
      {message && (
        <p className="text-xs font-medium text-[var(--color-brand-primary)]">{message}</p>
      )}
    </section>
  );
}
