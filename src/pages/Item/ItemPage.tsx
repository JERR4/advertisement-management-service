import { useParams } from 'react-router-dom';
import { Box, CircularProgress, Typography, Fade } from '@mui/material';

import { ModerationDecisionModal } from '@components/moderation/ModerationDecisionModal.tsx';
import { ErrorComponent } from '@components/ErrorComponent/ErrorComponent.tsx';
import { ItemTopSection } from '@components/item/ItemTopSection/ItemTopSection.tsx';
import { ItemDetailsSection } from '@components/item/ItemDetailsSection/ItemDetailsSection.tsx';
import { ItemActionsBar } from '@components/item/ItemActionsBar/ItemActionsBar.tsx';
import { useAdKeyboardShortcuts } from '@hooks/item/useAdKeyboardShortcuts.ts';
import { useModerationActions } from '@hooks/item/useModerationActions.ts';
import { useAdNavigation } from '@hooks/item/useAdNavigation.ts';
import { useAdTransition } from '@hooks/item/useAdTransition.ts';
import { useAdData } from '@hooks/item/useAdData.ts';

export const ItemPage = () => {
  const { id } = useParams();

  const { ad, loading, error, actionLoading } = useAdData(id);
  const { visible, localAd } = useAdTransition(ad);
  const { prevAdId, nextAdId, goBack, handlePrev, handleNext } = useAdNavigation(ad);

  const {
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
  } = useModerationActions(ad, actionLoading);

  useAdKeyboardShortcuts({
    ad,
    actionLoading,
    canApprove,
    canReject,
    prevAdId,
    nextAdId,
    onApprove: handleApprove,
    onOpenReject: () => setRejectOpen(true),
    onPrev: handlePrev,
    onNext: handleNext,
  });

  if (loading && !ad) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" flexGrow={1}>
        <CircularProgress />
      </Box>
    );
  }

  if (!ad && error) {
    return <ErrorComponent message={error} />;
  }

  if (!localAd) return null;

  return (
    <Fade in={visible} timeout={400} mountOnEnter unmountOnExit>
      <Box sx={{ width: '100%' }}>
        <Typography variant="h5" mb={3}>
          Объявление #{localAd.id}
        </Typography>

        <ItemTopSection ad={localAd} />
        <ItemDetailsSection ad={localAd} />

        <ItemActionsBar
          actionLoading={actionLoading}
          canApprove={canApprove}
          canReject={canReject}
          canRequestChanges={canRequestChanges}
          hasPrev={!!prevAdId}
          hasNext={!!nextAdId}
          onApprove={handleApprove}
          onOpenReject={() => setRejectOpen(true)}
          onOpenRequest={() => setRequestOpen(true)}
          onBack={goBack}
          onPrev={handlePrev}
          onNext={handleNext}
        />

        <ModerationDecisionModal
          open={isRejectOpen}
          onClose={() => setRejectOpen(false)}
          title="Отклонение объявления"
          confirmLabel="Отклонить"
          confirmColor="error"
          loading={actionLoading}
          onSubmit={handleRejectSubmit}
        />

        <ModerationDecisionModal
          open={isRequestOpen}
          onClose={() => setRequestOpen(false)}
          title="Запрос доработки объявления"
          confirmLabel="Отправить запрос"
          confirmColor="warning"
          loading={actionLoading}
          onSubmit={handleRequestChangesSubmit}
        />
      </Box>
    </Fade>
  );
};
