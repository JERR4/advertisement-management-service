import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import type { AdsQuery, AdStatus } from '@api/types/ads.ts';

const statusOptions: { value: AdStatus; label: string }[] = [
  { value: 'pending', label: 'На модерации' },
  { value: 'approved', label: 'Одобрено' },
  { value: 'rejected', label: 'Отклонено' },
];

type AdsFiltersPanelProps = {
  value: AdsQuery;
  onChange: (next: AdsQuery) => void;
  onReset: () => void;
};

export const AdsFiltersPanel = React.memo(({ value, onChange, onReset }: AdsFiltersPanelProps) => {
  const [searchInput, setSearchInput] = useState(value.search ?? '');
  const [minPriceInput, setMinPriceInput] = useState(
    value.minPrice != null ? String(value.minPrice) : '',
  );
  const [maxPriceInput, setMaxPriceInput] = useState(
    value.maxPrice != null ? String(value.maxPrice) : '',
  );

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const debouncedSearchChange = useDebouncedCallback((raw: string, original: AdsQuery) => {
    onChange({
      ...original,
      page: 1,
      search: raw.trim() ? raw.trim() : undefined,
    });
  }, 500);

  const debouncedMinPriceChange = useDebouncedCallback((raw: string, original: AdsQuery) => {
    const num = raw.trim() ? Number(raw) : undefined;
    onChange({
      ...original,
      page: 1,
      minPrice: Number.isNaN(num as number) ? undefined : num,
    });
  }, 500);

  const debouncedMaxPriceChange = useDebouncedCallback((raw: string, original: AdsQuery) => {
    const num = raw.trim() ? Number(raw) : undefined;
    onChange({
      ...original,
      page: 1,
      maxPrice: Number.isNaN(num as number) ? undefined : num,
    });
  }, 500);

  const handleStatusChange = (newStatus: AdStatus[]) => {
    onChange({ ...value, page: 1, status: newStatus.length ? newStatus : undefined });
  };

  const handleSortByChange = (sortBy: AdsQuery['sortBy']) => {
    onChange({ ...value, page: 1, sortBy });
  };

  const handleSortOrderChange = (sortOrder: AdsQuery['sortOrder']) => {
    onChange({ ...value, page: 1, sortOrder });
  };

  const handleReset = () => {
    setSearchInput('');
    setMinPriceInput('');
    setMaxPriceInput('');

    onReset();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;

      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) {
        return;
      }

      e.preventDefault();
      searchInputRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Box mb={2}>
      <Stack direction={{ xxs: 'column' }} spacing={2} alignItems={{ xxs: 'stretch' }}>
        <TextField
          label="Поиск"
          inputRef={searchInputRef}
          size="small"
          value={searchInput}
          onChange={(e) => {
            const raw = e.target.value;
            setSearchInput(raw);
            debouncedSearchChange(raw, value);
          }}
        />

        <Box>
          <Typography variant="h6" sx={{ mb: { xxs: 0.2, sm: 0.5 } }}>
            Статус
          </Typography>

          <FormGroup>
            {statusOptions.map((s) => (
              <FormControlLabel
                key={s.value}
                control={
                  <Checkbox
                    size="small"
                    checked={value.status?.includes(s.value) ?? false}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      const current = value.status ?? [];

                      const next = checked
                        ? [...current, s.value]
                        : current.filter((st) => st !== s.value);

                      handleStatusChange(next);
                    }}
                  />
                }
                label={s.label}
              />
            ))}
          </FormGroup>
        </Box>

        <Stack direction="row" spacing={1}>
          <TextField
            fullWidth
            label="Цена от"
            size="small"
            type="number"
            value={minPriceInput}
            onChange={(e) => {
              const raw = e.target.value;
              setMinPriceInput(raw);
              debouncedMinPriceChange(raw, value);
            }}
          />

          <TextField
            fullWidth
            label="Цена до"
            size="small"
            type="number"
            value={maxPriceInput}
            onChange={(e) => {
              const raw = e.target.value;
              setMaxPriceInput(raw);
              debouncedMaxPriceChange(raw, value);
            }}
          />
        </Stack>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel id="sortBy-label">Сортировка</InputLabel>
          <Select
            labelId="sortBy-label"
            value={value.sortBy ?? 'createdAt'}
            label="Сортировка"
            onChange={(e) => handleSortByChange(e.target.value as AdsQuery['sortBy'])}
          >
            <MenuItem value="createdAt">По дате создания</MenuItem>
            <MenuItem value="price">По цене</MenuItem>
            <MenuItem value="priority">По приоритету</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel id="sortOrder-label">Порядок</InputLabel>
          <Select
            labelId="sortOrder-label"
            value={value.sortOrder ?? 'desc'}
            label="Порядок"
            onChange={(e) => handleSortOrderChange(e.target.value as AdsQuery['sortOrder'])}
          >
            <MenuItem value="desc">Убывание</MenuItem>
            <MenuItem value="asc">Возрастание</MenuItem>
          </Select>
        </FormControl>

        <Box flexGrow={1} />

        <Button variant="outlined" color="secondary" size="small" onClick={handleReset}>
          Сбросить
        </Button>
      </Stack>
    </Box>
  );
});
