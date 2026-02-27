// src/mocks/handlers.ts
// MSW request handlers — the single place that defines all fake API behaviour.
// Import and reuse these in both browser (setupWorker) and Node/test (setupServer).

import { http, HttpResponse } from 'msw';
import { CRAFTS_SEED_DATA } from './data/crafts.data';
import type { CraftsResponse, Region, SortValue } from './types';

// ---------------------------------------------------------------------------
// Helper: apply filtering + sorting to the seed data
// ---------------------------------------------------------------------------
function applyFilters(
  region: Region | null,
  category: string | null,
  sort: SortValue,
) {
  let results = [...CRAFTS_SEED_DATA];

  if (region && region !== 'All') {
    results = results.filter((c) => c.region === region);
  }

  if (category) {
    results = results.filter((c) => c.category === category);
  }

  if (sort === 'name-asc') {
    results.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === 'name-desc') {
    results.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sort === 'popularity') {
    results.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
  }

  return results;
}

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------
export const handlers = [
  /**
   * GET /api/crafts
   *
   * Query params:
   *   region   – 'All' | 'North' | 'East' | 'West' | 'Central' | 'South'
   *   category – any Category value
   *   sort     – 'default' | 'popularity' | 'name-asc' | 'name-desc'
   *
   * Response: CraftsResponse { data: Craft[], total: number }
   */
  http.get('/api/crafts', ({ request }) => {
    const url = new URL(request.url);
    const region = (url.searchParams.get('region') as Region) ?? null;
    const category = url.searchParams.get('category');
    const sort = (url.searchParams.get('sort') as SortValue) ?? 'default';

    const data = applyFilters(region, category, sort);

    const response: CraftsResponse = { data, total: data.length };
    return HttpResponse.json(response);
  }),

  /**
   * GET /api/crafts/:id
   *
   * Response: single Craft object or 404
   */
  http.get('/api/crafts/:id', ({ params }) => {
    const id = Number(params.id);
    const craft = CRAFTS_SEED_DATA.find((c) => c.id === id);

    if (!craft) {
      return HttpResponse.json(
        { error: `Craft with id ${id} not found` },
        { status: 404 },
      );
    }

    return HttpResponse.json(craft);
  }),
];