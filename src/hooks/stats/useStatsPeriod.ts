import { useSearchParams } from 'react-router-dom';
import type { StatsPeriod } from '@api/statsApi';
import React, { useCallback } from 'react';

export const useStatsPeriod = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const periodParam = searchParams.get('period') as StatsPeriod | null;
  const period: StatsPeriod = periodParam ?? 'week';

  const handlePeriodChange = useCallback(
    (_event: React.MouseEvent<HTMLElement>, next: StatsPeriod | null) => {
      if (!next) return;
      setSearchParams({ period: next });
    },
    [setSearchParams],
  );

  return { period, handlePeriodChange };
};
