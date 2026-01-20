import { Box, Button, Checkbox, FormControlLabel, Stack, Typography } from '@mui/material';
import React from 'react';

type Props = {
  hasAds: boolean;
  selectedCount: number;
  allSelectedOnPage: boolean;
  someSelectedOnPage: boolean;
  bulkLoading: boolean;
  onToggleSelectAll: (checked: boolean) => void;
  onBulkApprove: () => void;
  onBulkRejectOpen: () => void;
};

export const BulkToolbar = React.memo(
  ({
    hasAds,
    selectedCount,
    allSelectedOnPage,
    someSelectedOnPage,
    bulkLoading,
    onToggleSelectAll,
    onBulkApprove,
    onBulkRejectOpen,
  }: Props) => {
    if (!hasAds) return null;

    return (
      <>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mb={2}
          flexWrap="wrap"
          gap={2}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={allSelectedOnPage}
                indeterminate={someSelectedOnPage}
                onChange={(e) => onToggleSelectAll(e.target.checked)}
              />
            }
            label="Выбрать все на странице"
          />

          {selectedCount > 0 && (
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
              <Typography variant="body2" color="text.secondary">
                Выбрано: {selectedCount}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: { xxs: 'column', sm: 'row' }, gap: 2 }}>
                <Button
                  size="small"
                  variant="contained"
                  color="success"
                  onClick={onBulkApprove}
                  disabled={bulkLoading}
                >
                  Одобрить выбранные
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  color="error"
                  onClick={onBulkRejectOpen}
                  disabled={bulkLoading}
                >
                  Отклонить выбранные
                </Button>
              </Box>
            </Stack>
          )}
        </Stack>
      </>
    );
  },
);
