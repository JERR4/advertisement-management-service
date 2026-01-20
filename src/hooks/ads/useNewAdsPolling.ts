import { useEffect, useRef, useState } from 'react';
import { adsApi } from '@api/adsApi.ts';
import type { AdsQuery, Advertisement } from '@api/types/ads.ts';

export const useNewAdsPolling = (
  query: AdsQuery,
  ads: Advertisement[],
  loading: boolean,
  error: string | null,
) => {
  const [newAdsCount, setNewAdsCount] = useState(0);
  const pollingRef = useRef<number | null>(null);

  useEffect(() => {
    if (loading || error) return;

    if (pollingRef.current !== null) {
      clearInterval(pollingRef.current);
    }

    const poll = async () => {
      if (document.hidden) return;
      try {
        const latest = await adsApi.getAds({ ...query, page: 1 }, undefined);
        const existingIds = new Set(ads.map((a) => a.id));
        const fresh = latest.ads.filter((a) => !existingIds.has(a.id));
        if (fresh.length > 0) setNewAdsCount(fresh.length);
      } catch (error) {
        console.error(error);
      }
    };

    pollingRef.current = window.setInterval(poll, 8000);

    return () => {
      if (pollingRef.current !== null) {
        clearInterval(pollingRef.current);
      }
    };
  }, [query, ads, loading, error]);

  const resetNewAds = () => setNewAdsCount(0);

  return { newAdsCount, resetNewAds };
};
