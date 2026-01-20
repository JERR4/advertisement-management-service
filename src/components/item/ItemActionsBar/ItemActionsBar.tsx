import { Box, Button, Stack } from '@mui/material';
import React from 'react';

type ItemActionsBarProps = {
  actionLoading: boolean;
  canApprove: boolean;
  canReject: boolean;
  canRequestChanges: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  onApprove: () => void;
  onOpenReject: () => void;
  onOpenRequest: () => void;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export const ItemActionsBar = React.memo(
  ({
    actionLoading,
    canApprove,
    canReject,
    canRequestChanges,
    hasPrev,
    hasNext,
    onApprove,
    onOpenReject,
    onOpenRequest,
    onBack,
    onPrev,
    onNext,
  }: ItemActionsBarProps) => {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xxs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: { xxs: 'center', md: 'space-between' },
          width: '100%',
        }}
      >
        <Stack direction="row" spacing={2} mt={3}>
          <Button
            variant="contained"
            color="success"
            onClick={onApprove}
            disabled={actionLoading || !canApprove}
          >
            Одобрить
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={onOpenReject}
            disabled={actionLoading || !canReject}
          >
            Отклонить
          </Button>

          <Button
            variant="contained"
            color="warning"
            onClick={onOpenRequest}
            disabled={actionLoading || !canRequestChanges}
          >
            Доработка
          </Button>
        </Stack>

        <Stack direction="row" spacing={2} mt={3}>
          <Button onClick={onBack}>← К списку</Button>

          <Button onClick={onPrev} disabled={!hasPrev}>
            ◀ Пред
          </Button>

          <Button onClick={onNext} disabled={!hasNext}>
            След ▶
          </Button>
        </Stack>
      </Box>
    );
  },
);
