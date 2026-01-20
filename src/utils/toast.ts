import { toast, type ToastOptions } from 'react-toastify';

type ToastId = string;

export const showSuccess = (message: string, opts?: ToastOptions & { id?: ToastId }) =>
  toast.success(message, {
    toastId: opts?.id,
    ...opts,
  });

export const showError = (message: string, opts?: ToastOptions & { id?: ToastId }) =>
  toast.error(message, {
    toastId: opts?.id,
    ...opts,
  });

export const showWarning = (message: string, opts?: ToastOptions & { id?: ToastId }) =>
  toast.warn(message, {
    toastId: opts?.id,
    ...opts,
  });
