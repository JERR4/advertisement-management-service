import { createAsyncThunk } from '@reduxjs/toolkit';
import { adsApi } from '@api/adsApi';
import type { AdsQuery } from '@api/types/ads';

export const fetchAds = createAsyncThunk('ads/fetchAds', async (params: AdsQuery, { signal }) => {
  return await adsApi.getAds(params, signal);
});
