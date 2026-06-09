// leads.jsx — LeadCard + LeadsGrid + LeadModal. On window.
const { useState: useStateL, useRef: useRefL, useEffect: useEffectL } = React;

function StagePill({ stage }) {
  const s = STAGE_STYLE[stage] || STAGE_STYLE["Initial"];
  return (
    <span className="stage-pill" style={{ background: s.bg, color: s.fg }}>
      <span className="stage-dot" style={{ background: s.dot }} />
      {stage}
    </span>
  );
}

function StagePicker({ stage, onChange }) {
  const [open, setOpen] = useStateL(false);
  const ref = useRefL(null);
  const s = STAGE_STYLE[stage] || STAGE_STYLE["Initial"];

  useEffectL(() => {
    if (!open) return;
    function onOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  return (
    <div ref={ref} className="stage-picker" onClick={(e) => e.stopPropagation()}>
      <button
        className="stage-pill stage-pill-btn"
        style={{ background: s.bg, color: s.fg }}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="stage-dot" style={{ background: s.dot }} />
        {stage}
        <IconChevDown size={10} style={{ marginLeft: 1, opacity: .7 }} />
      </button>
      {open && (
        <div className="stage-dropdown">
          {LEAD_STAGES.map((st) => {
            const ss = STAGE_STYLE[st];
            return (
              <button
                key={st}
                className={"stage-option" + (st === stage ? " is-active" : "")}
                onClick={() => { onChange(st); setOpen(false); }}
              >
                <span className="stage-dot" style={{ background: ss.dot }} />
                <span style={{ flex: 1 }}>{st}</span>
                {st === stage && <IconCheck size={13} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function LeadCard({ lead, avatarTone, onOpen, contacts, onUpdateStage }) {
  const c = leadContact(lead, contacts);
  const loc = [c.city, c.state, c.country].filter((x) => x && x !== "—").join(", ");
  const descRef = useRefL(null);
  const [clamped, setClamped] = useStateL(false);
  useEffectL(() => {
    const el = descRef.current;
    if (el) setClamped(el.scrollHeight - el.clientHeight > 2);
  }, [lead.description]);

  return (
    <div className="lead-card" onClick={() => onOpen(lead)}>
      <div className="lead-head">
        <Avatar name={c.name || lead.company} size={42} tone={avatarTone} />
        <div className="lead-head-txt">
          <div className="lead-eyebrow">Primary contact</div>
          <div className="lead-name">{c.name || "—"}</div>
          <div className="lead-company">{lead.company}</div>
        </div>
        {onUpdateStage
          ? <StagePicker stage={lead.stage} onChange={(st) => onUpdateStage(lead.id, st)} />
          : <StagePill stage={lead.stage} />}
      </div>

      <p className="lead-desc" ref={descRef}>{lead.description}</p>
      {clamped && (
        <button className="lead-more" onClick={(e) => { e.stopPropagation(); onOpen(lead); }}>
          Read more
        </button>
      )}

      <div className="lead-fields">
        <div className="lead-field"><IconMail size={13} className="lead-fic" /><span>{c.email}</span></div>
        <div className="lead-field"><IconPhone size={13} className="lead-fic" /><span>{c.phone}</span></div>
        <div className="lead-field"><IconMapPin size={14} className="lead-fic" /><span>{loc}</span></div>
      </div>

      <div className="lead-owner-row">
        <Avatar name={lead.owner} size={24} tone="solid" />
        <div className="lead-owner-txt">
          <span className="lead-owner-label">Owner</span>
          <span className="lead-owner-name">{lead.owner}</span>
        </div>
      </div>

      <div className="lead-times">
        <span>Created {lead.created}</span>
        <span className="lead-times-dot">·</span>
        <span>Updated {lead.updated}</span>
      </div>
    </div>
  );
}

function LeadsGrid({ leads, avatarTone, onOpen, contacts, onUpdateStage }) {
  return (
    <div className="leads-grid">
      {leads.map((l) => (
        <LeadCard key={l.id} lead={l} avatarTone={avatarTone} onOpen={onOpen} contacts={contacts} onUpdateStage={onUpdateStage} />
      ))}
    </div>
  );
}

function LeadModal({ lead, avatarTone, onClose, contacts }) {
  const c = leadContact(lead, contacts);
  const loc = [c.city, c.state, c.country].filter((x) => x && x !== "—").join(", ");
  useEffectL(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="lead-modal-overlay" onMouseDown={onClose}>
      <div className="lead-modal custom-scroll" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="lead-modal-x" onClick={onClose} aria-label="Close"><IconX size={20} /></button>

        <div className="lead-modal-head">
          <Avatar name={c.name || lead.company} size={50} tone={avatarTone} />
          <div className="lead-head-txt">
            <div className="lead-modal-eyebrow">Primary contact</div>
            <div className="lead-modal-name">{c.name || "—"}</div>
            <div className="lead-modal-company">{lead.company}</div>
          </div>
        </div>

        <div className="lead-modal-meta">
          <StagePill stage={lead.stage} />
        </div>

        <div className="lead-modal-label">Lead description</div>
        <p className="lead-modal-desc">{lead.description}</p>

        <div className="lead-modal-fields">
          <div className="lead-modal-field"><IconMail size={16} className="lead-modal-fic" /><span>{c.email}</span></div>
          <div className="lead-modal-field"><IconPhone size={16} className="lead-modal-fic" /><span>{c.phone}</span></div>
          <div className="lead-modal-field"><IconMapPin size={16} className="lead-modal-fic" /><span>{loc}</span></div>
          <div className="lead-modal-field"><IconUserSm size={16} className="lead-modal-fic" /><span>Owner · {lead.owner}</span></div>
          <div className="lead-modal-field"><IconCal size={16} className="lead-modal-fic" /><span>Created {lead.created} · Updated {lead.updated}</span></div>
        </div>
      </div>
    </div>
  );
}

// ── Kanban ────────────────────────────────────────────────────────────
function KanbanCard({ lead, avatarTone, onOpen, contacts, onDragStart }) {
  const c = leadContact(lead, contacts);
  return (
    <div
      className="kanban-card"
      draggable
      onDragStart={onDragStart}
      onClick={() => onOpen(lead)}
    >
      <div className="kc-title">{lead.title}</div>
      <div className="kc-company">{lead.company}</div>
      {c.name && <div className="kc-contact">{c.name}</div>}
      <div className="kc-footer">
        <Avatar name={lead.owner} size={20} tone="solid" />
        <span className="kc-owner">{lead.owner}</span>
        <span className="kc-time">{lead.updated}</span>
      </div>
    </div>
  );
}

function KanbanBoard({ leads, avatarTone, onOpen, contacts, onMoveLead }) {
  const [dragOver, setDragOver] = useStateL(null);

  function handleDragStart(e, lead) {
    e.dataTransfer.setData("leadId", String(lead.id));
    e.dataTransfer.effectAllowed = "move";
  }

  function handleDrop(e, stage) {
    e.preventDefault();
    const id = Number(e.dataTransfer.getData("leadId"));
    if (id && onMoveLead) onMoveLead(id, stage);
    setDragOver(null);
  }

  function handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) setDragOver(null);
  }

  return (
    <div className="kanban-board">
      {LEAD_STAGES.map((stage) => {
        const col = leads.filter((l) => l.stage === stage);
        const s = STAGE_STYLE[stage];
        return (
          <div
            key={stage}
            className={"kanban-col" + (dragOver === stage ? " is-over" : "")}
            onDragOver={(e) => { e.preventDefault(); setDragOver(stage); }}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, stage)}
          >
            <div className="kanban-col-head">
              <span className="kanban-stage-dot" style={{ background: s.dot }} />
              <span className="kanban-stage-name" style={{ color: s.fg }}>{stage}</span>
              <span className="kanban-col-count">{col.length}</span>
            </div>
            <div className="kanban-col-body custom-scroll">
              {col.length === 0 && <div className="kanban-empty">Drop cards here</div>}
              {col.map((lead) => (
                <KanbanCard
                  key={lead.id}
                  lead={lead}
                  avatarTone={avatarTone}
                  onOpen={onOpen}
                  contacts={contacts}
                  onDragStart={(e) => handleDragStart(e, lead)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, { LeadCard, LeadsGrid, LeadModal, StagePill, KanbanCard, KanbanBoard });
