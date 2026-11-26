import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, paths, unwrap, getAuthToken, setAuthTokens, clearAuthTokens } from '../services/api';

const AuthContext = createContext(null);
const DEMO_USER = {
  id: 'preview-admin',
  name: 'Alex Morgan',
  first_name: 'Alex',
  last_name: 'Morgan',
  email: 'alex@logicraft.io',
  role: 'ADMIN',
  isPreview: true,
};

function normalizeUser(user = {}) {
  const rawRole = user.role || user.user_type || user.account_type || 'CUSTOMER';
  const role = String(rawRole).toUpperCase().replaceAll(' ', '_');
  return {
    ...user,
    role,
    name: user.name || [user.first_name, user.last_name].filter(Boolean).join(' ') || user.email || 'LogiCraft user',
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    const response = await api.get(paths.profile);
    const profile = unwrap(response);
    const nextUser = normalizeUser(profile?.user || profile?.profile || profile);
    setUser(nextUser);
    return nextUser;
  }, []);

  useEffect(() => {
    const isPreview = localStorage.getItem('logicraft_preview') === 'true' || sessionStorage.getItem('logicraft_preview') === 'true';
    const hasToken = !!getAuthToken();

    if (hasToken) {
      loadProfile()
        .catch(() => {
          clearAuthTokens();
          setUser(null);
        })
        .finally(() => setLoading(false));
      return;
    }

    if (isPreview) {
      setUser(DEMO_USER);
      setLoading(false);
      return;
    }

    setLoading(false);
  }, [loadProfile]);

  useEffect(() => {
    const expire = () => {
      clearAuthTokens();
      setUser(null);
      setLoading(false);
    };
    window.addEventListener('logicraft:session-expired', expire);
    return () => window.removeEventListener('logicraft:session-expired', expire);
  }, []);

  const login = async (credentials) => {
    localStorage.removeItem('logicraft_preview');
    sessionStorage.removeItem('logicraft_preview');

    const response = await api.post(paths.login, credentials);
    const payload = unwrap(response) || {};
    const access = payload.access || payload.access_token || payload.tokens?.access;
    const refresh = payload.refresh || payload.refresh_token || payload.tokens?.refresh;

    if (!access) {
      throw new Error('The login response did not include an access token. Check the API response contract.');
    }

    setAuthTokens(access, refresh);

    const profile = payload.user || payload.profile;
    const nextUser = profile ? normalizeUser(profile) : await loadProfile();
    setUser(nextUser);
    return nextUser;
  };

  const register = async (details) => {
    localStorage.removeItem('logicraft_preview');
    sessionStorage.removeItem('logicraft_preview');

    const regData = {
      name: details.name,
      email: details.email,
      password: details.password,
      password_confirm: details.password_confirm || details.password,
      role: details.role || 'CUSTOMER',
    };
    if (details.phone) regData.phone = details.phone;

    const response = await api.post(paths.register, regData);
    const payload = unwrap(response) || {};

    const access = payload.access || payload.access_token;
    if (access) {
      setAuthTokens(access, payload.refresh || payload.refresh_token);
      return await loadProfile();
    }

    // Auto-login after registration to get JWT token
    return login({ email: details.email, password: details.password });
  };

  const enterPreview = () => {
    clearAuthTokens();
    localStorage.setItem('logicraft_preview', 'true');
    sessionStorage.setItem('logicraft_preview', 'true');
    setUser(DEMO_USER);
  };

  const exitPreview = () => {
    clearAuthTokens();
    setUser(null);
  };

  const logout = async () => {
    clearAuthTokens();
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      enterPreview,
      exitPreview,
      reloadProfile: loadProfile,
    }),
    [user, loading, loadProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider');
  return value;
}
