// hooks/useContacts.jsx
/* global apiContacts */
function transformContact(c) {
  return {
    id:       c.id,
    name:     c.contact_name,
    position: c.position,
    company:  c.company_name,
    email:    c.email,
    phone:    c.phone,
    market:   c.market,
    source:   c.source,
    type:     c.business_type,
    country:  c.country,
    city:     c.city,
    state:    c.state,
    owner:    c.owner.name,
    owner_id: c.owner.id,
  };
}

function useContacts() {
  const [contacts, setContacts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Load local JSON first, then try the live API
    fetch("./data/contacts.json")
      .then((r) => r.json())
      .then((data) => {
        setContacts(data.map(transformContact));
        setLoading(false);
        // Now try the live API — swap in API data if it responds
        return apiContacts.list();
      })
      .then((apiData) => { setContacts(apiData); })
      .catch(() => { /* JSON already loaded; API offline is fine */ setLoading(false); });
  }, []);

  return { contacts, loading };
}

Object.assign(window, { useContacts });
