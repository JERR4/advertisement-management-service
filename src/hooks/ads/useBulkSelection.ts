import { useCallback, useMemo, useState } from 'react';
import type { Advertisement } from '@api/types/ads.ts';

export const useBulkSelection = (ads: Advertisement[]) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const allIdsOnPage = useMemo(() => ads.map((a) => a.id), [ads]);

  const syncSelected = useCallback(() => {
    setSelectedIds((prev) => prev.filter((id) => allIdsOnPage.includes(id)));
  }, [allIdsOnPage]);

  const toggleOne = useCallback((id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const allSelectedOnPage =
    allIdsOnPage.length > 0 && allIdsOnPage.every((id) => selectedIds.includes(id));

  const someSelectedOnPage = selectedIds.length > 0 && !allSelectedOnPage;

  const toggleAllOnPage = useCallback(
    (checked: boolean) => {
      if (!checked) {
        setSelectedIds((prev) => prev.filter((id) => !allIdsOnPage.includes(id)));
      } else {
        setSelectedIds((prev) => {
          const set = new Set(prev);
          allIdsOnPage.forEach((id) => set.add(id));
          return Array.from(set);
        });
      }
    },
    [allIdsOnPage],
  );

  const clearSelection = useCallback(() => setSelectedIds([]), []);

  return {
    selectedIds,
    setSelectedIds,
    syncSelected,
    toggleOne,
    toggleAllOnPage,
    allSelectedOnPage,
    someSelectedOnPage,
    clearSelection,
  };
};
