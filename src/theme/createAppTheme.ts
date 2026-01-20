import { createTheme } from '@mui/material/styles';
import type { ThemeMode } from '@store/slices/themeSlice.ts';

export const createAppTheme = (mode: ThemeMode) =>
  createTheme({
    breakpoints: {
      values: {
        xxs: 0,
        xs: 480,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1536,
      },
    },
    palette: {
      mode,
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#ff9800',
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
          },
        },
      },
    },
  });
