import type { StatsPeriod } from '@api/statsApi';
import { showError } from '@utils/toast';
import { exportStatsToCsv } from '@utils/statsExport';
import { exportStatsToPdf } from '@utils/statsExportPdf';
import { useCallback } from 'react';
import type {
  ActivityData,
  CategoriesData,
  DecisionsData,
  StatsSummary,
} from '@api/types/stats.ts';

type UseStatsExportArgs = {
  summary: StatsSummary | null;
  activity: ActivityData[] | null;
  decisions: DecisionsData | null;
  categories: CategoriesData | null;
  period: StatsPeriod;
  moderatorName: string | null;
};

export const useStatsExport = ({
  summary,
  activity,
  decisions,
  categories,
  period,
  moderatorName,
}: UseStatsExportArgs) => {
  const hasData = !!(summary || activity || decisions || categories);

  const handleExportCsv = useCallback(() => {
    if (!hasData) {
      showError('Нет данных для экспорта');
      return;
    }

    exportStatsToCsv({
      activity: activity ?? null,
      period,
    });
  }, [hasData, activity, period]);

  const handleExportPdf = useCallback(() => {
    if (!hasData) {
      showError('Нет данных для экспорта');
      return;
    }

    exportStatsToPdf({
      summary,
      activity: activity ?? null,
      decisions: decisions ?? null,
      categories: categories ?? null,
      period,
      moderatorName: moderatorName ?? null,
    });
  }, [hasData, summary, activity, decisions, categories, period, moderatorName]);

  return { handleExportCsv, handleExportPdf };
};
