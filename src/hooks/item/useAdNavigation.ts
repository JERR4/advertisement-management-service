import { useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector } from '@hooks/redux';
import { selectAdsList } from '@store/slices/ads/adsSelectors';
import { selectLastListLocation } from '@store/slices/navigation/navigationSelectors';
import { showWarning } from '@utils/toast';
import type { Advertisement } from '@api/types/ads.ts';

export const useAdNavigation = (ad: Advertisement | null) => {
  const navigate = useNavigate();
  const location = useLocation();

  const fromList = location.state?.fromList === true;

  const adsList = useAppSelector(selectAdsList);
  const lastListLocation = useAppSelector(selectLastListLocation);

  const currentIndex = useMemo(
    () => (ad && adsList && adsList.length ? adsList.findIndex((item) => item.id === ad.id) : -1),
    [ad, adsList],
  );

  const prevAdId = currentIndex > 0 ? (adsList[currentIndex - 1]?.id ?? null) : null;

  const nextAdId =
    currentIndex >= 0 && currentIndex < adsList.length - 1
      ? (adsList[currentIndex + 1]?.id ?? null)
      : null;

  const goBack = () => {
    if (lastListLocation) {
      const { pathname, search } = lastListLocation;

      navigate(`${pathname}${search}`, {
        replace: true,
      });
    } else {
      navigate('/list', { replace: true });
    }
  };

  const goToAd = (targetId: number) => {
    navigate(`/item/${targetId}`, {
      state: { fromList },
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    if (prevAdId) {
      goToAd(prevAdId);
    }
  };

  const handleNext = () => {
    if (nextAdId) {
      goToAd(nextAdId);
    }
  };

  useEffect(() => {
    if (!ad) return;

    const prev = currentIndex > 0;
    const next = currentIndex < adsList.length - 1;

    if (!prev && !next) {
      showWarning(
        'Переход между объявлениями недоступен. Измените параметры списка на главной странице',
        { id: 'ads-nav-unavailable' },
      );
    }
  }, [ad, adsList, currentIndex]);

  return {
    prevAdId,
    nextAdId,
    goBack,
    goToAd,
    handlePrev,
    handleNext,
  };
};
