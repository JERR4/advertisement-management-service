import type { AdsQuery, AdStatus } from '@api/types/ads';

export const DEFAULT_LIMIT = 10;

export const parseAdsQueryFromSearchParams = (sp: URLSearchParams): AdsQuery => {
  const page = Number(sp.get('page') ?? '1');
  const limit = Number(sp.get('limit') ?? DEFAULT_LIMIT);

  const status = sp.getAll('status') as AdStatus[];

  const categoryIdRaw = sp.get('categoryId');
  const categoryId = categoryIdRaw ? Number(categoryIdRaw) : undefined;

  const minPriceRaw = sp.get('minPrice');
  const maxPriceRaw = sp.get('maxPrice');
  const minPrice = minPriceRaw ? Number(minPriceRaw) : undefined;
  const maxPrice = maxPriceRaw ? Number(maxPriceRaw) : undefined;

  const search = sp.get('search') ?? undefined;

  const sortByRaw = sp.get('sortBy');
  const sortOrderRaw = sp.get('sortOrder');

  const sortBy = sortByRaw === 'price' || sortByRaw === 'priority' ? sortByRaw : 'createdAt';
  const sortOrder = sortOrderRaw === 'asc' || sortOrderRaw === 'desc' ? sortOrderRaw : 'desc';

  return {
    page: Number.isNaN(page) || page < 1 ? 1 : page,
    limit: Number.isNaN(limit) || limit <= 0 ? DEFAULT_LIMIT : limit,
    status: status.length ? status : undefined,
    categoryId,
    minPrice,
    maxPrice,
    search,
    sortBy,
    sortOrder,
  };
};

export const buildSearchParamsFromAdsQuery = (query: AdsQuery): URLSearchParams => {
  const sp = new URLSearchParams();

  if (query.page && query.page > 1) sp.set('page', String(query.page));
  if (query.limit && query.limit !== DEFAULT_LIMIT) sp.set('limit', String(query.limit));

  if (query.status && query.status.length) {
    query.status.forEach((s) => sp.append('status', s));
  }

  if (query.categoryId != null) sp.set('categoryId', String(query.categoryId));
  if (query.minPrice != null) sp.set('minPrice', String(query.minPrice));
  if (query.maxPrice != null) sp.set('maxPrice', String(query.maxPrice));
  if (query.search) sp.set('search', query.search);

  if (query.sortBy && query.sortBy !== 'createdAt') sp.set('sortBy', query.sortBy);
  if (query.sortOrder && query.sortOrder !== 'desc') sp.set('sortOrder', query.sortOrder);

  return sp;
};
