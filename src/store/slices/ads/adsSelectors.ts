import type { RootState } from '@/store';

export const selectAdsList = (state: RootState) => state.ads.list;
export const selectAdsPagination = (state: RootState) => state.ads.pagination;
export const selectAdsLoading = (state: RootState) => state.ads.loadingList;
export const selectAdsListError = (state: RootState) => state.ads.errorList;
