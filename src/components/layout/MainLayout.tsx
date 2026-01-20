import { type ReactNode, useEffect, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { AppBar, Box, CssBaseline, IconButton, Link, Toolbar, Typography } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@hooks/redux.ts';
import { toggleTheme } from '@store/slices/themeSlice.ts';
import { fetchModerator } from '@/store/slices/moderatorSlice/moderatorSlice';
import { ModeratorInfo } from '@components/moderation/ModeratorInfo.tsx';
import MenuIcon from '@mui/icons-material/Menu';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

type MainLayoutProps = {
  children: ReactNode;
};

export const MainLayout = ({ children }: MainLayoutProps) => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  useEffect(() => {
    dispatch(fetchModerator());
  }, [dispatch]);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <CssBaseline />

      <AppBar sx={{ position: 'fixed', zIndex: 100 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Панель модерации
          </Typography>

          <Box
            sx={{
              display: { xxs: 'none', md: 'flex' },
              gap: 2,
              mr: 2,
              alignItems: 'center',
            }}
          >
            <Link
              component={RouterLink}
              to="/list"
              color="inherit"
              underline={location.pathname.startsWith('/list') ? 'always' : 'hover'}
            >
              Объявления
            </Link>
            <Link
              component={RouterLink}
              to="/stats"
              color="inherit"
              underline={location.pathname.startsWith('/stats') ? 'always' : 'hover'}
            >
              Статистика
            </Link>

            <ModeratorInfo />
          </Box>

          <Box sx={{ display: { xxs: 'flex', md: 'none' } }}>
            <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)}>
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              keepMounted
            >
              <MenuItem component={RouterLink} to="/list" onClick={() => setAnchorEl(null)}>
                Объявления
              </MenuItem>
              <MenuItem component={RouterLink} to="/stats" onClick={() => setAnchorEl(null)}>
                Статистика
              </MenuItem>
              <MenuItem disableRipple disableTouchRipple>
                <ModeratorInfo />
              </MenuItem>
            </Menu>
          </Box>

          <IconButton color="inherit" onClick={handleToggleTheme} sx={{ ml: 1 }}>
            {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          marginTop: '61px',
          flexDirection: 'column',
          boxSizing: 'border-box',
          px: { xxs: 5, md: 5, lg: 7 },
          py: 3,
          alignItems: 'center',
          width: '100%',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
