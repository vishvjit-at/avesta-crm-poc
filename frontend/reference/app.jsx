// app.jsx (reference) — old contact page design:
//   • Full-width page-search bar below pagehead
//   • Analytics charts toggled inline on the same page (not a separate landing)
//   • Clean pagehead with title + "Analytics" toggle button on the right
//   • No contactView "analytics-first" landing; contact list is always the default

const { useState: useS, useMemo, useEffect: useE } = React;

const ACCENTS = [
  { name: "Ink",    val: "#0a0a0b", soft: "#f1eef0" },
  { name: "Blue",   val: "#1A3D6B", soft: "#eaf1fb" },
  { name: "Teal",   val: "#0E7C7B", soft: "#e0f2f1" },
  { name: "Indigo", val: "#4338CA", soft: "#ecebfb" },
];
const FONTS = {
  Inter: "'Inter', system-ui, sans-serif",
  "Plus Jakarta": "'Plus Jakarta Sans', system-ui, sans-serif",
  "IBM Plex": "'IBM Plex Sans', system-ui, sans-serif",
};

const TWEAK_DEFAULTS = {
  "accent": "#0a0a0b",
  "accents": "mono",
  "density": "spacious",
  "font": "Inter"
};

function ContactFilters({ filters, setFilter, countries, owners }) {
  return (
    <>
      <Dropdown label="Type"     value={filters.type}    options={BUSINESS_TYPES}            onChange={setFilter("type")}    />
      <Dropdown label="Location" value={filters.country} options={countries}                 onChange={setFilter("country")} />
      <Dropdown label="Owner"    value={filters.owner}   options={owners.map((o) => o.name)} onChange={setFilter("owner")}   />
      <Dropdown label="Market"   value={filters.market}  options={MARKETS}                   onChange={setFilter("market")}  />
      <Dropdown label="Source"   value={filters.source}  options={LEAD_SOURCES}              onChange={setFilter("source")}  />
    </>
  );
}

