import { PRODUCTS } from '../data/products.js';
import { mockRequest, paginateResults, serializeProduct } from './client.js';

function matchesPriceRange(priceSar, rangeKey) {
  if (!rangeKey || rangeKey === 'all') return true;
  if (rangeKey === 'under-250') return priceSar < 250;
  if (rangeKey === '250-1500') return priceSar >= 250 && priceSar <= 1500;
  if (rangeKey === 'over-1500') return priceSar > 1500;
  return true;
}

function matchesSearch(product, rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    product.sku,
    product.brand,
    product.name_en,
    product.name_ar,
    product.short_spec_en,
    product.short_spec_ar,
    product.category_slug,
    ...(product.compatible_models || []),
    ...(product.variants || []).map((v) => `${v.sku} ${v.label_en} ${v.label_ar}`),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(q);
}

export async function listProducts(params = {}) {
  return mockRequest(() => {
    const {
      category = '',
      brand = '',
      type = '',
      condition = '',
      priceRange = 'all',
      printerSeries = '',
      search = '',
      sort = 'featured',
      page = 1,
      pageSize = 24,
    } = params;

    let filtered = PRODUCTS.filter((item) => {
      if (category && category !== 'all' && item.category_slug !== category) {
        return false;
      }
      if (brand && brand !== 'all' && item.brand.toLowerCase() !== brand.toLowerCase()) {
        return false;
      }
      if (type && type !== 'all') {
        const hasVariantType = (item.variants || []).some((v) => v.type === type);
        if (item.type !== type && !hasVariantType) {
          return false;
        }
      }
      if (condition && condition !== 'all' && item.condition !== condition) {
        return false;
      }
      if (!matchesPriceRange(item.price_sar, priceRange)) {
        return false;
      }
      if (printerSeries) {
        const needle = printerSeries.toLowerCase();
        const fitsModel = (item.compatible_models || []).some((m) =>
          m.toLowerCase().includes(needle)
        );
        if (!fitsModel) return false;
      }
      if (search && !matchesSearch(item, search)) {
        return false;
      }
      return true;
    });

    if (sort === 'price_asc') {
      filtered = [...filtered].sort((a, b) => a.price_sar - b.price_sar);
    } else if (sort === 'price_desc') {
      filtered = [...filtered].sort((a, b) => b.price_sar - a.price_sar);
    } else {
      filtered = [...filtered].sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
    }

    return paginateResults(filtered.map(serializeProduct), {
      page,
      pageSize,
      basePath: '/api/v1/products/',
    });
  });
}

export async function getProductBySlug(slug) {
  return mockRequest(() => {
    const found = PRODUCTS.find((p) => p.slug === slug);
    if (!found) {
      return null;
    }
    return serializeProduct(found);
  });
}

export async function searchProducts(query, limit = 8) {
  return mockRequest(() => {
    const trimmed = (query || '').trim();
    if (!trimmed) {
      return paginateResults([], { page: 1, pageSize: limit, basePath: '/api/v1/products/search/' });
    }
    const matches = PRODUCTS.filter((p) => matchesSearch(p, trimmed)).map(serializeProduct);
    return paginateResults(matches, {
      page: 1,
      pageSize: limit,
      basePath: '/api/v1/products/search/',
    });
  }, { latencyMs: 30 });
}

export async function getCompatibleSupplies(slug) {
  return mockRequest(() => {
    const current = PRODUCTS.find((p) => p.slug === slug);
    if (!current) {
      return paginateResults([], { basePath: '/api/v1/products/compatible/' });
    }

    const explicitSkus = new Set(current.compatible_supply_skus || []);
    const currentModels = new Set(current.compatible_models || []);

    const related = PRODUCTS.filter((candidate) => {
      if (candidate.slug === current.slug) return false;
      if (explicitSkus.has(candidate.sku)) return true;
      if (currentModels.size > 0 && (candidate.compatible_models || []).length > 0) {
        return candidate.compatible_models.some((m) => currentModels.has(m));
      }
      return false;
    });

    // If no direct printer/supply pairing exists (e.g., laptops), suggest complementary office hardware/supplies
    const fallback =
      related.length > 0
        ? related
        : PRODUCTS.filter(
            (candidate) =>
              candidate.slug !== current.slug &&
              (candidate.category_slug === 'printers' || candidate.category_slug === 'stationery')
          ).slice(0, 4);

    return paginateResults(fallback.map(serializeProduct), {
      page: 1,
      pageSize: 4,
      basePath: '/api/v1/products/compatible/',
    });
  });
}
