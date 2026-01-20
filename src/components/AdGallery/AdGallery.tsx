import { useState } from 'react';
import { Box } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs } from 'swiper/modules';
import type { ID } from '@api/types/common.ts';

type Props = {
  images: string[];
  id: ID;
};

export const AdGallery = ({ images, id }: Props) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  if (!images || images.length === 0) {
    return (
      <Box
        sx={{
          width: '100%',
          height: 300,
          borderRadius: 2,
          bgcolor: 'grey.200',
        }}
      />
    );
  }

  return (
    <Box>
      <Swiper
        modules={[Navigation, Thumbs]}
        navigation
        thumbs={{ swiper: thumbsSwiper }}
        spaceBetween={10}
        style={{
          width: '100%',
          borderRadius: '8px',
          marginBottom: 12,
        }}
      >
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <Box
              component="img"
              src={src || `https://placehold.co/300x200/cccccc/969696?text=Image+${id}-${i}`}
              sx={{
                width: '100%',
                height: 320,
                objectFit: 'cover',
                borderRadius: 2,
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        modules={[Thumbs]}
        watchSlidesProgress
        onSwiper={setThumbsSwiper}
        slidesPerView={Math.min(images.length, 6)}
        spaceBetween={8}
        style={{ width: '100%' }}
      >
        {images.map((src, i) => (
          <SwiperSlide key={i} style={{ cursor: 'pointer' }}>
            <Box
              component="img"
              src={src || `https://placehold.co/300x200/cccccc/969696?text=Image+${id}-${i}`}
              sx={{
                width: '100%',
                height: 70,
                objectFit: 'cover',
                borderRadius: 1,
                opacity: 0.8,
                transition: '0.2s',
                '&:hover': { opacity: 1 },
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};