function LeadFilters({ filters, setFilter, owners }) {
  return (
    <>
      <Dropdown label="Stage" value={filters.stage} options={LEAD_STAGES}               onChange={setFilter("stage")} />
      <Dropdown label="Owner" value={filters.owner} options={owners.map((o) => o.name)} onChange={setFilter("owner")} />
    </>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [view, setView] = useS("contacts");
  const [search, setSearch] = useS("");
  const [sbOpen, setSbOpen] = useS(false);
  const [drawer, setDrawer] = useS(false);
  const [toast, setToast] = useS("");
  const [analyticsOpen, setAnalyticsOpen] = useS(false);

  const { contacts } = useContacts();
  const { leads, setLeads } = useLeads();
  const { owners } = useOwners();

  // ── Contacts state ──
  const [filters, setFilters] = useS({ type: "", country: "", owner: "", market: "", source: "" });
  const [sort, setSort] = useS({ key: null, dir: "asc" });
  const [page, setPage] = useS(1);
  const contactPageSize = 8;
  const countries = useMemo(() => [...new Set(contacts.map((c) => c.country))].sort(), [contacts]);
  const setFilter = (k) => (v) => setFilters((s) => ({ ...s, [k]: v }));
  const activeCount = Object.values(filters).filter(Boolean).length;

  // ── Leads state ──
  const [leadFilters, setLeadFilters] = useS({ stage: "", owner: "", contact: "" });
  const [leadPage, setLeadPage] = useS(1);
  const [selectedLead, setSelectedLead] = useS(null);
  const [leadViewMode, setLeadViewMode] = useS("grid");
  const leadPageSize = 9;
  const setLeadFilter = (k) => (v) => setLeadFilters((s) => ({ ...s, [k]: v }));
  const leadActiveCount = Object.values(leadFilters).filter(Boolean).length;

  // ── Contacts filtering ──
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let rows = contacts.filter((c) => {
      if (filters.type    && c.type    !== filters.type)    return false;
      if (filters.country && c.country !== filters.country) return false;
      if (filters.owner   && c.owner   !== filters.owner)   return false;
      if (filters.market  && c.market  !== filters.market)  return false;
      if (filters.source  && c.source  !== filters.source)  return false;
      if (q) {
        const hay = `${c.name} ${c.company} ${c.email} ${c.position} ${c.phone} ${c.city} ${c.state}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sort.key) {
      rows = [...rows].sort((a, b) => {
        const av = String(a[sort.key]).toLowerCase(), bv = String(b[sort.key]).toLowerCase();
        return (av < bv ? -1 : av > bv ? 1 : 0) * (sort.dir === "asc" ? 1 : -1);
      });
    }
    return rows;
  }, [contacts, filters, search, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / contactPageSize));
  const pageRows  = filtered.slice((page - 1) * contactPageSize, page * contactPageSize);

  // ── Leads filtering ──
  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      if (leadFilters.stage   && l.stage   !== leadFilters.stage)   return false;
      if (leadFilters.owner   && l.owner   !== leadFilters.owner)   return false;
      if (leadFilters.contact && l.company !== leadFilters.contact) return false;
      if (q) {
        const c = leadContact(l, contacts);
        const hay = `${l.company} ${l.description} ${l.stage} ${l.owner} ${c.name || ""} ${c.email || ""} ${c.phone || ""} ${c.city || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [leads, contacts, leadFilters, search]);

  const leadPageCount = Math.max(1, Math.ceil(filteredLeads.length / leadPageSize));
  const leadRows = filteredLeads.slice((leadPage - 1) * leadPageSize, leadPage * leadPageSize);

  const filteredOwners = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return owners;
    return owners.filter((o) => `${o.name} ${o.role} ${o.region}`.toLowerCase().includes(q));
  }, [owners, search]);

  useE(() => { if (page > pageCount) setPage(1); }, [pageCount]);
  useE(() => { setPage(1); }, [search, filters]);
  useE(() => { if (leadPage > leadPageCount) setLeadPage(1); }, [leadPageCount]);
  useE(() => { setLeadPage(1); }, [search, leadFilters]);
  useE(() => { setSearch(""); setDrawer(false); setSelectedLead(null); setAnalyticsOpen(false); }, [view]);

  function onMoveLead(id, stage) {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, stage } : l));
  }
  function onSort(key) {
    setSort((s) => s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" });
  }
  function clearContacts() { setFilters({ type: "", country: "", owner: "", market: "", source: "" }); setSearch(""); }
  function clearLeads()    { setLeadFilters({ stage: "", owner: "", contact: "" }); setSearch(""); }
  function onViewContactLeads(contact) {
    setView("leads");
    setLeadFilters({ stage: "", owner: "", contact: contact.company });
    setSearch("");
  }

  const accent = ACCENTS.find((a) => a.val === t.accent) || ACCENTS[0];
  const tone   = t.accents === "color" ? "color" : "mono";
  const rootStyle = {
    "--accent": accent.val, "--accent-soft": accent.soft, "--primary": accent.val,
    fontFamily: FONTS[t.font] || FONTS.Inter,
  };

  const isLeads  = view === "leads";
  const isOwners = view === "owners";
  const counts = { contacts: contacts.length, leads: leads.length, owners: owners.length };

  return (
    <div className={"app density-" + t.density} style={rootStyle}>
      {sbOpen && <div className="scrim" onClick={() => setSbOpen(false)} />}
      <Sidebar
        open={sbOpen} view={view} counts={counts}
        onNavigate={(v) => { setView(v); setSbOpen(false); }}
        onClose={() => setSbOpen(false)}
      />

      <div className="main">
        <div className="content custom-scroll">
          <div className="content-inner">

            {/* ── Page head ── */}
            <div className="pagehead">
              <div>
                <h1 className="ph-title">{isOwners ? "Owners" : isLeads ? "Leads" : "Contacts"}</h1>
                <p className="ph-sub">{isOwners
                  ? "Your sales team and their book of business."
                  : isLeads
                  ? "Track every opportunity from first touch to close."
                  : "Manage your global manufacturing partnership network."}</p>
              </div>
              {/* Analytics toggle — only on contacts page, opens inline chart section */}
              {!isLeads && !isOwners && (
                <button
                  className={"analytics-toggle" + (analyticsOpen ? " is-active-toggle" : "")}
                  onClick={() => setAnalyticsOpen((o) => !o)}
                >
                  <IconReport size={16} /> {analyticsOpen ? "Hide Analytics" : "Analytics"}
                </button>
              )}
            </div>

            {/* ── Inline analytics section (same page, below pagehead) ── */}
            <AnalyticsSection contacts={contacts} open={!isLeads && !isOwners && analyticsOpen} />

            {/* ── Full-width page search bar ── */}
            <div className="page-search">
              <IconSearch size={16} className="ps-icon" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isOwners ? "Search owners…" : isLeads ? "Search leads…" : "Search contacts…"}
                aria-label="Search"
              />
              {search && (
                <button className="ps-clear" onClick={() => setSearch("")} aria-label="Clear search">
                  <IconX size={13} sw={2.2} />
                </button>
              )}
            </div>

            {/* ── Filter bar ── */}
            {!isOwners && (
              <div className="filterbar">
                <div className="fb-left">
                  <button className="fb-mobile-btn" onClick={() => setDrawer(true)}>
                    <IconFilterList size={16} /> Filters{" "}
                    {(isLeads ? leadActiveCount : activeCount) > 0 && (
                      <span className="fb-count">{isLeads ? leadActiveCount : activeCount}</span>
                    )}
                  </button>
                  {isLeads && leadFilters.contact && (
                    <>
                      <span className="contact-chip">
                        {leadFilters.contact}
                        <button className="contact-chip-x" onClick={() => setLeadFilters((f) => ({ ...f, contact: "" }))} aria-label="Remove contact filter">
                          <IconX size={11} sw={2.5} />
                        </button>
                      </span>
                      <div className="fb-divider" />
                    </>
                  )}
                  {isLeads
                    ? <LeadFilters    filters={leadFilters} setFilter={setLeadFilter} owners={owners} />
                    : <ContactFilters filters={filters}     setFilter={setFilter}     owners={owners} countries={countries} />}
                  {(isLeads ? leadActiveCount : activeCount) > 0 && <>
                    <div className="fb-divider" />
                    <button className="fmin fmin-clear" onClick={isLeads ? clearLeads : clearContacts}>
                      <IconX size={13} sw={2.2} /> Clear
                    </button>
                  </>}
                </div>
                <div className="fb-right">
                  <span className="fb-total">{(isLeads ? filteredLeads.length : filtered.length)} Total</span>
                  {isLeads && (
                    <div className="view-toggle">
                      <button className={"vt-btn" + (leadViewMode === "grid" ? " is-active" : "")} onClick={() => setLeadViewMode("grid")} title="Grid view"><IconGrid size={14} /></button>
                      <button className={"vt-btn" + (leadViewMode === "kanban" ? " is-active" : "")} onClick={() => setLeadViewMode("kanban")} title="Kanban view"><IconColumns size={14} /></button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ── Main content ── */}
            {isOwners ? (
              <OwnersGrid owners={filteredOwners} avatarTone={tone} leads={leads} contacts={contacts} />
            ) : isLeads ? (
              leadViewMode === "kanban" ? (
                filteredLeads.length > 0
                  ? <KanbanBoard leads={filteredLeads} avatarTone={tone} onOpen={setSelectedLead} contacts={contacts} onMoveLead={onMoveLead} />
                  : <EmptyState onClear={clearLeads} />
              ) : (
                <>
                  {leadRows.length > 0
                    ? <LeadsGrid leads={leadRows} avatarTone={tone} onOpen={setSelectedLead} contacts={contacts} onUpdateStage={onMoveLead} />
                    : <EmptyState onClear={clearLeads} />}
                  {leadRows.length > 0 && <Pagination page={leadPage} pageCount={leadPageCount} onPage={setLeadPage} />}
                </>
              )
            ) : (
              <>
                {pageRows.length > 0
                  ? <ContactList rows={pageRows} avatarTone={tone} badgeTone={tone} sort={sort} onSort={onSort} onViewLeads={onViewContactLeads} />
                  : <EmptyState onClear={clearContacts} />}
                {pageRows.length > 0 && <Pagination page={page} pageCount={pageCount} onPage={setPage} />}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {drawer && (
        <div className="drawer-overlay" onMouseDown={() => setDrawer(false)}>
          <div className="drawer" onMouseDown={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h3>Filters</h3>
              <button className="drawer-x" onClick={() => setDrawer(false)} aria-label="Close"><IconX size={20} /></button>
            </div>
            <div className="drawer-body">
              {isLeads
                ? <LeadFilters    filters={leadFilters} setFilter={setLeadFilter} owners={owners} />
                : <ContactFilters filters={filters}     setFilter={setFilter}     owners={owners} countries={countries} />}
            </div>
            <div className="drawer-foot">
              <button className="btn-ghost"   onClick={isLeads ? clearLeads : clearContacts}>Clear all</button>
              <button className="btn-primary" onClick={() => setDrawer(false)}>
                Show {isLeads ? filteredLeads.length : filtered.length}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast msg={toast} onClose={() => setToast("")} />}
      {selectedLead && (
        <LeadModal lead={selectedLead} avatarTone={tone} contacts={contacts} onClose={() => setSelectedLead(null)} />
      )}

      <TweaksPanel>
        <TweakSection label="Layout" />
        <TweakRadio  label="Row density"      value={t.density} options={["compact", "spacious"]} onChange={(v) => setTweak("density", v)} />
        <TweakSection label="Style" />
        <TweakColor  label="Accent"           value={t.accent}  options={ACCENTS.map((a) => a.val)} onChange={(v) => setTweak("accent", v)} />
        <TweakRadio  label="Avatars & badges" value={t.accents} options={["mono", "color"]}         onChange={(v) => setTweak("accents", v)} />
        <TweakSelect label="Font"             value={t.font}    options={Object.keys(FONTS)}        onChange={(v) => setTweak("font", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
