import { createSlice } from '@reduxjs/toolkit';
import { fetchAdById, approveAd, rejectAd, requestChangesAd } from './adDetailsThunks';
import type { Advertisement } from '@api/types/ads';

type AdDetailsState = {
  ad: Advertisement | null;
  loading: boolean;
  error: string | null;
  actionLoading: boolean;
};

const initialState: AdDetailsState = {
  ad: null,
  loading: false,
  error: null,
  actionLoading: false,
};

const adDetailsSlice = createSlice({
  name: 'adDetails',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAdById.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchAdById.fulfilled, (state, action) => {
      state.loading = false;
      state.ad = action.payload;
    });
    builder.addCase(fetchAdById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? 'Ошибка загрузки объявления';
    });

    builder.addCase(approveAd.pending, (state) => {
      state.actionLoading = true;
    });
    builder.addCase(approveAd.fulfilled, (state, action) => {
      state.actionLoading = false;
      state.ad = action.payload.ad;
    });
    builder.addCase(approveAd.rejected, (state, action) => {
      state.actionLoading = false;
      state.error = action.error.message ?? 'Ошибка при одобрении';
    });

    builder.addCase(rejectAd.pending, (state) => {
      state.actionLoading = true;
    });
    builder.addCase(rejectAd.fulfilled, (state, action) => {
      state.actionLoading = false;
      state.ad = action.payload.ad;
    });
    builder.addCase(rejectAd.rejected, (state, action) => {
      state.actionLoading = false;
      state.error = action.error.message ?? 'Ошибка при отклонении';
    });

    builder.addCase(requestChangesAd.pending, (state) => {
      state.actionLoading = true;
    });
    builder.addCase(requestChangesAd.fulfilled, (state, action) => {
      state.actionLoading = false;
      state.ad = action.payload.ad;
    });
    builder.addCase(requestChangesAd.rejected, (state, action) => {
      state.actionLoading = false;
      state.error = action.error.message ?? 'Ошибка при запросе изменений';
    });
  },
});

export const adDetailsReducer = adDetailsSlice.reducer;
