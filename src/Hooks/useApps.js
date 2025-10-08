
import { useEffect, useState } from "react";

const useApps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("../Apps.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch apps data");
        }
        return res.json(); 
      })
      .then((data) => setApps(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { apps, loading, error };
};

export default useApps;