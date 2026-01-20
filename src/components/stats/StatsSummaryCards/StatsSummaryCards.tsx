import { Card, CardContent, Grid, Typography } from '@mui/material';
import { formatMinutes } from '@utils/formatTime/formatTime.ts';
import React from 'react';

type Props = {
  summary: any;
  totalForPeriod: number | string;
};

export const StatsSummaryCards = React.memo(({ summary, totalForPeriod }: Props) => {
  return (
    <Grid container spacing={2} mb={3}>
      <Grid component="div" size={{ xxs: 12, xs: 6, md: 4, lg: 2.4 }}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Проверено за период
            </Typography>
            <Typography variant="h5">
              {typeof totalForPeriod === 'number' ? totalForPeriod : '—'}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid component="div" size={{ xxs: 12, xs: 6, md: 4, lg: 2.4 }}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Одобрено
            </Typography>
            <Typography variant="h5">
              {summary
                ? `${summary.approvedPercentage.toLocaleString('ru-RU', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}%`
                : '—'}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid component="div" size={{ xxs: 12, xs: 6, md: 4, lg: 2.4 }}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Отклонено
            </Typography>
            <Typography variant="h5">
              {summary
                ? `${summary.rejectedPercentage.toLocaleString('ru-RU', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}%`
                : '—'}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid component="div" size={{ xxs: 12, xs: 6, md: 6, lg: 2.4 }}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Доработка
            </Typography>
            <Typography variant="h5">
              {summary
                ? `${summary.requestChangesPercentage.toLocaleString('ru-RU', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}%`
                : '—'}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid component="div" size={{ xxs: 12, xs: 12, md: 6, lg: 2.4 }}>
        <Card>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Ср. время проверки
            </Typography>
            <Typography variant="h5">
              {summary ? formatMinutes(summary.averageReviewTime) : '—'}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
});
