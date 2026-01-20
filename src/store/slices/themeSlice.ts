import { createSlice } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

type ThemeState = {
  mode: ThemeMode;
};

const THEME_STORAGE_KEY = 'avito-moderation-theme';

const safeGet = (): ThemeMode | null => {
  try {
    if (typeof window === 'undefined') return null;
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'dark' || stored === 'light' ? stored : null;
  } catch (err) {
    console.error('localStorage ErrorComponent:', err);
    return null;
  }
};

const safeSet = (value: ThemeMode) => {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(THEME_STORAGE_KEY, value);
  } catch (err) {
    console.error('localStorage ErrorComponent:', err);
  }
};

const getInitialMode = (): ThemeMode => {
  const stored = safeGet();
  if (stored) return stored;

  try {
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch (err) {
    console.error('localStorage ErrorComponent:', err);
  }

  return 'light';
};

const initialState: ThemeState = {
  mode: getInitialMode(),
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      safeSet(state.mode);
    },
    setTheme(state, action: { payload: ThemeMode }) {
      state.mode = action.payload;
      safeSet(state.mode);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
