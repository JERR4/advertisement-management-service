import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import { plural } from '@utils/plural/plural.ts';

type PageChangeConfirmDialogProps = {
  open: boolean;
  selectedCount: number;
  onCancel: () => void;
  onConfirm: () => void;
};

export const PageChangeConfirmDialog = ({
  open,
  selectedCount,
  onCancel,
  onConfirm,
}: PageChangeConfirmDialogProps) => {
  return (
    <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
      <DialogTitle>Сбросить выбор объявлений?</DialogTitle>
      <DialogContent>
        <Typography variant="body2" mt={1}>
          У вас выбрано {selectedCount}{' '}
          {plural(selectedCount, ['объявление', 'объявления', 'объявлений'])}. При переходе на
          другую страницу выбор будет сброшен.
        </Typography>
      </DialogContent>
      <DialogActions
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          p: ['24px', '12px'],
        }}
      >
        <Button onClick={onCancel}>Остаться на странице</Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          Перейти и сбросить
        </Button>
      </DialogActions>
    </Dialog>
  );
};
