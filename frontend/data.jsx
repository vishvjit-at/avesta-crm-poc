// data.jsx — static constants + mock data for Avesta CRM.
// CONTACTS_MOCK / LEADS_MOCK / OWNERS_MOCK are fallback data used by the hooks
// when the Node/Express backend is not reachable. The hooks replace these with
// real API data once the backend is running.

const BUSINESS_TYPES = [
  "Wholesalers", "Distributors", "Dealers", "Retailers",
  "Interior Designers", "Channel Partners", "Builders",
];

const BIZ_STYLE = {
  "Wholesalers":        { bg: "#EAF1FB", fg: "#2059B5", dot: "#3B82F6" },
  "Distributors":       { bg: "#EFEBFB", fg: "#6035C9", dot: "#8B5CF6" },
  "Dealers":            { bg: "#FBF1E3", fg: "#B5740C", dot: "#F59E0B" },
  "Retailers":          { bg: "#E6F5EE", fg: "#10805A", dot: "#10B981" },
  "Interior Designers": { bg: "#FBEBF1", fg: "#C03168", dot: "#EC4899" },
  "Channel Partners":   { bg: "#E4F4F4", fg: "#0E7C7B", dot: "#14B8A6" },
  "Builders":           { bg: "#EEF1F4", fg: "#475569", dot: "#64748B" },
};

const MARKETS = ["Domestic", "International"];
const LEAD_SOURCES = ["Trade Show", "Website Inbound", "Referral", "Cold Outbound"];
const LEAD_STAGES = ["Initial", "Quotation", "Closed / Converted"];

const STAGE_STYLE = {
  "Initial":            { bg: "#eef0f3", fg: "#4a5566", dot: "#7a899b" },
  "Quotation":          { bg: "#fbf2e1", fg: "#956414", dot: "#d99a2b" },
  "Closed / Converted": { bg: "#e7f3ec", fg: "#1c7a4c", dot: "#2f9e63" },
};

const AVATAR_TINTS = [
  { bg: "#EAF1FB", fg: "#2059B5" }, { bg: "#E6F5EE", fg: "#10805A" },
  { bg: "#FBF1E3", fg: "#B5740C" }, { bg: "#EFEBFB", fg: "#6035C9" },
  { bg: "#FBEBF1", fg: "#C03168" }, { bg: "#E4F4F4", fg: "#0E7C7B" },
];

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

function tintFor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_TINTS[h % AVATAR_TINTS.length];
}

// ─── Mock data (replaced by API responses at runtime) ────────────────

const OWNERS_MOCK = [
  { name: "Priya Nair",  color: "#1A3D6B", role: "Regional Sales Lead",    region: "West India" },
  { name: "Rohan Mehta", color: "#0E7C7B", role: "Senior Account Exec",    region: "North India" },
  { name: "Aisha Khan",  color: "#B5740C", role: "Account Executive",      region: "International" },
  { name: "Daniel Cruz", color: "#6035C9", role: "Key Accounts Manager",   region: "Global" },
  { name: "Meera Iyer",  color: "#C03168", role: "Design Sales Specialist", region: "South India" },
];

function ownerByName(n, pool) {
  const src = pool || OWNERS_MOCK;
  return src.find((o) => o.name === n) || src[0];
}

// Contacts are loaded from data/contacts.json via useContacts hook
const CONTACTS_MOCK = [];

// Leads are loaded from data/leads.json via useLeads hook
const LEADS_MOCK = [];

// Lookup helper — used by components that receive leads/contacts as props.
// Falls back to mock arrays when no live data is passed.
function leadContact(l, contacts) {
  const src = contacts || CONTACTS_MOCK;
  return src.find((c) => c.company === l.company) || {};
}

Object.assign(window, {
  // static constants (never replaced by API)
  BUSINESS_TYPES, BIZ_STYLE, MARKETS, LEAD_SOURCES, LEAD_STAGES, STAGE_STYLE, AVATAR_TINTS,
  // helpers
  initials, tintFor, ownerByName, leadContact,
  // mock data (consumed by hooks as initial state / fallback)
  CONTACTS_MOCK, LEADS_MOCK, OWNERS_MOCK,
});
