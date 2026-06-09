// api/config.js — base URL + shared fetch wrapper
const API_BASE = "http://localhost:3000/api";

async function apiFetch(path, opts = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json", ...opts.headers },
    ...opts,
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(msg || `HTTP ${res.status}`);
  }
  return res.json();
}

Object.assign(window, { API_BASE, apiFetch });
