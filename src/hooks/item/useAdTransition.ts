import { useEffect, useState } from 'react';
import type { Advertisement } from '@api/types/ads';

export const useAdTransition = (ad: Advertisement | null) => {
  const [visible, setVisible] = useState(true);
  const [localAd, setLocalAd] = useState<Advertisement | null>(ad);

  useEffect(() => {
    if (!ad) return;

    let showTimer: number | undefined;

    const hideTimer = window.setTimeout(() => {
      setVisible(false);

      showTimer = window.setTimeout(() => {
        setLocalAd(ad);
        setVisible(true);
      }, 400);
    }, 0);

    return () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
      }
      if (showTimer) {
        clearTimeout(showTimer);
      }
    };
  }, [ad, ad?.id]);

  return { visible, localAd };
};
