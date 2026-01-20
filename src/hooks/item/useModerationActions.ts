import { useState, useMemo } from 'react';
import { useAppDispatch } from '@hooks/redux';
import { approveAd, rejectAd, requestChangesAd } from '@store/slices/adDetails/adDetailsThunks';
import { showError, showSuccess } from '@utils/toast';
import type { ModerationReason } from '@api/types/moderation';
import type { Advertisement } from '@api/types/ads.ts';

type ModerationSubmitPayload = {
  reason: ModerationReason;
  comment?: string;
};

export const useModerationActions = (ad: Advertisement | null, actionLoading: boolean) => {
  const dispatch = useAppDispatch();

  const [isRejectOpen, setRejectOpen] = useState(false);
  const [isRequestOpen, setRequestOpen] = useState(false);

  const canApprove = useMemo(() => (ad ? ad.status !== 'approved' : false), [ad]);
  const canReject = useMemo(() => (ad ? ad.status !== 'rejected' : false), [ad]);
  const canRequestChanges = useMemo(() => (ad ? ad.status !== 'draft' : false), [ad]);

  const handleApprove = async () => {
    if (!ad) return;
    try {
      await dispatch(approveAd(ad.id)).unwrap();
      showSuccess('Объявление успешно одобрено', { id: 'ads-approve-success' });
    } catch {
      showError('Не удалось одобрить объявление', {
        id: 'ads-approve-failed',
      });
    }
  };

  const handleRejectSubmit = async ({ reason, comment }: ModerationSubmitPayload) => {
    if (!ad) return;

    try {
      await dispatch(
        rejectAd({
          id: ad.id,
          payload: { reason, comment },
        }),
      ).unwrap();

      showSuccess('Объявление успешно отклонено', {
        id: 'ads-reject-success',
      });
    } catch {
      showError('Ошибка при отклонении объявления', {
        id: 'ads-reject-failed',
      });
      throw new Error('reject failed');
    }
  };

  const handleRequestChangesSubmit = async ({ reason, comment }: ModerationSubmitPayload) => {
    if (!ad) return;

    try {
      await dispatch(
        requestChangesAd({
          id: ad.id,
          payload: { reason, comment },
        }),
      ).unwrap();

      showSuccess('Запрос изменений успешно отправлен', {
        id: 'ads-change-success',
      });
    } catch {
      showError('Не удалось отправить запрос доработки', {
        id: 'ads-change-failed',
      });
      throw new Error('request-changes failed');
    }
  };

  return {
    isRejectOpen,
    setRejectOpen,
    isRequestOpen,
    setRequestOpen,
    canApprove,
    canReject,
    canRequestChanges,
    handleApprove,
    handleRejectSubmit,
    handleRequestChangesSubmit,
    actionLoading,
  };
};
