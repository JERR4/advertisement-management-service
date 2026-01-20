import { useMemo } from 'react';
import type { StatsPeriod } from '@api/statsApi';
import type { ActivityData, CategoriesData, DecisionsData, StatsSummary } from '@api/types/stats.ts';

export const useStatsCharts = (
  summary:  StatsSummary | null,
  activity: ActivityData[] | null,
  decisions: DecisionsData | null,
  categories: CategoriesData | null,
  period: StatsPeriod,
) => {
  const totalForPeriod = useMemo(() => {
    if (!summary) return '—';

    switch (period) {
      case 'today':
        return summary.totalReviewedToday;
      case 'week':
        return summary.totalReviewedThisWeek;
      case 'month':
        return summary.totalReviewedThisMonth;
      default:
        return summary.totalReviewed;
    }
  }, [summary, period]);

  const activityChartData =
    activity?.map((d) => ({
      date: new Date(d.date).toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
      }),
      total: d.approved + d.rejected + d.requestChanges,
    })) ?? [];

  const decisionsChartData = decisions
    ? [
        { name: 'Одобрено', value: decisions.approved },
        { name: 'Отклонено', value: decisions.rejected },
        { name: 'Доработка', value: decisions.requestChanges },
      ]
    : [];

  const categoriesChartData = categories
    ? Object.entries(categories).map(([name, value]) => ({
        name,
        value,
      }))
    : [];

  return {
    totalForPeriod,
    activityChartData,
    decisionsChartData,
    categoriesChartData,
  };
};
