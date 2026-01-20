import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Checkbox,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import type { Advertisement } from '@api/types/ads.ts';
import { statusLabel } from '@/consts/consts.ts';

type AdCardProps = {
  ad: Advertisement;
  selectable?: boolean;
  selected?: boolean;
  onToggleSelect?: (id: number) => void;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const priorityLabel: Record<Advertisement['priority'], string> = {
  normal: 'Обычное',
  urgent: 'Срочное',
};

export const AdCard = React.memo(
  ({ ad, selectable = false, selected = false, onToggleSelect }: AdCardProps) => {
    const mainImage =
      ad.images?.[0] ??
      `https://placehold.co/300x200/cccccc/969696?text=Image+${ad.id}-1`;

    const handleCheckboxClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
      e.stopPropagation();
      e.preventDefault();
      onToggleSelect?.(ad.id);
    };

    return (
      <Card sx={{ display: 'flex', height: 160, width: '100%', minWidth: 0, position: 'relative' }}>
        {selectable && (
          <Checkbox
            checked={selected}
            onClick={handleCheckboxClick}
            sx={{
              position: 'absolute',
              top: 4,
              left: 4,
              zIndex: 2,
              bgcolor: 'background.paper',
              borderRadius: '50%',
            }}
          />
        )}
        <CardActionArea
          component={RouterLink}
          to={`/item/${ad.id}`}
          state={{ fromList: true }}
          sx={{
            display: 'flex',
            width: '100%',
            minWidth: 0,
            boxSizing: 'border-box',
            padding: '10px',
            gap: 2,
          }}
        >
          <CardMedia
            component="img"
            sx={{
              width: 160,
              height: '100%',
              objectFit: 'cover',
              borderRadius: 1,
            }}
            image={mainImage}
          />

          <CardContent sx={{ flex: 1, minWidth: 0, p: 0 }}>
            <Stack spacing={0.8}>
              <Typography variant="subtitle1" fontWeight={600} noWrap>
                {ad.title}
              </Typography>

              <Typography variant="h6" fontWeight={700}>
                {formatPrice(ad.price)}
              </Typography>

              <Typography variant="body2" color="text.secondary" noWrap>
                {ad.category} · {formatDateTime(ad.createdAt)}
              </Typography>

              <Box display="flex" gap={1} flexWrap="wrap">
                <Chip
                  size="small"
                  label={statusLabel[ad.status]}
                  color={
                    ad.status === 'approved'
                      ? 'success'
                      : ad.status === 'rejected'
                        ? 'error'
                        : 'warning'
                  }
                />
                <Chip
                  size="small"
                  label={priorityLabel[ad.priority]}
                  variant={ad.priority === 'urgent' ? 'filled' : 'outlined'}
                />
              </Box>
            </Stack>
          </CardContent>
        </CardActionArea>
      </Card>
    );
  },
);
