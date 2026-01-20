import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@hooks/redux';
import {
  fetchStatsSummary,
  fetchStatsActivity,
  fetchStatsDecisions,
  fetchStatsCategories,
} from '@store/slices/stats/statsThunks';
import {
  selectStatsSummary,
  selectStatsActivity,
  selectStatsDecisions,
  selectStatsCategories,
  selectStatsLoading,
  selectStatsError,
} from '@store/slices/stats/statsSelectors';
import type { StatsPeriod } from '@api/statsApi';
import { showError } from '@utils/toast';

export const useStatsData = (period: StatsPeriod) => {
  const dispatch = useAppDispatch();

  const summary = useAppSelector(selectStatsSummary);
  const activity = useAppSelector(selectStatsActivity);
  const decisions = useAppSelector(selectStatsDecisions);
  const categories = useAppSelector(selectStatsCategories);
  const loading = useAppSelector(selectStatsLoading);
  const error = useAppSelector(selectStatsError);

  const errorShownRef = useRef<string | null>(null);

  useEffect(() => {
    const params = { period };
    dispatch(fetchStatsSummary(params));
    dispatch(fetchStatsActivity(params));
    dispatch(fetchStatsDecisions(params));
    dispatch(fetchStatsCategories(params));
  }, [dispatch, period]);

  useEffect(() => {
    if (error && error !== errorShownRef.current) {
      errorShownRef.current = error;
      showError(error, { id: 'stats-ErrorComponent' });
    }
  }, [error]);

  return {
    summary,
    activity,
    decisions,
    categories,
    loading,
    error,
  };
};
