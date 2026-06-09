// charts.jsx — ContactAnalytics + AnalyticsModal: interactive monochrome charts. On window.
const { useState: useStateC, useEffect: useEffectC } = React;

function aggregate(items, key) {
  const m = {};
  items.forEach((i) => { const k = i[key]; if (k) m[k] = (m[k] || 0) + 1; });
  return Object.entries(m).sort((a, b) => b[1] - a[1]);
}

function BarChart({ title, data }) {
  const max = Math.max(...data.map((d) => d[1]), 1);
  const total = data.reduce((s, d) => s + d[1], 0) || 1;
  const [hi, setHi] = useStateC(-1);
  return (
    <div className="chart-card">
      <div className="chart-title">{title}</div>
      <div className="bars">
        {data.map(([label, count], i) => (
          <div className={"bar-row" + (hi === i ? " is-hi" : hi > -1 ? " is-dim" : "")}
            key={label} onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(-1)}>
            <div className="bar-head">
              <span className="bar-label" title={label}>{label}</span>
              <span className="bar-meta">
                <span className="bar-pct">{Math.round(count / total * 100)}%</span>
                <span className="bar-val">{count}</span>
              </span>
            </div>
            <div className="bar-track"><span className="bar-fill" style={{ "--w": (count / max * 100) + "%" }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DonutChart({ title, data }) {
  const total = data.reduce((s, d) => s + d[1], 0) || 1;
  const palette = ["var(--accent)", "#9a9ba1", "#c6c6cd", "#e2e2e6"];
  const [hi, setHi] = useStateC(-1);
  const R = 42, C = 2 * Math.PI * R;
  let acc = 0;
  const center = hi >= 0 ? data[hi] : null;
  return (
    <div className="chart-card">
      <div className="chart-title">{title}</div>
      <div className="donut-wrap">
        <svg viewBox="0 0 110 110" className="donut">
          <defs>
            <linearGradient id="donutGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="color-mix(in srgb, var(--accent) 60%, #fff)" />
            </linearGradient>
          </defs>
          <circle cx="55" cy="55" r={R} fill="none" stroke="var(--high)" strokeWidth="13" />
          {data.map(([label, count], i) => {
            const frac = count / total, dash = frac * C;
            const el = (
              <circle key={label} cx="55" cy="55" r={R} fill="none"
                stroke={i === 0 ? "url(#donutGrad)" : palette[i % palette.length]}
                strokeWidth={hi === i ? 18 : 13}
                strokeLinecap="round"
                opacity={hi === -1 || hi === i ? 1 : 0.3}
                strokeDasharray={`${Math.max(dash - 1.5, 0)} ${C - Math.max(dash - 1.5, 0)}`} strokeDashoffset={-acc * C}
                transform="rotate(-90 55 55)"
                style={{ cursor: "pointer", filter: hi === i ? "drop-shadow(0 3px 7px color-mix(in srgb, var(--accent) 45%, transparent))" : "none" }}
                onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(-1)} />
            );
            acc += frac;
            return el;
          })}
          <text x="55" y="51" textAnchor="middle" className="donut-total">{center ? center[1] : total}</text>
          <text x="55" y="65" textAnchor="middle" className="donut-cap">{center ? Math.round(center[1] / total * 100) + "%" : "total"}</text>
        </svg>
        <div className="legend">
          {data.map(([label, count], i) => (
            <div className={"legend-row" + (hi === i ? " is-hi" : hi > -1 ? " is-dim" : "")}
              key={label} onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(-1)}>
              <span className="legend-dot" style={{ background: palette[i % palette.length] }} />
              <span className="legend-label" title={label}>{label}</span>
              <span className="legend-val">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactAnalytics({ contacts }) {
  const byType = aggregate(contacts, "type");
  const byMarket = aggregate(contacts, "market");
  const bySource = aggregate(contacts, "source");
  const byState = aggregate(contacts, "state").slice(0, 6);
  return (
    <div className="analytics">
      <BarChart title="By business type" data={byType} />
      <DonutChart title="By market" data={byMarket} />
      <BarChart title="By lead source" data={bySource} />
      <BarChart title="By state · top 6" data={byState} />
    </div>
  );
}

function ContactsOverview({ contacts, onViewContacts }) {
  const total = contacts.length;
  const intl = contacts.filter((c) => c.market === "International").length;
  const owners = new Set(contacts.map((c) => c.owner)).size;
  const countries = new Set(contacts.map((c) => c.country)).size;
  const stats = [
    { label: "Total contacts", val: total,    icon: <IconUsers size={18} /> },
    { label: "International",  val: intl,     icon: <IconMapPin size={18} /> },
    { label: "Active owners",  val: owners,   icon: <IconUserSm size={18} /> },
    { label: "Countries",      val: countries, icon: <IconBuilding size={18} /> },
  ];
  return (
    <div className="contacts-overview">
      <div className="cov-stats">
        {stats.map((s) => (
          <div className="cov-stat" key={s.label}>
            <div className="cov-stat-icon">{s.icon}</div>
            <div className="cov-stat-val">{s.val}</div>
            <div className="cov-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <ContactAnalytics contacts={contacts} />
      <div className="cov-action">
        <button className="cov-view-btn" onClick={onViewContacts}>
          View all contacts <IconArrowR size={16} />
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { ContactAnalytics, ContactsOverview, BarChart, DonutChart });
