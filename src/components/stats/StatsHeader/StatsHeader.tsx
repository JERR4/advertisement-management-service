import { Box, Button, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import type { StatsPeriod } from '@api/statsApi';
import React from 'react';

type Props = {
  period: StatsPeriod;
  onPeriodChange: (_event: React.MouseEvent<HTMLElement>, next: StatsPeriod | null) => void;
  onExportCsv: () => void;
  onExportPdf: () => void;
};

export const StatsHeader = React.memo(
  ({ period, onPeriodChange, onExportCsv, onExportPdf }: Props) => {
    return (
      <Box sx={{ width: '100%' }}>
        <Box
          display="flex"
          flexDirection={{ xxs: 'column', sm: 'row' }}
          justifyContent={{ xxs: 'flex-start', sm: 'space-between' }}
        >
          <Typography variant="h5" mb={3}>
            Статистика модератора
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              mt: { xxs: 1.5, sm: 0 },
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            <ToggleButtonGroup
              color="primary"
              size="small"
              exclusive
              value={period}
              onChange={onPeriodChange}
            >
              <ToggleButton value="today">Сегодня</ToggleButton>
              <ToggleButton value="week">7 дней</ToggleButton>
              <ToggleButton value="month">30 дней</ToggleButton>
            </ToggleButtonGroup>

            <Button variant="outlined" size="small" onClick={onExportCsv}>
              Экспорт CSV
            </Button>

            <Button variant="outlined" size="small" onClick={onExportPdf}>
              PDF-отчёт
            </Button>
          </Box>
        </Box>
      </Box>
    );
  },
);
