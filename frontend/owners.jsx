// owners.jsx — OwnerCard + OwnersGrid. On window.

function parseValue(v) {
  if (!v) return 0;
  const cur = v[0];
  const rate = cur === "$" ? 83 : cur === "€" ? 90 : cur === "£" ? 105 : 1;
  const m = v.match(/([\d.]+)\s*(L|K|Cr)?/i);
  if (!m) return 0;
  let n = parseFloat(m[1]);
  const unit = (m[2] || "").toLowerCase();
  if (unit === "l") n *= 1e5; else if (unit === "k") n *= 1e3; else if (unit === "cr") n *= 1e7;
  return n * rate;
}

function fmtINR(n) {
  if (n >= 1e7) return "₹" + (n / 1e7).toFixed(1) + " Cr";
  if (n >= 1e5) return "₹" + (n / 1e5).toFixed(1) + " L";
  if (n >= 1e3) return "₹" + Math.round(n / 1e3) + "K";
  return "₹" + Math.round(n);
}

// Accepts live leads/contacts arrays; falls back to mock data when not provided.
function ownerStats(name, leads, contacts) {
  const leadsArr = leads || LEADS_MOCK;
  const contactsArr = contacts || CONTACTS_MOCK;
  const owned = leadsArr.filter((l) => l.owner === name);
  const active = owned.filter((l) => l.stage !== "Closed / Converted").length;
  const won = owned.filter((l) => l.stage === "Closed / Converted").length;
  const newThisMonth = owned.filter((l) => !/mo ago/.test(l.created)).length;
  const revenue = owned.reduce((s, l) => s + parseValue(l.value), 0);
  const contactCount = contactsArr.filter((c) => c.owner === name).length;
  return { active, won, newThisMonth, revenue, contacts: contactCount, totalLeads: owned.length };
}

function OwnerCard({ owner, avatarTone, leads, contacts }) {
  const s = ownerStats(owner.name, leads, contacts);
  const stats = [
    { val: s.active,             label: "Active leads",      sub: s.totalLeads + " total" },
    { val: "+" + s.newThisMonth, label: "New this month",    sub: "created" },
    { val: fmtINR(s.revenue),    label: "Revenue generated", accent: true, sub: s.won + " won" },
    { val: s.contacts,           label: "Contacts owned",    sub: "in directory" },
  ];
  return (
    <div className="owner-card">
      <div className="owner-card-head">
        <div className="owner-av-wrap">
          <Avatar name={owner.name} size={48} tone={avatarTone} />
          <span className="owner-av-ring" style={{ background: owner.color }} />
        </div>
        <div className="owner-id">
          <div className="owner-name">{owner.name}</div>
          <div className="owner-role">{owner.role}</div>
        </div>
      </div>
      <div className="owner-stats">
        {stats.map((st) => (
          <div className="owner-stat" key={st.label}>
            <div className={"owner-stat-val" + (st.accent ? " is-accent" : "")}>{st.val}</div>
            <div className="owner-stat-label">{st.label}</div>
            <div className="owner-stat-sub">{st.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OwnersGrid({ owners, avatarTone, leads, contacts }) {
  if (owners.length === 0) {
    return (
      <div className="empty">
        <div className="empty-art"><IconUserSm size={32} sw={1.6} /></div>
        <h3 className="empty-title">No owners found</h3>
        <p className="empty-sub">Try a different search term.</p>
      </div>
    );
  }
  return (
    <div className="owners-grid">
      {owners.map((o) => (
        <OwnerCard key={o.name} owner={o} avatarTone={avatarTone} leads={leads} contacts={contacts} />
      ))}
    </div>
  );
}

Object.assign(window, { OwnerCard, OwnersGrid, ownerStats, parseValue, fmtINR });
