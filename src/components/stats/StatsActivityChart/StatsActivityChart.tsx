import { Card, CardContent, Typography } from '@mui/material';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ActivityTooltip } from '@components/tooltips/ActivityTooltip';
import React from 'react';

type Props = {
  data: { date: string; total: number }[];
};

export const StatsActivityChart = React.memo(({ data }: Props) => {
  return (
    <Card sx={{ height: 320 }}>
      <CardContent sx={{ height: '100%' }}>
        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Активность по дням
        </Typography>
        {data.length === 0 ? (
          <Typography variant="body2" color="text.secondary" mt={2}>
            Нет данных для выбранного периода
          </Typography>
        ) : (
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis type="number" domain={[0, 'dataMax + 1']} allowDecimals={false} />
              <Tooltip content={<ActivityTooltip />} />
              <Line
                type="linear"
                dataKey="total"
                stroke="#1976d2"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
});
