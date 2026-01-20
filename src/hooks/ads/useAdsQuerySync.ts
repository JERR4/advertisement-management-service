import { useLocation, useSearchParams } from 'react-router-dom';
import { useMemo } from 'react';
import { buildSearchParamsFromAdsQuery, parseAdsQueryFromSearchParams } from '@utils/adsFilters.ts';

export const useAdsQuerySync = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const query = useMemo(() => parseAdsQueryFromSearchParams(searchParams), [searchParams]);

  const setQuery = (nextQuery: typeof query) => {
    const sp = buildSearchParamsFromAdsQuery(nextQuery);
    setSearchParams(sp);
  };

  const resetQuery = () => {
    const base = buildSearchParamsFromAdsQuery({
      page: 1,
      limit: query.limit,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });
    setSearchParams(base);
  };

  return { query, setQuery, resetQuery, location };
};
