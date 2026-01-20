import { Box, Grid, Pagination, Stack, Typography } from '@mui/material';
import NotFound from '@assets/not-found.jpg';
import { AdCard } from '@components/ads/AdCard/AdCard';
import styles from './AdsGridWithPagination.module.css';
import React, { useMemo } from 'react';

type Props = {
  ads: any[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
  } | null;
  selectedIds: number[];
  onToggleSelect: (id: number) => void;
  onPageChange: (page: number) => void;
};

export const AdsGridWithPagination = React.memo(
  ({ ads, pagination, selectedIds, onToggleSelect, onPageChange }: Props) => {
    const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

    if (ads.length === 0) {
      return (
        <Box
          sx={{
            width: '100%',
            flexDirection: 'column',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            component="img"
            src={NotFound}
            alt="Не найдено"
            sx={{
              width: '30%',
              height: 'auto',
              objectFit: 'contain',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          />
          <Typography
            sx={{
              fontSize: {
                xxs: 'clamp(1.4rem, 4vw, 2.5rem)',
              },
              fontWeight: 600,
            }}
          >
            Объявлений не найдено.
          </Typography>
        </Box>
      );
    }

    return (
      <>
        <Grid sx={{ width: '100%' }} container spacing={2}>
          {ads.map((ad) => (
            <Grid key={ad.id} size={{ xxs: 12, lg: 6 }} className={styles.cardAppear}>
              <AdCard
                ad={ad}
                selectable
                selected={selectedSet.has(ad.id)}
                onToggleSelect={onToggleSelect}
              />
            </Grid>
          ))}
        </Grid>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mt={3}
          flexWrap="wrap"
          gap={2}
        >
          <Typography variant="body2" color="text.secondary">
            Всего объявлений: {pagination?.totalItems ?? '—'}
          </Typography>

          {pagination && pagination.totalPages > 1 && (
            <Pagination
              page={pagination.currentPage}
              count={pagination.totalPages}
              onChange={(_, page) => onPageChange(page)}
              color="primary"
            />
          )}
        </Stack>
      </>
    );
  },
);
