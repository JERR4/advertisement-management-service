import { createSlice } from '@reduxjs/toolkit';
import {
  fetchStatsSummary,
  fetchStatsActivity,
  fetchStatsDecisions,
  fetchStatsCategories,
} from './statsThunks';

import type { StatsSummary, ActivityData, DecisionsData, CategoriesData } from '@api/types/stats';

interface StatsState {
  summary: StatsSummary | null;
  activity: ActivityData[] | null;
  decisions: DecisionsData | null;
  categories: CategoriesData | null;

  loading: boolean;
  error: string | null;
}

const initialState: StatsState = {
  summary: null,
  activity: null,
  decisions: null,
  categories: null,

  loading: false,
  error: null,
};

export const statsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    clearStats(state) {
      state.summary = null;
      state.activity = null;
      state.decisions = null;
      state.categories = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    const start = (state: StatsState) => {
      state.loading = true;
      state.error = null;
    };
    const fail = (state: StatsState, action: { error: { message?: string | undefined } }) => {
      state.loading = false;
      state.error = action.error.message ?? 'Ошибка загрузки статистики';
    };

    builder
      .addCase(fetchStatsSummary.pending, start)
      .addCase(fetchStatsSummary.fulfilled, (state: StatsState, action) => {
        state.loading = false;
        state.summary = action.payload;
      })
      .addCase(fetchStatsSummary.rejected, fail);

    builder
      .addCase(fetchStatsActivity.pending, start)
      .addCase(fetchStatsActivity.fulfilled, (state, action) => {
        state.loading = false;
        state.activity = action.payload;
      })
      .addCase(fetchStatsActivity.rejected, fail);

    builder
      .addCase(fetchStatsDecisions.pending, start)
      .addCase(fetchStatsDecisions.fulfilled, (state, action) => {
        state.loading = false;
        state.decisions = action.payload;
      })
      .addCase(fetchStatsDecisions.rejected, fail);

    builder
      .addCase(fetchStatsCategories.pending, start)
      .addCase(fetchStatsCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchStatsCategories.rejected, fail);
  },
});

export const statsReducer = statsSlice.reducer;
export const { clearStats } = statsSlice.actions;
