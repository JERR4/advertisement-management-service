import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type LastListLocation = {
  pathname: string;
  search: string;
};

type NavigationState = {
  lastListLocation: LastListLocation | null;
};

const initialState: NavigationState = {
  lastListLocation: null,
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setLastListLocation(state, action: PayloadAction<LastListLocation>) {
      state.lastListLocation = action.payload;
    },
  },
});

export const { setLastListLocation } = navigationSlice.actions;
export const navigationReducer = navigationSlice.reducer;
