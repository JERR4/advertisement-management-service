import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Advertisement, AdsListResponse } from '@api/types/ads';
import { fetchAds } from './adsThunks';

export type AdsState = {
  list: Advertisement[];
  pagination: AdsListResponse['pagination'] | null;

  loadingList: boolean;
  errorList: string | null;
};

const initialState: AdsState = {
  list: [],
  pagination: null,

  loadingList: false,
  errorList: null,
};

export const adsSlice = createSlice({
  name: 'ads',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAds.pending, (state) => {
        state.loadingList = true;
        state.errorList = null;
      })
      .addCase(fetchAds.fulfilled, (state, action: PayloadAction<AdsListResponse>) => {
        state.loadingList = false;
        state.list = action.payload.ads;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAds.rejected, (state, action) => {
        state.loadingList = false;
        state.errorList = action.error.message ?? 'Ошибка при загрузке объявлений';
      });
  },
});

export const adsReducer = adsSlice.reducer;
