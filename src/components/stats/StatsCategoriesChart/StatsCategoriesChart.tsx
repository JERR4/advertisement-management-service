import { Card, CardContent, Typography } from '@mui/material';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CategoriesTooltip } from '@components/tooltips/CategoriesTooltip';
import { getCategoryColor } from '@utils/categoryColors';
import React from 'react';

type CategoryPoint = {
  name: string;
  value: number;
};

type Props = {
  data: CategoryPoint[];
};

export const StatsCategoriesChart = React.memo(({ data }: Props) => {
  return (
    <Card sx={{ height: 340 }}>
      <CardContent sx={{ height: '100%' }}>
        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Категории объявлений
        </Typography>

        {data.length === 0 ? (
          <Typography variant="body2" color="text.secondary" mt={2}>
            Нет данных для выбранного периода
          </Typography>
        ) : (
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-30} textAnchor="end" interval={0} height={60} />
              <YAxis type="number" domain={[0, 'dataMax + 1']} allowDecimals={false} />
              <Tooltip content={<CategoriesTooltip />} />
              <Bar dataKey="value">
                {data.map((entry) => (
                  <Cell key={entry.name} fill={getCategoryColor(entry.name)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
});
