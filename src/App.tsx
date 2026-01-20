import { useMemo } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AppRouter } from './router/AppRouter';
import { useAppSelector } from './hooks/redux';
import { createAppTheme } from './theme/createAppTheme';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const mode = useAppSelector((state) => state.theme.mode);

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppRouter />
      <ToastContainer position="bottom-right" />
    </ThemeProvider>
  );
};

export default App;
