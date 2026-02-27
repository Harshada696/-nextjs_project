// __tests__/crafts.api.test.ts
// @vitest-environment node
import { describe, test, expect } from 'vitest';
import type { CraftsResponse, Craft } from '../mocks/types';

const BASE = 'http://localhost';

describe('GET /api/crafts', () => {
  test('returns all crafts with no filters', async () => {
    const res = await fetch(`${BASE}/api/crafts`);
    expect(res.status).toBe(200);
    const body: CraftsResponse = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.total).toBe(body.data.length);
  });

  test('filters by region=North', async () => {
    const res = await fetch(`${BASE}/api/crafts?region=North`);
    const body: CraftsResponse = await res.json();
    expect(body.data.every((c) => c.region === 'North')).toBe(true);
  });

  test('filters by category=Textiles', async () => {
    const res = await fetch(`${BASE}/api/crafts?category=Textiles`);
    const body: CraftsResponse = await res.json();
    expect(body.data.every((c) => c.category === 'Textiles')).toBe(true);
  });

  test('sorts by name-asc', async () => {
    const res = await fetch(`${BASE}/api/crafts?sort=name-asc`);
    const body: CraftsResponse = await res.json();
    const titles = body.data.map((c) => c.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
  });

  test('sorts by popularity descending', async () => {
    const res = await fetch(`${BASE}/api/crafts?sort=popularity`);
    const body: CraftsResponse = await res.json();
    const popularities = body.data.map((c) => c.popularity ?? 0);
    for (let i = 0; i < popularities.length - 1; i++) {
      expect(popularities[i]).toBeGreaterThanOrEqual(popularities[i + 1]);
    }
  });
});

describe('GET /api/crafts/:id', () => {
  test('returns a craft by id', async () => {
    const res = await fetch(`${BASE}/api/crafts/1`);
    expect(res.status).toBe(200);
    const craft: Craft = await res.json();
    expect(craft.id).toBe(1);
    expect(craft.title).toBe('Khurja Pottery');
  });

  test('returns 404 for unknown id', async () => {
    const res = await fetch(`${BASE}/api/crafts/9999`);
    expect(res.status).toBe(404);
  });
});