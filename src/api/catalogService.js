import { CATEGORIES } from '../data/categories.js';
import { PRODUCTS, PRINTER_FINDER_SERIES } from '../data/products.js';
import { mockRequest, paginateResults, serializeProduct } from './client.js';

export async function listCategories() {
  return mockRequest(() => {
    const counts = PRODUCTS.reduce((acc, p) => {
      acc[p.category_slug] = (acc[p.category_slug] || 0) + 1;
      return acc;
    }, {});

    const hydrated = CATEGORIES.map((cat) => ({
      ...cat,
      product_count: cat.is_service ? 0 : counts[cat.slug] ?? cat.product_count,
    }));

    return paginateResults(hydrated, {
      page: 1,
      pageSize: 20,
      basePath: '/api/v1/categories/',
    });
  });
}

export async function listFeatured() {
  return mockRequest(() => {
    const featured = PRODUCTS.filter((p) => p.is_featured).map(serializeProduct);
    return paginateResults(featured, {
      page: 1,
      pageSize: 8,
      basePath: '/api/v1/catalog/featured/',
    });
  });
}

export async function listTrending() {
  return mockRequest(() => {
    const trending = PRODUCTS.filter((p) => p.is_trending || p.condition === 'refurbished').map(
      serializeProduct
    );
    return paginateResults(trending, {
      page: 1,
      pageSize: 6,
      basePath: '/api/v1/catalog/trending/',
    });
  });
}

export async function listDeals() {
  return mockRequest(() => {
    const deals = PRODUCTS.filter((p) => p.is_deal).map(serializeProduct);
    return paginateResults(deals, {
      page: 1,
      pageSize: 6,
      basePath: '/api/v1/catalog/deals/',
    });
  });
}

export async function listPrinterFinderOptions() {
  return mockRequest(() => ({
    brands: Object.keys(PRINTER_FINDER_SERIES),
    seriesByBrand: PRINTER_FINDER_SERIES,
  }));
}
