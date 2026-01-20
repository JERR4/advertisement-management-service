import type { ActivityData } from '@api/types/stats';
import { downloadFile } from '@utils/download';
import { formatFileDate } from '@utils/formatTime/formatTime.ts';

export type StatsExportPayload = {
  activity: ActivityData[] | null;
  period: string;
};

const csvEscape = (value: unknown): string => {
  if (value == null) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const exportStatsToCsv = ({ activity, period }: StatsExportPayload) => {
  const lines: string[] = [];
  const sep = ',';

  lines.push(['Дата', 'Одобрено', 'Отклонено', 'Доработка'].join(sep));

  if (activity && activity.length) {
    for (const a of activity) {
      lines.push(
        [
          csvEscape(a.date),
          csvEscape(a.approved),
          csvEscape(a.rejected),
          csvEscape(a.requestChanges),
        ].join(sep),
      );
    }
  } else {
    lines.push(['Нет данных', '', '', ''].join(sep));
  }

  const content = '\uFEFF' + lines.join('\r\n');

  downloadFile({
    filename: `moderation-stats-${period}-${formatFileDate()}.csv`,
    content,
    mimeType: 'text/csv;charset=utf-8;',
  });
};
