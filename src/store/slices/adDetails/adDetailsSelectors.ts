import type { RootState } from '@/store';

export const selectAdDetails = (s: RootState) => s.adDetails.ad;
export const selectAdDetailsLoading = (s: RootState) => s.adDetails.loading;
export const selectAdDetailsError = (s: RootState) => s.adDetails.error;
export const selectAdDetailsActionLoading = (s: RootState) => s.adDetails.actionLoading;
