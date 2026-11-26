import axios from 'axios';

const baseURL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1').replace(/\/+$/, '');
export const api = axios.create({
  baseURL: `${baseURL}/`,
  timeout: 18000,
  headers: { 'Content-Type': 'application/json' },
});

export function getAuthToken() {
  return localStorage.getItem('logicraft_access') || sessionStorage.getItem('logicraft_access');
}

export function getRefreshToken() {
  return localStorage.getItem('logicraft_refresh') || sessionStorage.getItem('logicraft_refresh');
}

export function setAuthTokens(access, refresh) {
  if (access) {
    localStorage.setItem('logicraft_access', access);
    sessionStorage.setItem('logicraft_access', access);
  }
  if (refresh) {
    localStorage.setItem('logicraft_refresh', refresh);
    sessionStorage.setItem('logicraft_refresh', refresh);
  }
}

export function clearAuthTokens() {
  ['logicraft_access', 'logicraft_refresh', 'logicraft_preview'].forEach((k) => {
    localStorage.removeItem(k);
    sessionStorage.removeItem(k);
  });
}

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise;
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config || {};
    const isAuthCall = /auth\/(login|register|token\/refresh)/.test(original.url || '');
    if (error.response?.status === 401 && !original._retried && !isAuthCall) {
      const refresh = getRefreshToken();
      if (refresh) {
        original._retried = true;
        try {
          refreshPromise ||= axios
            .post(`${baseURL}/auth/token/refresh/`, { refresh })
            .then((res) => {
              const payload = res.data?.data || res.data;
              const next = payload.access || payload.access_token;
              if (!next) throw new Error('Refresh response did not include an access token.');
              setAuthTokens(next, payload.refresh || refresh);
              return next;
            })
            .finally(() => {
              refreshPromise = undefined;
            });
          const nextToken = await refreshPromise;
          original.headers = original.headers || {};
          original.headers.Authorization = `Bearer ${nextToken}`;
          return api(original);
        } catch {
          clearAuthTokens();
          window.dispatchEvent(new Event('logicraft:session-expired'));
        }
      }
    }
    return Promise.reject(error);
  }
);

export const paths = {
  // Auth
  register: 'auth/register/',
  login: 'auth/login/',
  refresh: 'auth/token/refresh/',
  profile: 'auth/profile/',
  users: 'auth/users/',

  // Fleet
  vehicles: 'fleet/vehicles/',
  assignments: 'fleet/assignments/',
  maintenance: 'fleet/maintenance/',

  // Drivers
  drivers: 'drivers/',
  availableDrivers: 'drivers/available/',

  // Warehouses
  warehouses: 'warehouses/',

  // Inventory
  inventory: 'inventory/items/',
  inventoryReceive: 'inventory/receive/',
  inventoryDispatch: 'inventory/dispatch/',
  inventoryAdjust: 'inventory/adjust/',
  inventoryTransfer: 'inventory/transfer/',
  inventoryLowStock: 'inventory/low-stock/',
  inventoryTransactions: 'inventory/transactions/',

  // Shipments
  shipments: 'shipments/',

  // Tracking
  trackingUpdate: 'tracking/vehicle-location/update/',
  trackingAll: 'tracking/vehicle-location/all/',

  // Transport
  routes: 'transport/routes/',
  schedules: 'transport/schedules/',

  // Notifications
  notifications: 'notifications/',
  notificationsMarkAll: 'notifications/mark-all-read/',

  // Analytics
  analyticsDashboard: 'analytics/dashboard/',
  analyticsFleet: 'analytics/fleet/',
  analyticsShipments: 'analytics/shipments/',
  analyticsWarehouses: 'analytics/warehouses/',
  analytics: 'analytics/dashboard/',
};

export function unwrap(value) {
  if (!value) return null;
  const body = value?.data?.data !== undefined ? value.data.data : (value?.data !== undefined ? value.data : value);
  if (Array.isArray(body)) return body;
  if (Array.isArray(body?.results)) return body.results;
  if (Array.isArray(body?.items)) return body.items;
  return body;
}

function formatValidationError(val) {
  if (Array.isArray(val)) {
    return val.map(formatValidationError).join(', ');
  }
  if (typeof val === 'object' && val !== null) {
    return Object.entries(val)
      .map(([k, v]) => `${k !== 'non_field_errors' && k !== 'detail' ? `${k}: ` : ''}${formatValidationError(v)}`)
      .join('; ');
  }
  return String(val);
}

export function apiError(error) {
  const body = error?.response?.data;
  if (body?.errors) {
    if (typeof body.errors === 'object' && !Array.isArray(body.errors) && Object.keys(body.errors).length > 0) {
      return Object.entries(body.errors)
        .map(([key, val]) => {
          const msg = formatValidationError(val);
          return key !== 'detail' && key !== 'non_field_errors' ? `${key}: ${msg}` : msg;
        })
        .join(' | ');
    }
    if (typeof body.errors === 'string') return body.errors;
    if (Array.isArray(body.errors)) return body.errors.map(formatValidationError).join(' | ');
  }
  if (body?.message && body.message !== 'Validation or input error.') return body.message;
  if (body?.detail) return body.detail;
  if (error?.response?.status === 403) return 'You do not have permission to perform this action.';
  if (error?.response?.status === 404) return 'The requested resource was not found.';
  if (error?.response?.status === 401) return 'Session expired or invalid credentials.';
  return error?.message || 'The service could not complete this request.';
}
