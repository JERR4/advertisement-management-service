import { Card, CardContent, Typography } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import React from 'react';

const DECISION_COLORS = ['#4caf50', '#f44336', '#ff9800'];

type DecisionsPoint = {
  name: string;
  value: number;
};

type Props = {
  data: DecisionsPoint[];
};

export const StatsDecisionsChart = React.memo(({ data }: Props) => {
  return (
    <Card sx={{ height: 320 }}>
      <CardContent sx={{ height: '100%' }}>
        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Распределение решений
        </Typography>

        {data.length === 0 ? (
          <Typography variant="body2" color="text.secondary" mt={2}>
            Нет данных для выбранного периода
          </Typography>
        ) : (
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) => {
                  if (!percent || percent === 0) return null;
                  const formatted = (percent * 100).toLocaleString('ru-RU', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  });
                  return `${name}: ${formatted}%`;
                }}
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={DECISION_COLORS[index % DECISION_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
});
