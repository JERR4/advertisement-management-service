import { createAsyncThunk } from '@reduxjs/toolkit';
import { adsApi } from '@api/adsApi';
import type { RejectPayload, RequestChangesPayload } from '@api/types/moderation';

export const fetchAdById = createAsyncThunk(
  'adDetails/fetchAdById',
  async (id: number, { signal }) => {
    return await adsApi.getById(id, signal);
  },
);

export const approveAd = createAsyncThunk('adDetails/approveAd', async (id: number, { signal }) => {
  const result = await adsApi.approve(id, signal);
  console.log(result);
  return result;
});

export const rejectAd = createAsyncThunk(
  'adDetails/rejectAd',
  async ({ id, payload }: { id: number; payload: RejectPayload }, { signal }) => {
    return await adsApi.reject(id, payload, signal);
  },
);

export const requestChangesAd = createAsyncThunk(
  'adDetails/requestChangesAd',
  async ({ id, payload }: { id: number; payload: RequestChangesPayload }, { signal }) => {
    return await adsApi.requestChanges(id, payload, signal);
  },
);
