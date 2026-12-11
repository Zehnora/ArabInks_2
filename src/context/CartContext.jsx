import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'arab_inks_cart_v1';
const CartContext = createContext(null);

function readInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function computeBulkDiscount(bulkTiers = [], qty = 1) {
  if (!Array.isArray(bulkTiers) || bulkTiers.length === 0) return 0;
  let best = 0;
  for (const tier of bulkTiers) {
    if (qty >= tier.min_qty && tier.discount_pct > best) {
      best = tier.discount_pct;
    }
  }
  return best;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage limits
    }
  }, [items]);

  const addItem = useCallback((product, variant = null, qty = 1, { openDrawer = true } = {}) => {
    const activeVariant = variant || (product.variants && product.variants[0]) || null;
    const itemSku = activeVariant ? activeVariant.sku : product.sku;
    const basePriceSar = activeVariant ? activeVariant.price_sar : product.price_sar;
    const cartKey = `${product.id}::${itemSku}`;

    setItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey ? { ...entry, qty: entry.qty + Math.max(1, qty) } : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          slug: product.slug,
          sku: itemSku,
          brand: product.brand,
          category_slug: product.category_slug,
          name_en: product.name_en,
          name_ar: product.name_ar,
          variant_en: activeVariant ? activeVariant.label_en : '',
          variant_ar: activeVariant ? activeVariant.label_ar : '',
          base_price_sar: basePriceSar,
          bulk_tiers: product.bulk_tiers || [],
          qty: Math.max(1, qty),
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((cartKey, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.cartKey === cartKey ? { ...item, qty: nextQty } : item))
    );
  }, []);

  const removeItem = useCallback((cartKey) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const enrichedItems = useMemo(() => {
    return items.map((item) => {
      const discountPct = computeBulkDiscount(item.bulk_tiers, item.qty);
      const effectiveUnitSar = Number(
        (item.base_price_sar * (1 - discountPct / 100)).toFixed(2)
      );
      const lineTotalSar = Number((effectiveUnitSar * item.qty).toFixed(2));
      return {
        ...item,
        discountPct,
        effectiveUnitSar,
        lineTotalSar,
      };
    });
  }, [items]);

  const subtotalSar = useMemo(
    () =>
      Number(
        enrichedItems.reduce((sum, item) => sum + item.lineTotalSar, 0).toFixed(2)
      ),
    [enrichedItems]
  );

  const totalCount = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.qty, 0),
    [enrichedItems]
  );

  const value = {
    items: enrichedItems,
    totalCount,
    subtotalSar,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
