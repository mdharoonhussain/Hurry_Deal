const API_BASE = 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('hd_token');
}

async function api(path, options = {}) {
  const headers = options.headers || {};
  headers['Content-Type'] = 'application/json';
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || 'Request failed');
  }
  return res.json();
}

async function login(email, password) {
  const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  localStorage.setItem('hd_token', data.token);
  localStorage.setItem('hd_user', JSON.stringify(data.user));
  return data.user;
}

async function register(payload) {
  const data = await api('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
  localStorage.setItem('hd_token', data.token);
  localStorage.setItem('hd_user', JSON.stringify(data.user));
  return data.user;
}

function logout() {
  localStorage.removeItem('hd_token');
  localStorage.removeItem('hd_user');
}

function currentUser() {
  const raw = localStorage.getItem('hd_user');
  return raw ? JSON.parse(raw) : null;
}

window.hdApi = { api, login, register, logout, currentUser };


