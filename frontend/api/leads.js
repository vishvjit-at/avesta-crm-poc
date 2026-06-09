// api/leads.js — leads API calls
// Backend route: GET /api/leads?stage=&owner=&q=
const apiLeads = {
  list: (params = {}) => {
    const q = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v))
    ).toString();
    return apiFetch(`/leads${q ? "?" + q : ""}`);
  },
};

Object.assign(window, { apiLeads });
