// src/hooks/useCrafts.ts
// Custom hook that fetches crafts from the API (intercepted by MSW in dev).
// Drop this into page.tsx to replace the static craftsData import.

'use client';

import { useState, useEffect, useMemo } from 'react';
import { fetchCrafts } from '../services/crafts.service';
import type { CraftsQueryParams, Craft } from '../mocks/types';

// ... rest stays exactly the same

type UseCraftsReturn = {
  crafts: Craft[];
  isLoading: boolean;
  error: string | null;
  /** Convenience: crafts grouped by category (same shape as old groupedByCategory) */
  groupedByCategory: Map<string, Craft[]>;
};

export function useCrafts(params: CraftsQueryParams): UseCraftsReturn {
  const [crafts, setCrafts] = useState<Craft[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Stable serialised key so the effect only re-runs when params genuinely change
  const paramsKey = JSON.stringify(params);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchCrafts(params)
      .then(({ data }) => {
        if (!cancelled) setCrafts(data);
      })
      .catch((err: unknown) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : 'Unknown error');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, Craft[]>();
    for (const craft of crafts) {
      const arr = map.get(craft.category) ?? [];
      arr.push(craft);
      map.set(craft.category, arr);
    }
    return map;
  }, [crafts]);

  return { crafts, isLoading, error, groupedByCategory };
}