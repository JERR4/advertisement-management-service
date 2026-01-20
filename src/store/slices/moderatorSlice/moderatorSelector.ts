import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';

export const selectModerator = (state: RootState) => state.moderator.data;

export const selectModeratorName = createSelector(
  selectModerator,
  (moderator) => moderator?.name ?? null,
);
