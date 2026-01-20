import { createAsyncThunk } from '@reduxjs/toolkit';
import { statsApi } from '@api/statsApi';
import type { StatsQuery } from '@api/statsApi';

export const fetchStatsSummary = createAsyncThunk(
  'stats/fetchSummary',
  async (params: StatsQuery, { signal }) => {
    return await statsApi.getSummary(params, signal);
  },
);

export const fetchStatsActivity = createAsyncThunk(
  'stats/fetchActivity',
  async (params: StatsQuery, { signal }) => {
    return await statsApi.getActivity(params, signal);
  },
);

export const fetchStatsDecisions = createAsyncThunk(
  'stats/fetchDecisions',
  async (params: StatsQuery, { signal }) => {
    return await statsApi.getDecisions(params, signal);
  },
);

export const fetchStatsCategories = createAsyncThunk(
  'stats/fetchCategories',
  async (params: StatsQuery, { signal }) => {
    return await statsApi.getCategories(params, signal);
  },
);
