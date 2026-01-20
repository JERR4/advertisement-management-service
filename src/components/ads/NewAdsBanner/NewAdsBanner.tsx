import { Box, Typography } from '@mui/material';
import styles from './NewAdsBanner.module.css';
import React from 'react';

type Props = {
  count: number;
  onClick: () => void;
};

export const NewAdsBanner = React.memo(({ count, onClick }: Props) => {
  if (count <= 0) return null;

  return (
    <Box className={styles.spinnerBox} onClick={onClick}>
      <span />
      <span />
      <span />
      <span />
      <Typography fontWeight={600}>Новых объявлений: {count}</Typography>
    </Box>
  );
});
