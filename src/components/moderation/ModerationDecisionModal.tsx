import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material';
import type { ModerationReason } from '@api/types/moderation';

const reasons: ModerationReason[] = [
  'Запрещенный товар',
  'Неверная категория',
  'Некорректное описание',
  'Проблемы с фото',
  'Подозрение на мошенничество',
  'Другое',
];

type ModerationDecisionModalProps = {
  open: boolean;
  onClose: () => void;

  title: string;
  confirmLabel: string;
  confirmColor?: 'error' | 'warning' | 'primary';

  loading?: boolean;
  apiError?: string | null;

  onSubmit: (payload: { reason: ModerationReason; comment?: string }) => Promise<void> | void;
};

export const ModerationDecisionModal = ({
  open,
  onClose,
  title,
  confirmLabel,
  confirmColor = 'primary',
  loading = false,
  apiError,
  onSubmit,
}: ModerationDecisionModalProps) => {
  const [reason, setReason] = useState<ModerationReason | ''>('');
  const [comment, setComment] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleClose = () => {
    if (loading) return;
    setReason('');
    setComment('');
    setLocalError(null);
    onClose();
  };

  const handleConfirm = async () => {
    if (!reason) {
      setLocalError('Выберите причину');
      return;
    }

    if (reason === 'Другое' && !comment.trim()) {
      setLocalError('Укажите комментарий для причины «Другое»');
      return;
    }

    setLocalError(null);

    try {
      await onSubmit({
        reason,
        comment: comment.trim() || undefined,
      });

      handleClose();
    } catch {
      setLocalError('Не удалось выполнить действие. Попробуйте ещё раз.');
    }
  };

  const isOther = reason === 'Другое';

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{title}</DialogTitle>

      <DialogContent>
        <FormControl component="fieldset" sx={{ mt: 1 }}>
          <FormLabel component="legend">Причина</FormLabel>
          <RadioGroup
            value={reason}
            onChange={(e) => setReason(e.target.value as ModerationReason)}
          >
            {reasons.map((r) => (
              <FormControlLabel key={r} value={r} control={<Radio size="small" />} label={r} />
            ))}
          </RadioGroup>
        </FormControl>

        <Box mt={2}>
          <TextField
            label="Комментарий"
            fullWidth
            multiline
            minRows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            helperText={
              isOther ? 'Для причины «Другое» комментарий обязателен' : 'Необязательное поле'
            }
          />
        </Box>

        {(localError || apiError) && (
          <Typography mt={2} color="error" variant="body2">
            {localError || apiError}
          </Typography>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Отмена
        </Button>
        <Button onClick={handleConfirm} color={confirmColor} variant="contained" disabled={loading}>
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
