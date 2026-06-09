// hooks/useLeads.jsx
/* global apiLeads */
function transformLead(l) {
  return {
    id:          l.id,
    company:     l.company_name,
    title:       l.title,
    description: l.description,
    stage:       l.stage,
    owner:       l.owner.name,
    owner_id:    l.owner.id,
    created:     l.created,
    updated:     l.updated,
  };
}

function useLeads() {
  const [leads, setLeads] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("./data/leads.json")
      .then((r) => r.json())
      .then((data) => {
        setLeads(data.map(transformLead));
        setLoading(false);
        return apiLeads.list();
      })
      .then((apiData) => { setLeads(apiData); })
      .catch(() => { setLoading(false); });
  }, []);

  return { leads, setLeads, loading };
}

Object.assign(window, { useLeads });
