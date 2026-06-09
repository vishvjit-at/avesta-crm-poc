// modal.jsx — AddContactModal + Toast. On window.
const { useState: useStateM } = React;

function FormSelect({ value, placeholder, options, onChange, invalid }) {
  const [open, setOpen] = useStateM(false);
  const ref = useClickAway(open, () => setOpen(false));
  return (
    <div ref={ref} className="fs-wrap">
      <button type="button" className={"fs-trigger" + (open ? " is-open" : "") + (invalid ? " is-invalid" : "")} onClick={() => setOpen((o) => !o)}>
        <span className={value ? "" : "fs-ph"}>{value || placeholder}</span>
        <IconChevDown size={16} className={"fs-chev" + (open ? " is-open" : "")} />
      </button>
      {open && (
        <div className="menu fs-menu">
          {options.map((o) => (
            <button type="button" key={o} className={"menu-item" + (o === value ? " is-sel" : "")} onClick={() => { onChange(o); setOpen(false); }}>
              <span>{o}</span>{o === value && <IconCheck size={16} className="menu-check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({ label, required, children, error }) {
  return (
    <label className="fld">
      <span className="fld-label">{label}{required && <i className="fld-req">*</i>}</span>
      {children}
      {error && <span className="fld-err">{error}</span>}
    </label>
  );
}

function AddContactModal({ onClose, onAdd }) {
  const [f, setF] = useStateM({
    name: "", position: "", company: "", email: "", phone: "",
    type: "", market: "Domestic", source: "", owner: "",
    city: "", state: "", country: "",
  });
  const [touched, setTouched] = useStateM(false);
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v && v.target ? v.target.value : v }));

  const errs = {
    name: !f.name.trim() ? "Name is required" : "",
    company: !f.company.trim() ? "Company is required" : "",
    email: !f.email.trim() ? "Email is required" : (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email) ? "Enter a valid email" : ""),
    type: !f.type ? "Pick a type" : "",
  };
  const valid = !errs.name && !errs.company && !errs.email && !errs.type;

  function submit(e) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    onAdd({
      ...f,
      city: f.city || "—", state: f.state || "—", country: f.country || "India",
      source: f.source || "Website Inbound", owner: f.owner || OWNERS[0].name,
    });
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Add new contact</h2>
            <p className="modal-sub">Create a contact record in your directory.</p>
          </div>
          <button className="modal-x" onClick={onClose} aria-label="Close"><IconX size={20} /></button>
        </div>

        <form className="modal-body" onSubmit={submit}>
          <div className="form-sec">Contact</div>
          <div className="form-grid">
            <Field label="Full name" required error={touched && errs.name}>
              <input className={"inp" + (touched && errs.name ? " is-invalid" : "")} value={f.name} onChange={set("name")} placeholder="e.g. Arjun Malhotra" />
            </Field>
            <Field label="Position / title">
              <input className="inp" value={f.position} onChange={set("position")} placeholder="e.g. Procurement Manager" />
            </Field>
            <Field label="Email" required error={touched && errs.email}>
              <input className={"inp" + (touched && errs.email ? " is-invalid" : "")} value={f.email} onChange={set("email")} placeholder="name@company.com" />
            </Field>
            <Field label="Phone">
              <input className="inp" value={f.phone} onChange={set("phone")} placeholder="+91 98xxx xxxxx" />
            </Field>
          </div>

          <div className="form-sec">Company & classification</div>
          <div className="form-grid">
            <Field label="Company" required error={touched && errs.company}>
              <input className={"inp" + (touched && errs.company ? " is-invalid" : "")} value={f.company} onChange={set("company")} placeholder="e.g. Casa Living Furnishings" />
            </Field>
            <Field label="Business type" required error={touched && errs.type}>
              <FormSelect value={f.type} placeholder="Select type" options={BUSINESS_TYPES} onChange={set("type")} invalid={touched && errs.type} />
            </Field>
            <Field label="Market">
              <FormSelect value={f.market} placeholder="Select market" options={MARKETS} onChange={set("market")} />
            </Field>
            <Field label="Lead source">
              <FormSelect value={f.source} placeholder="Select source" options={LEAD_SOURCES} onChange={set("source")} />
            </Field>
          </div>

          <div className="form-sec">Location & ownership</div>
          <div className="form-grid form-grid-3">
            <Field label="City"><input className="inp" value={f.city} onChange={set("city")} placeholder="City" /></Field>
            <Field label="State"><input className="inp" value={f.state} onChange={set("state")} placeholder="State" /></Field>
            <Field label="Country"><input className="inp" value={f.country} onChange={set("country")} placeholder="Country" /></Field>
          </div>
          <div className="form-grid" style={{ marginTop: 14 }}>
            <Field label="Assigned rep / owner">
              <FormSelect value={f.owner} placeholder="Assign owner" options={OWNERS.map((o) => o.name)} onChange={set("owner")} />
            </Field>
            <div />
          </div>
        </form>

        <div className="modal-foot">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={submit}>
            <IconPlus size={17} /> Add contact
          </button>
        </div>
      </div>
    </div>
  );
}

function Toast({ msg, onClose }) {
  React.useEffect(() => {
    const t = setTimeout(onClose, 3200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="toast" role="status">
      <span className="toast-ic"><IconCheck size={16} sw={2.6} /></span>
      <span>{msg}</span>
    </div>
  );
}

Object.assign(window, { AddContactModal, Toast });
