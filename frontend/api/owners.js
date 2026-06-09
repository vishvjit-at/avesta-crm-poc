// api/owners.js — owners API calls
// Backend route: GET /api/owners
const apiOwners = {
  list: () => apiFetch("/owners"),
};

Object.assign(window, { apiOwners });
