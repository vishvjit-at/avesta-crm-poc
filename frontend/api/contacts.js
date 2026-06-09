// api/contacts.js — contacts API calls
// Backend route: GET /api/contacts?type=&country=&owner=&market=&source=&q=
const apiContacts = {
  list: (params = {}) => {
    const q = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v))
    ).toString();
    return apiFetch(`/contacts${q ? "?" + q : ""}`);
  },
};

Object.assign(window, { apiContacts });
