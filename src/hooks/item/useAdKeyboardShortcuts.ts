import { useEffect } from 'react';
import type { Advertisement } from '@api/types/ads.ts';

type Options = {
  ad: Advertisement | null;
  actionLoading: boolean;
  canApprove: boolean;
  canReject: boolean;
  prevAdId: number | null;
  nextAdId: number | null;
  onApprove: () => void;
  onOpenReject: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export const useAdKeyboardShortcuts = ({
  ad,
  actionLoading,
  canApprove,
  canReject,
  prevAdId,
  nextAdId,
  onApprove,
  onOpenReject,
  onPrev,
  onNext,
}: Options) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable) {
          return;
        }
      }

      switch (e.key) {
        case 'a':
        case 'A':
          if (!actionLoading && canApprove && ad) {
            e.preventDefault();
            onApprove();
          }
          break;

        case 'd':
        case 'D':
          if (!actionLoading && canReject && ad) {
            e.preventDefault();
            onOpenReject();
          }
          break;

        case 'ArrowRight':
          if (nextAdId) {
            e.preventDefault();
            onNext();
          }
          break;

        case 'ArrowLeft':
          if (prevAdId) {
            e.preventDefault();
            onPrev();
          }
          break;

        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    ad,
    actionLoading,
    canApprove,
    canReject,
    prevAdId,
    nextAdId,
    onApprove,
    onOpenReject,
    onPrev,
    onNext,
  ]);
};
