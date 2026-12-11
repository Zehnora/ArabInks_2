/**
 * Lightweight hash router helper supporting clean bookmarkable URLs
 * (#/, #/catalog?category=printers, #/product/<slug>, #/checkout)
 */
export function parseHashRoute(hashString = window.location.hash) {
  const clean = (hashString || '#/').replace(/^#/, '') || '/';
  const [rawPath, rawQuery = ''] = clean.split('?');
  const path = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const searchParams = new URLSearchParams(rawQuery);
  const query = {};
  for (const [key, val] of searchParams.entries()) {
    query[key] = val;
  }

  if (path === '/' || path === '') {
    return { view: 'home', path: '/', query };
  }
  if (path === '/catalog') {
    return { view: 'catalog', path, query };
  }
  if (path.startsWith('/product/')) {
    const slug = decodeURIComponent(path.replace('/product/', ''));
    return { view: 'product', path, slug, query };
  }
  if (path === '/checkout') {
    return { view: 'checkout', path, query };
  }

  return { view: 'home', path: '/', query: {} };
}

export function buildHashUrl(path, queryObj = {}) {
  const params = new URLSearchParams();
  Object.entries(queryObj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '' && v !== 'all') {
      params.set(k, String(v));
    }
  });
  const qs = params.toString();
  return `#${path}${qs ? `?${qs}` : ''}`;
}

export function navigateTo(path, queryObj = {}) {
  const target = buildHashUrl(path, queryObj);
  if (window.location.hash !== target) {
    window.location.hash = target;
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
