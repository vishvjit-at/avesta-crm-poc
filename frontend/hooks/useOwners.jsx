// hooks/useOwners.jsx
function useOwners() {
  const [owners, setOwners] = React.useState(OWNERS_MOCK);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    setLoading(true);
    apiOwners.list()
      .then((data) => { setOwners(data); setError(null); })
      .catch((err) => { setError(err.message); /* keep mock data */ })
      .finally(() => setLoading(false));
  }, []);

  return { owners, loading, error };
}

Object.assign(window, { useOwners });
