import type { NoteAnchorType, NoteHighlightColor, StudyNote } from '../../types/notes';

export interface NoteFilterCriteria {
  readonly query?: string;
  readonly lessonId?: number | null;
  readonly anchorType?: NoteAnchorType | 'all';
  readonly color?: NoteHighlightColor | 'all';
  readonly pinnedOnly?: boolean;
}

/**
 * Filters and sorts StudyNotes (pinned first, then newest updated).
 */
export function filterStudyNotes(
  notes: readonly StudyNote[],
  criteria: NoteFilterCriteria
): StudyNote[] {
  const q = (criteria.query ?? '').trim().toLowerCase();

  return notes
    .filter((n) => {
      if (criteria.pinnedOnly && !n.isPinned) return false;
      if (
        criteria.lessonId !== undefined &&
        criteria.lessonId !== null &&
        n.lessonId !== criteria.lessonId
      ) {
        return false;
      }
      if (
        criteria.anchorType &&
        criteria.anchorType !== 'all' &&
        n.anchorType !== criteria.anchorType
      ) {
        return false;
      }
      if (criteria.color && criteria.color !== 'all' && n.highlightColor !== criteria.color) {
        return false;
      }
      if (!q) return true;
      const haystack = `${n.title} ${n.content} ${n.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    })
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return b.updatedAt - a.updatedAt;
    });
}

/**
 * Exports StudyNotes into a clean Markdown document for backup or printing.
 */
export function exportNotesToMarkdown(notes: readonly StudyNote[]): string {
  if (notes.length === 0) {
    return '# Sổ ghi chép học tiếng Nhật N5\n\n(Chưa có ghi chú nào)\n';
  }
  const lines = ['# Sổ ghi chép học tiếng Nhật N5', ''];
  for (const n of notes) {
    const lessonTag = n.lessonId ? `Bài ${n.lessonId}` : 'Tổng hợp';
    const pin = n.isPinned ? ' [Ghim]' : '';
    const tags = n.tags.length > 0 ? `Tags: ${n.tags.map((t) => `#${t}`).join(' ')}` : '';
    lines.push(`## ${n.title || 'Ghi chú không tiêu đề'}${pin}`);
    lines.push(`- Nguồn: ${lessonTag} (${n.anchorType}) | Màu: ${n.highlightColor}`);
    if (tags) lines.push(`- ${tags}`);
    lines.push('');
    lines.push(n.content.trim());
    lines.push('');
    lines.push('---');
    lines.push('');
  }
  return lines.join('\n');
}
