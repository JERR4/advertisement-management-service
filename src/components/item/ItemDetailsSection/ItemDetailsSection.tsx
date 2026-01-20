import { Box, Card, CardContent, Divider, Typography } from '@mui/material';
import { plural } from '@utils/plural/plural.ts';
import type { Advertisement } from '@api/types/ads.ts';
import React from 'react';

type ItemDetailsSectionProps = {
  ad: Advertisement;
};

export const ItemDetailsSection = React.memo(({ ad }: ItemDetailsSectionProps) => {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Полное описание
        </Typography>
        <Typography variant="body1" mb={2}>
          {ad.description}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Характеристики
        </Typography>

        <Box component="table" sx={{ width: '100%', borderSpacing: 4 }}>
          <tbody>
            {Object.entries(ad.characteristics || {}).map(([k, v]) => (
              <tr key={k}>
                <td style={{ width: 180, fontWeight: 600 }}>{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={600}>
          Продавец
        </Typography>

        <Typography>
          {ad.seller.name} · ⭐ {ad.seller.rating}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {ad.seller.totalAds}{' '}
          {plural(ad.seller.totalAds, ['объявление', 'объявления', 'объявлений'])} | На сайте с:{' '}
          {new Date(ad.seller.registeredAt).toLocaleDateString('ru')}
        </Typography>
      </CardContent>
    </Card>
  );
});
