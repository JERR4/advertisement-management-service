import { useCallback, useEffect, useState } from 'react';
import { Box, CircularProgress, Fade, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from '@hooks/redux';
import { fetchAds } from '@store/slices/ads/adsThunks';
import {
  selectAdsList,
  selectAdsLoading,
  selectAdsPagination,
  selectAdsListError,
} from '@store/slices/ads/adsSelectors';
import { AdsFiltersPanel } from '@components/ads/AdsFiltersPanel/AdsFiltersPanel.tsx';
import { ErrorComponent } from '@components/ErrorComponent/ErrorComponent.tsx';
import { ModerationDecisionModal } from '@components/moderation/ModerationDecisionModal.tsx';
import { PageChangeConfirmDialog } from '@components/moderation/PageChangeConfirmDialog.tsx';
import { useAdsQuerySync } from '@hooks/ads/useAdsQuerySync.ts';
import { useBulkSelection } from '@hooks/ads/useBulkSelection.ts';
import { useNewAdsPolling } from '@hooks/ads/useNewAdsPolling.ts';
import type { ModerationReason } from '@api/types/moderation.ts';
import { showError, showSuccess } from '@/utils/toast';
import { adsApi } from '@/api/adsApi';
import { NewAdsBanner } from '@components/ads/NewAdsBanner/NewAdsBanner.tsx';
import { BulkToolbar } from '@components/ads/BulkToolbar/BulkToolbar.tsx';
import { AdsGridWithPagination } from '@components/ads/AdsGridWithPagination/AdsGridWithPagination.tsx';
import { setLastListLocation } from '@store/slices/navigation/navigationSlice.ts';

export const ListPage = () => {
  const dispatch = useAppDispatch();

  const { query, setQuery, resetQuery, location } = useAdsQuerySync();

  const ads = useAppSelector(selectAdsList);
  const pagination = useAppSelector(selectAdsPagination);
  const loading = useAppSelector(selectAdsLoading);
  const error = useAppSelector(selectAdsListError);

  const {
    selectedIds,
    syncSelected,
    toggleOne,
    toggleAllOnPage,
    allSelectedOnPage,
    someSelectedOnPage,
    clearSelection,
  } = useBulkSelection(ads);

  const [bulkLoading, setBulkLoading] = useState(false);
  const [isBulkRejectOpen, setBulkRejectOpen] = useState(false);
  const [pendingPage, setPendingPage] = useState<number | null>(null);
  const [isPageConfirmOpen, setPageConfirmOpen] = useState(false);

  const { newAdsCount, resetNewAds } = useNewAdsPolling(query, ads, loading, error);

  useEffect(() => {
    dispatch(fetchAds(query));
  }, [dispatch, query]);

  useEffect(() => {
    syncSelected();
  }, [syncSelected]);

  useEffect(() => {
    dispatch(setLastListLocation({ pathname: location.pathname, search: location.search || '' }));
  }, [dispatch, location.pathname, location.search]);

  const handleFiltersChange = useCallback(
    (nextQuery: typeof query) => {
      clearSelection();
      setQuery(nextQuery);
    },
    [clearSelection, setQuery],
  );

  const handleResetFilters = useCallback(() => {
    clearSelection();
    resetQuery();
  }, [clearSelection, resetQuery]);

  const applyPageChange = useCallback(
    (page: number) => {
      setQuery({ ...query, page });
    },
    [query, setQuery],
  );

  const handlePageChange = useCallback(
    (page: number) => {
      if (selectedIds.length > 0) {
        setPendingPage(page);
        setPageConfirmOpen(true);
        return;
      }
      applyPageChange(page);
    },
    [selectedIds.length, applyPageChange],
  );

  const handleConfirmPageChange = useCallback(() => {
    if (pendingPage != null) {
      clearSelection();
      applyPageChange(pendingPage);
    }
    setPendingPage(null);
    setPageConfirmOpen(false);
  }, [pendingPage, clearSelection, applyPageChange]);

  const handleCancelPageChange = useCallback(() => {
    setPendingPage(null);
    setPageConfirmOpen(false);
  }, []);

  const handleBulkApprove = useCallback(async () => {
    if (!selectedIds.length || bulkLoading) return;

    try {
      setBulkLoading(true);

      await Promise.all(selectedIds.map((id) => adsApi.approve(id)));

      showSuccess(`Одобрено объявлений: ${selectedIds.length}`, {
        id: 'ads-bulk-approve-success',
      });

      clearSelection();
      dispatch(fetchAds(query));
    } catch {
      showError('Не удалось выполнить массовое одобрение', {
        id: 'ads-bulk-approve-failed',
      });
    } finally {
      setBulkLoading(false);
    }
  }, [selectedIds, bulkLoading, clearSelection, dispatch, query]);

  const handleBulkRejectSubmit = useCallback(
    async ({ reason, comment }: { reason: ModerationReason; comment?: string }) => {
      if (!selectedIds.length || bulkLoading) return;

      try {
        setBulkLoading(true);

        await Promise.all(selectedIds.map((id) => adsApi.reject(id, { reason, comment })));

        showSuccess(`Отклонено объявлений: ${selectedIds.length}`, {
          id: 'ads-bulk-reject-success',
        });

        clearSelection();
        setBulkRejectOpen(false);
        dispatch(fetchAds(query));
      } catch {
        showError('Не удалось выполнить массовое отклонение', {
          id: 'ads-bulk-reject-failed',
        });
      } finally {
        setBulkLoading(false);
      }
    },
    [selectedIds, bulkLoading, clearSelection, dispatch, query],
  );

  const handleReloadNewAds = useCallback(() => {
    resetNewAds();
    dispatch(fetchAds(query));
  }, [resetNewAds, dispatch, query]);

  return (
    <Fade in timeout={1000}>
      <Box
        sx={{
          display: 'flex',
          width: '100%',
          height: '100%',
          flexGrow: 1,
          flexDirection: { xxs: 'column', md: 'row' },
        }}
      >
        <Box
          sx={{
            width: { xxs: '100%', md: '30%', lg: '20%' },
            paddingRight: { xxs: 0, md: 2, lg: 4 },
            flexShrink: 0,
          }}
        >
          <AdsFiltersPanel
            value={query}
            onChange={handleFiltersChange}
            onReset={handleResetFilters}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <Typography variant="h5" gutterBottom>
            Объявления
          </Typography>

          <NewAdsBanner count={newAdsCount} onClick={handleReloadNewAds} />

          <BulkToolbar
            hasAds={ads.length > 0}
            selectedCount={selectedIds.length}
            allSelectedOnPage={allSelectedOnPage}
            someSelectedOnPage={someSelectedOnPage}
            bulkLoading={bulkLoading}
            onToggleSelectAll={toggleAllOnPage}
            onBulkApprove={handleBulkApprove}
            onBulkRejectOpen={() => setBulkRejectOpen(true)}
          />

          {loading && (
            <Box display="flex" justifyContent="center" alignItems="center" flexGrow={1}>
              <CircularProgress />
            </Box>
          )}

          {error && !loading && <ErrorComponent message={error} />}

          {!loading && !error && (
            <AdsGridWithPagination
              ads={ads}
              pagination={pagination}
              selectedIds={selectedIds}
              onToggleSelect={toggleOne}
              onPageChange={handlePageChange}
            />
          )}

          <ModerationDecisionModal
            open={isBulkRejectOpen}
            onClose={() => setBulkRejectOpen(false)}
            title="Массовое отклонение объявлений"
            confirmLabel="Отклонить выбранные"
            confirmColor="error"
            loading={bulkLoading}
            onSubmit={handleBulkRejectSubmit}
          />

          <PageChangeConfirmDialog
            open={isPageConfirmOpen}
            selectedCount={selectedIds.length}
            onCancel={handleCancelPageChange}
            onConfirm={handleConfirmPageChange}
          />
        </Box>
      </Box>
    </Fade>
  );
};
