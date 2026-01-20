import { Box, Typography } from '@mui/material';

interface SimpleTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name: string;
  }>;
  label?: string | number;
}

export const ActivityTooltip = ({ active, payload, label }: SimpleTooltipProps) => {
  if (!active || !payload?.length) return null;

  return (
    <Box
      sx={{
        p: 1,
        bgcolor: 'background.paper',
        borderRadius: 1,
        boxShadow: 3,
      }}
    >
      <Typography variant="subtitle2" fontWeight={600}>
        Дата: {label}
      </Typography>

      {payload.map((entry, i) => (
        <Typography key={i} variant="body2">
          Всего: {entry.value}
        </Typography>
      ))}
    </Box>
  );
};
