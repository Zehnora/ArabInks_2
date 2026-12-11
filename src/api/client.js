import { getMediaForSku } from '../data/mediaConfig.js';

/**
 * Simulated async client adapter.
 * Replace `mockRequest` body with `axios` or `fetch` against Django REST Framework
 * endpoints (e.g., `/api/v1/...`) without changing consuming components.
 */
export async function mockRequest(fn, { latencyMs = 45 } = {}) {
  await new Promise((resolve) => setTimeout(resolve, latencyMs));
  return fn();
}

export function paginateResults(items, { page = 1, pageSize = 24, basePath = '/api/v1/items/' } = {}) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Number(pageSize) || 24);
  const count = items.length;
  const start = (safePage - 1) * safeSize;
  const end = start + safeSize;
  const results = items.slice(start, end);

  return {
    count,
    next: end < count ? `${basePath}?page=${safePage + 1}&page_size=${safeSize}` : null,
    previous: safePage > 1 ? `${basePath}?page=${safePage - 1}&page_size=${safeSize}` : null,
    results,
  };
}

export function serializeProduct(product) {
  if (!product) return null;
  const media = getMediaForSku(product.sku);
  return {
    ...product,
    media,
  };
}
