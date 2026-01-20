import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@hooks/redux';
import {
  selectAdDetails,
  selectAdDetailsLoading,
  selectAdDetailsError,
  selectAdDetailsActionLoading,
} from '@store/slices/adDetails/adDetailsSelectors';
import { fetchAdById } from '@store/slices/adDetails/adDetailsThunks';
import { showError } from '@utils/toast';

export const useAdData = (id?: string) => {
  const dispatch = useAppDispatch();

  const ad = useAppSelector(selectAdDetails);
  const loading = useAppSelector(selectAdDetailsLoading);
  const error = useAppSelector(selectAdDetailsError);
  const actionLoading = useAppSelector(selectAdDetailsActionLoading);

  useEffect(() => {
    if (id) {
      dispatch(fetchAdById(Number(id)));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (!ad && error) {
      showError('Не удалось загрузить объявление', { id: 'ads-load-failed' });
    }
  }, [ad, error]);

  return { ad, loading, error, actionLoading };
};
