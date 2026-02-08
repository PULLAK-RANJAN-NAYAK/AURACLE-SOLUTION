import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const api = axios.create({ baseURL });

export function setToken(token) {
  api.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : '';
}

export async function register(email, password) {
  const { data } = await api.post('/api/auth/register', { email, password });
  return data;
}

export async function login(email, password) {
  const { data } = await api.post('/api/auth/login', { email, password });
  return data;
}

export async function getAsteroidFeed() {
  const { data } = await api.get('/api/asteroids/feed');
  return data;
}

export async function getAsteroidLookup(id) {
  const { data } = await api.get(`/api/asteroids/lookup/${id}`);
  return data;
}

export async function getWatchlist() {
  const { data } = await api.get('/api/watchlist');
  return data;
}

export async function addToWatchlist(asteroidId, name) {
  const { data } = await api.post('/api/watchlist', { asteroidId, name });
  return data;
}

export async function removeFromWatchlist(asteroidId) {
  await api.delete(`/api/watchlist/${asteroidId}`);
}

export async function getAlertPrefs() {
  const { data } = await api.get('/api/alerts/prefs');
  return data;
}

export async function updateAlertPrefs(prefs) {
  const { data } = await api.put('/api/alerts/prefs', prefs);
  return data;
}

export async function getUpcomingAlerts() {
  const { data } = await api.get('/api/alerts/upcoming');
  return data;
}
