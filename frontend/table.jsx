// table.jsx — ContactList, list rows, Pagination, EmptyState. On window.

function ContactRow({ c, avatarTone, badgeTone, onViewLeads }) {
  return (
    <div className="list-row">
      <div className="lc-name-cell">
        <Avatar name={c.name} size={34} tone={avatarTone} />
        <div className="lc-name-txt">
          <div className="lc-name" title={c.name}>{c.name}</div>
          <div className="lc-pos" title={c.position}>{c.position}</div>
        </div>
      </div>

      <div className="lc-cell lc-company-cell">
        <span className="lc-trunc" title={c.company}>{c.company}</span>
      </div>

      <div className="lc-cell lc-contact-cell">
        <a className="lc-email" href={"mailto:" + c.email} onClick={(e) => e.stopPropagation()} title={c.email}>{c.email}</a>
        <span className="lc-phone" title={c.phone}>{c.phone}</span>
      </div>

      <div className="lc-cell">
        <span className="lc-pill" title={c.market}>{c.market}</span>
      </div>

      <div className="lc-cell">
        <span className="lc-trunc lc-muted" title={c.source}>{c.source}</span>
      </div>

      <div className="lc-cell">
        <BizBadge type={c.type} tone={badgeTone} />
      </div>

      <div className="lc-cell">
        <span className="lc-trunc" title={c.country}>{c.country}</span>
      </div>

      <div className="lc-owner">
        <Avatar name={c.owner} size={26} tone={avatarTone} />
        <span className="lc-trunc lc-owner-name" title={c.owner}>{c.owner.split(" ")[0]}</span>
      </div>

      <div className="lc-leads" onClick={(e) => { e.stopPropagation(); onViewLeads(c); }} title="View leads">
        <IconChevR size={16} sw={2.4} />
      </div>
    </div>
  );
}

function ContactList({ rows, avatarTone, badgeTone, sort, onSort, onViewLeads }) {
  const SortHead = ({ k, children }) => (
    <div className="lh-cell is-sort" onClick={() => onSort(k)}>
      {children}
      <span className={"lh-sort-ic" + (sort.key === k ? " is-on" : "")}>
        <IconChevDown size={11} sw={2.4} style={{ transform: sort.key === k && sort.dir === "asc" ? "rotate(180deg)" : "none" }} />
      </span>
    </div>
  );
  return (
    <div className="listwrap">
      <div className="list-head">
        <SortHead k="name">Name</SortHead>
        <SortHead k="company">Company</SortHead>
        <div className="lh-cell">Contact</div>
        <SortHead k="market">Market</SortHead>
        <SortHead k="source">Source</SortHead>
        <SortHead k="type">Type</SortHead>
        <SortHead k="country">Country</SortHead>
        <SortHead k="owner">Owner</SortHead>
        <div className="lh-cell">Leads</div>
      </div>
      {rows.map((c) => (
        <ContactRow key={c.id} c={c} avatarTone={avatarTone} badgeTone={badgeTone} onViewLeads={onViewLeads} />
      ))}
    </div>
  );
}

function Pagination({ page, pageCount, onPage }) {
  const nums = [];
  for (let i = 1; i <= pageCount; i++) {
    if (i === 1 || i === pageCount || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "…") nums.push("…");
  }
  return (
    <div className="pager">
      <div className="pager-info">Page {page} of {pageCount}</div>
      <div className="pager-ctrls">
        <button className="pg-step is-prev" disabled={page === 1} onClick={() => onPage(page - 1)}>
          <IconArrowL size={15} /> Previous
        </button>
        <div className="pg-nums">
          {nums.map((n, i) => n === "…"
            ? <span key={"e" + i} className="pg-ellip">…</span>
            : <button key={n} className={"pg-num" + (n === page ? " is-active" : "")} onClick={() => onPage(n)}>{n}</button>)}
        </div>
        <button className="pg-step" disabled={page === pageCount} onClick={() => onPage(page + 1)}>
          Next <IconArrowR size={15} />
        </button>
      </div>
    </div>
  );
}

function EmptyState({ onClear }) {
  return (
    <div className="empty">
      <div className="empty-art"><IconFilterList size={34} sw={1.6} /></div>
      <h3 className="empty-title">No results found</h3>
      <p className="empty-sub">Try adjusting your filters or search terms to find what you're looking for.</p>
      <button className="empty-clear" onClick={onClear}>Clear all filters</button>
    </div>
  );
}

Object.assign(window, { ContactList, ContactRow, Pagination, EmptyState });
