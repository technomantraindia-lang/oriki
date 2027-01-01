// Clean REST API helper for connecting the Oriki React frontend to the Laravel backend.
const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';
const TOKEN_KEY = 'oriki-auth-token';

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {
    Accept: 'application/json',
    ...(body ? { 'Content-Type': 'application/json' } : {}),
  };

  if (auth) {
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      data?.message ||
      (data?.errors ? Object.values(data.errors).flat()[0] : null) ||
      `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const orikiApi = {
  // Public storefront
  health: () => request('/health'),
  bootstrap: () => request('/bootstrap'),
  getPublicSettings: () => request('/settings'),
  getProducts: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  getProduct: (idOrSlug) => request(`/products/${encodeURIComponent(idOrSlug)}`),
  getCategories: () => request('/categories'),
  getOccasions: () => request('/occasions'),
  getStores: () => request('/stores'),
  getReviews: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/reviews${qs ? `?${qs}` : ''}`);
  },
  submitReview: (payload) => request('/reviews', { method: 'POST', body: payload, auth: true }),
  bookAppointment: (payload) => request('/appointments', { method: 'POST', body: payload, auth: true }),
  checkPincode: (pincode) => request(`/pincode/${encodeURIComponent(pincode)}`),

  // Auth (Sanctum)
  register: async (payload) => {
    const data = await request('/auth/register', { method: 'POST', body: payload });
    if (data.token) setAuthToken(data.token);
    return data;
  },
  login: async (payload) => {
    const data = await request('/auth/login', { method: 'POST', body: payload });
    if (data.token) setAuthToken(data.token);
    return data;
  },
  me: () => request('/auth/me', { auth: true }),
  updateProfile: (payload) => request('/auth/profile', { method: 'PUT', body: payload, auth: true }),
  logout: async () => {
    try {
      await request('/auth/logout', { method: 'POST', auth: true });
    } finally {
      setAuthToken(null);
    }
  },

  // Cart & Wishlist
  getCart: () => request('/cart', { auth: true }),
  addToCart: (payload) => request('/cart', { method: 'POST', body: payload, auth: true }),
  updateCartItem: (cartItemId, qty) =>
    request(`/cart/${cartItemId}`, { method: 'PUT', body: { qty }, auth: true }),
  removeCartItem: (cartItemId) => request(`/cart/${cartItemId}`, { method: 'DELETE', auth: true }),
  clearCart: () => request('/cart', { method: 'DELETE', auth: true }),

  getWishlist: () => request('/wishlist', { auth: true }),
  toggleWishlist: (productId) =>
    request('/wishlist/toggle', { method: 'POST', body: { product_id: productId }, auth: true }),

  // Coupons & Orders
  validateCoupon: (code, subtotal) =>
    request('/coupons/validate', { method: 'POST', body: { code, subtotal } }),
  placeOrder: (payload) => request('/orders', { method: 'POST', body: payload, auth: true }),
  getMyOrders: () => request('/orders', { auth: true }),
  cancelOrder: (orderNumber) =>
    request(`/orders/${encodeURIComponent(orderNumber)}/cancel`, { method: 'POST', auth: true }),
  trackOrder: (orderNumber) => request(`/orders/track/${encodeURIComponent(orderNumber)}`),
};
