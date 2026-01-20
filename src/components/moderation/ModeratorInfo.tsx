import React, { useEffect, useState, useRef } from 'react';
import { Box, Typography, Popover, CircularProgress } from '@mui/material';
import { moderatorApi } from '@api/moderatorApi';
import { showError } from '@utils/toast';
import type { Moderator } from '@api/types/moderator';

export const ModeratorInfo = () => {
  const [moderator, setModerator] = useState<Moderator | null>(null);
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const errorShown = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await moderatorApi.getMe();
        setModerator(data);
      } catch {
        if (!errorShown.current) {
          showError('Не удалось загрузить данные модератора');
          errorShown.current = true;
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const open = Boolean(anchorEl);

  return (
    <>
      <Box
        onMouseEnter={handleOpen}
        onClick={handleOpen}
        sx={{
          cursor: 'pointer',
          mr: 2,
          userSelect: 'none',
          '&:hover': { opacity: 0.8 },
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {loading ? (
          <CircularProgress size={18} color="inherit" />
        ) : (
          <Typography fontWeight={500}>{moderator?.name ?? '—'}</Typography>
        )}
      </Box>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        disableRestoreFocus
        disableScrollLock
      >
        <Box
          onMouseEnter={handleOpen}
          onMouseLeave={handleClose}
          sx={{
            p: 2,
            minWidth: 200,
            pointerEvents: 'auto',
          }}
        >
          {moderator ? (
            <>
              <Typography variant="body2" color="text.secondary">
                Роль: {moderator.role}
              </Typography>

              <Typography variant="body2" mt={1}>
                Проверено объявлений: {moderator.statistics.totalReviewed}
              </Typography>
            </>
          ) : (
            <Typography color="text.secondary">Нет данных</Typography>
          )}
        </Box>
      </Popover>
    </>
  );
};
