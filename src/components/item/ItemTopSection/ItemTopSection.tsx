import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { plural } from '@utils/plural/plural.ts';
import { AdGallery } from '@components/AdGallery/AdGallery';
import type { Advertisement } from '@api/types/ads.ts';
import React from 'react';

type ItemTopSectionProps = {
  ad: Advertisement;
};

export const ItemTopSection = React.memo(({ ad }: ItemTopSectionProps) => {
  return (
    <Grid container spacing={3}>
      <Grid component="div" size={{ xxs: 12, md: 6 }}>
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={600} mb={1}>
              Галерея ({ad.images.length})
            </Typography>

            <AdGallery images={ad.images} id={ad.id}/>
          </CardContent>
        </Card>
      </Grid>

      <Grid component="div" size={{ xxs: 12, md: 6 }}>
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={600} mb={1}>
              История модерации
            </Typography>

            {ad.moderationHistory.length === 0 ? (
              <Typography color="text.secondary">Нет записей</Typography>
            ) : (
              <Accordion
                disableGutters
                elevation={0}
                sx={{
                  borderRadius: 1,
                  '&:before': { display: 'none' },
                  bgcolor: 'grey.50',
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography fontWeight={600}>
                    {ad.moderationHistory.length}{' '}
                    {plural(ad.moderationHistory.length, ['запись', 'записи', 'записей'])}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails>
                  <Stack spacing={2}>
                    {ad.moderationHistory.map((h: any) => (
                      <Accordion
                        key={h.id}
                        disableGutters
                        elevation={0}
                        sx={{
                          '&:before': { display: 'none' },
                          borderRadius: 1,
                          bgcolor: 'warning.light',
                        }}
                      >
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                          <Box
                            sx={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 0.5,
                              width: '100%',
                            }}
                          >
                            <Typography fontWeight={600}>{h.moderatorName}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(h.timestamp).toLocaleString('ru-RU')}
                              {` • ${h.action}`}
                            </Typography>
                          </Box>
                        </AccordionSummary>

                        <AccordionDetails>
                          {h.reason && (
                            <Typography variant="body2" sx={{ mb: h.comment ? 0.5 : 0 }}>
                              Причина: {h.reason}
                            </Typography>
                          )}
                          {h.comment && (
                            <Typography variant="body2">Комментарий: {h.comment}</Typography>
                          )}
                          {!h.reason && !h.comment && (
                            <Typography variant="body2" color="text.secondary">
                              Без комментариев
                            </Typography>
                          )}
                        </AccordionDetails>
                      </Accordion>
                    ))}
                  </Stack>
                </AccordionDetails>
              </Accordion>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
});
