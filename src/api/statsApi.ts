import { http } from './http';
import type { StatsSummary, ActivityData, DecisionsData, CategoriesData } from './types/stats';

export type StatsPeriod = 'today' | 'week' | 'month' | 'custom';

export interface StatsQuery {
  period?: StatsPeriod;
  startDate?: string;
  endDate?: string;
}

export const statsApi = {
  getSummary: (params: StatsQuery, signal?: AbortSignal) =>
    http.get<StatsSummary>('/stats/summary', { params, signal }).then((r) => r.data),

  getActivity: (params: StatsQuery, signal?: AbortSignal) =>
    http.get<ActivityData[]>('/stats/chart/activity', { params, signal }).then((r) => r.data),

  getDecisions: (params: StatsQuery, signal?: AbortSignal) =>
    http.get<DecisionsData>('/stats/chart/decisions', { params, signal }).then((r) => r.data),

  getCategories: (params: StatsQuery, signal?: AbortSignal) =>
    http.get<CategoriesData>('/stats/chart/categories', { params, signal }).then((r) => r.data),
};
