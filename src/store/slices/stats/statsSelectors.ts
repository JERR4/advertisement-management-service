import type { RootState } from '@/store';

export const selectStatsSummary = (s: RootState) => s.stats.summary;
export const selectStatsActivity = (s: RootState) => s.stats.activity;
export const selectStatsDecisions = (s: RootState) => s.stats.decisions;
export const selectStatsCategories = (s: RootState) => s.stats.categories;

export const selectStatsLoading = (s: RootState) => s.stats.loading;
export const selectStatsError = (s: RootState) => s.stats.error;
