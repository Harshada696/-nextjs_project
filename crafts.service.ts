// src/services/crafts.service.ts
// Data-fetching layer for crafts.
// In development, requests are intercepted by MSW.
// In production, point BASE_URL at your real API and delete the mocks folder.

import type { CraftsQueryParams, CraftsResponse, Craft } from '../mocks/types';

// ... rest stays exactly the same

const BASE_URL = '/api'; // relative — works with MSW in dev and a real server in prod

// ---------------------------------------------------------------------------
// GET /api/crafts
// ---------------------------------------------------------------------------
export async function fetchCrafts(params: CraftsQueryParams = {}): Promise<CraftsResponse> {
  const url = new URL(BASE_URL + '/crafts', window.location.origin);

  if (params.region && params.region !== 'All') {
    url.searchParams.set('region', params.region);
  }
  if (params.category) {
    url.searchParams.set('category', params.category);
  }
  if (params.sort && params.sort !== 'default') {
    url.searchParams.set('sort', params.sort);
  }

  const res = await fetch(url.toString());

  if (!res.ok) {
    throw new Error(`Failed to fetch crafts: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<CraftsResponse>;
}

// ---------------------------------------------------------------------------
// GET /api/crafts/:id
// ---------------------------------------------------------------------------
export async function fetchCraftById(id: number): Promise<Craft> {
  const res = await fetch(`${BASE_URL}/crafts/${id}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch craft ${id}: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<Craft>;
}