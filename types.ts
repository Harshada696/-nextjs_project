// src/mocks/types.ts
// Shared API types for MSW handlers and your data-fetching layer

export type Region = 'All' | 'North' | 'East' | 'West' | 'Central' | 'South';
export type Category =
  | 'Pottery'
  | 'Textiles'
  | 'Jewellery'
  | 'Paintings'
  | 'Woodwork'
  | 'Metalwork'
  | 'Basketry'
  | 'Leather'
  | 'Paper Crafts'
  | 'Glass';

export type SortValue = 'default' | 'popularity' | 'name-asc' | 'name-desc';

export type Craft = {
  id: number;
  title: string;
  author?: string;
  description: string;
  fullDescription: string;
  image: string;
  region: Exclude<Region, 'All'>;
  category: Category | string;
  origin?: string;
  heritage?: string;
  popularity?: number;
};

// Shape returned by GET /api/crafts
export type CraftsResponse = {
  data: Craft[];
  total: number;
};

// Query params accepted by GET /api/crafts
export type CraftsQueryParams = {
  region?: Region;
  category?: Category;
  sort?: SortValue;
};