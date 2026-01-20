import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { moderatorApi } from '@api/moderatorApi';
import type { Moderator } from '@api/types/moderator';

export const fetchModerator = createAsyncThunk('moderator/fetchModerator', async () => {
  return await moderatorApi.getMe();
});

type ModeratorState = {
  data: Moderator | null;
  loading: boolean;
  error: string | null;
};

const initialState: ModeratorState = {
  data: null,
  loading: false,
  error: null,
};

const moderatorSlice = createSlice({
  name: 'moderator',
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchModerator.pending, (s) => {
      s.loading = true;
      s.error = null;
    });
    b.addCase(fetchModerator.fulfilled, (s, a) => {
      s.loading = false;
      s.data = a.payload;
    });
    b.addCase(fetchModerator.rejected, (s, a) => {
      s.loading = false;
      s.error = a.error.message ?? 'Ошибка загрузки профиля';
    });
  },
});

export const moderatorReducer = moderatorSlice.reducer;
