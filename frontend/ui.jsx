// ui.jsx — shared primitives: Avatar, BizBadge, Dropdown. On window.
const { useState, useRef, useEffect, useLayoutEffect } = React;

function useClickAway(open, onClose) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) onClose(); }
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return ref;
}

// Round initial avatar. `tone`: 'mono' | 'color' | 'solid'
function Avatar({ name, size = 44, tone = "mono" }) {
  const style = { width: size, height: size, fontSize: size * 0.34 };
  if (tone === "color") {
    const t = tintFor(name);
    style.background = t.bg; style.color = t.fg;
    return <div className="avatar" style={style}>{initials(name)}</div>;
  }
  if (tone === "solid") {
    style.background = "var(--primary)"; style.color = "#fff";
    return <div className="avatar" style={style}>{initials(name)}</div>;
  }
  return <div className="avatar mono" style={style}>{initials(name)}</div>;
}

// Business-type badge. `tone`: 'mono' | 'color'
function BizBadge({ type, tone = "mono" }) {
  if (tone === "color") {
    const s = BIZ_STYLE[type] || BIZ_STYLE["Builders"];
    return (
      <span className="biz-badge" style={{ background: s.bg, color: s.fg }}>{type}</span>
    );
  }
  return <span className="biz-badge mono">{type}</span>;
}

// Minimal text-button filter dropdown.
function Dropdown({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 200, drop: "down" });
  const triggerRef = useRef(null);
  const ref = useClickAway(open, () => setOpen(false));
  const active = value != null && value !== "";

  useLayoutEffect(() => {
    if (open && triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      const menuW = Math.max(r.width, 190);
      const spaceBelow = window.innerHeight - r.bottom;
      setPos({
        top: spaceBelow < 300 ? r.top - 8 : r.bottom + 8,
        left: Math.min(r.left, window.innerWidth - menuW - 12),
        width: menuW,
        drop: spaceBelow < 300 ? "up" : "down",
      });
    }
  }, [open]);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button ref={triggerRef} onClick={() => setOpen((o) => !o)} className={"fmin" + (active ? " is-active" : "")}>
        <span>{active ? value : label}</span>
        <IconChevDown size={14} className={"fmin-chev" + (open ? " is-open" : "")} />
      </button>
      {open && (
        <div className="menu" style={{
          position: "fixed", top: pos.top, left: pos.left, width: pos.width,
          transform: pos.drop === "up" ? "translateY(-100%)" : "none",
        }} role="listbox">
          <button className="menu-item" onClick={() => { onChange(""); setOpen(false); }}>
            <span style={{ color: "var(--ink-3)" }}>All {label.toLowerCase()}</span>
            {!active && <IconCheck size={16} className="menu-check" />}
          </button>
          <div className="menu-div" />
          {options.map((opt) => (
            <button key={opt} className={"menu-item" + (opt === value ? " is-sel" : "")}
              onClick={() => { onChange(opt); setOpen(false); }} role="option" aria-selected={opt === value}>
              <span>{opt}</span>
              {opt === value && <IconCheck size={16} className="menu-check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Avatar, BizBadge, Dropdown, useClickAway });
