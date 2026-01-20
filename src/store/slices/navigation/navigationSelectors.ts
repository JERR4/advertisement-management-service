import type { RootState } from '@/store';

export const selectLastListLocation = (state: RootState) => state.navigation.lastListLocation;
