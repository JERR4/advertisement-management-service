import { Box, Typography } from '@mui/material';
import ErrorIcon from '@assets/error.svg';

type Props = {
  message: string;
};

export const ErrorComponent = ({ message }: Props) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        flexGrow: 1,
        width: '100%',
      }}
    >
      <Box
        component="img"
        src={ErrorIcon}
        alt="error"
        sx={{
          width: '40%',
          maxWidth: '300px',
          color: 'ErrorComponent.main',
        }}
      />
      <Box mt={4}>
        <Typography color="error">{message}</Typography>
      </Box>
    </Box>
  );
};
