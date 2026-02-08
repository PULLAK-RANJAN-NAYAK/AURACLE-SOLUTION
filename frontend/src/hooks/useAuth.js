import { useState, useEffect } from 'react';
import { setToken } from '../lib/api';

const STORAGE_KEY = 'cosmic_watch_token';
const USER_KEY = 'cosmic_watch_user';

export function getStoredToken() {
  return localStorage.getItem(STORAGE_KEY);
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState(getStoredUser());
  const [token, setTokenState] = useState(getStoredToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setToken(token || '');
    setLoading(false);
  }, [token]);

  const login = (userData, authToken) => {
    localStorage.setItem(STORAGE_KEY, authToken);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setToken(authToken);
    setTokenState(authToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(USER_KEY);
    setToken('');
    setTokenState('');
    setUser(null);
  };

  return { user, token, loading, login, logout };
}
