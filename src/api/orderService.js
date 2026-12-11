import { MOCK_ORDERS } from '../data/mockOrders.js';
import { mockRequest, paginateResults } from './client.js';

const SESSION_ORDERS_KEY = 'arab_inks_session_orders';

function readStoredOrders() {
  try {
    const raw = localStorage.getItem(SESSION_ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredOrders(orders) {
  try {
    localStorage.setItem(SESSION_ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors in restricted demo contexts
  }
}

export async function listMockOrders() {
  return mockRequest(() => {
    const merged = [...readStoredOrders(), ...MOCK_ORDERS];
    return paginateResults(merged, {
      page: 1,
      pageSize: 20,
      basePath: '/api/v1/orders/',
    });
  });
}

export async function createGuestOrder(payload) {
  return mockRequest(() => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const createdAt = new Date().toISOString().slice(0, 10);
    const newOrder = {
      id: Date.now(),
      reference_id: `AI-2026-${randomCode}`,
      created_at: createdAt,
      status: 'processing',
      buyer_name: payload.shipping?.fullName || 'Guest Buyer',
      company_name: payload.payment?.companyName || '',
      city: payload.shipping?.city || 'Riyadh',
      payment_method: payload.payment?.method || 'mada_card',
      po_number: payload.payment?.poNumber || '',
      subtotal_sar: payload.subtotal_sar,
      shipping_sar: payload.shipping_sar,
      vat_sar: payload.vat_sar,
      total_sar: payload.total_sar,
      items: payload.items || [],
    };

    const existing = readStoredOrders();
    writeStoredOrders([newOrder, ...existing]);
    return newOrder;
  }, { latencyMs: 140 });
}
