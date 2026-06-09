// shell.jsx — Sidebar + Header (monochrome). On window.

function fmtBadge(n) {
  if (n == null) return "—";
  return n > 999 ? (n / 1000).toFixed(1) + "k" : String(n);
}

function Sidebar({ open, onClose, view, onNavigate, counts, collapsed, onToggleCollapse }) {
  const c = counts || {};
  const items = [
    { id: "contacts", label: "Contacts", Icon: IconUsers,  badge: fmtBadge(c.contacts) },
    { id: "leads",    label: "Leads",    Icon: IconDeals,  badge: fmtBadge(c.leads)    },
    { id: "owners",   label: "Owners",   Icon: IconUserSm, badge: fmtBadge(c.owners)   },
  ];
  return (
    <aside className={"sidebar" + (open ? " is-open" : "") + (collapsed ? " is-collapsed" : "")}>
      <div className="sb-brand">
        <div className="sb-brand-logo" aria-hidden="true">A</div>
        <div className="sb-brand-txt">
          <span className="sb-name">Avesta</span>
          <span className="sb-sub">Enterprise CRM</span>
        </div>
        <button className="sb-x" onClick={onClose} aria-label="Close menu"><IconX size={18} /></button>
      </div>

      <nav className="sb-nav">
        {items.map((it) => (
          <button key={it.id} className={"sb-item" + (view === it.id ? " is-active" : "")}
            onClick={() => onNavigate(it.id)} title={it.label}>
            <it.Icon size={19} />
            <span>{it.label}</span>
            <span className="sb-count">{it.badge}</span>
          </button>
        ))}
      </nav>

      <div className="sb-foot">
        <button className="sb-item" title="Settings"><IconSettings size={18} /><span>Settings</span></button>
        <button className="sb-item" title="Support"><IconBell size={18} /><span>Support</span></button>
      </div>

      <button className="sb-collapse-btn" onClick={onToggleCollapse} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
        {collapsed ? <IconMenu size={17} /> : <IconPanelLeft size={17} />}
      </button>
    </aside>
  );
}

Object.assign(window, { Sidebar });
