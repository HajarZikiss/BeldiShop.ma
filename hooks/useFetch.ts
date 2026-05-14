
import { useState, useEffect } from 'react';

export const useFetch = <T,>(dataOrUrl: T | string) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Simulating network delay for realistic experience
        await new Promise(resolve => setTimeout(resolve, 800));
        
        if (typeof dataOrUrl === 'string') {
          const response = await fetch(dataOrUrl);
          if (!response.ok) throw new Error("Échec du chargement des données");
          const json = await response.json();
          setData(json);
        } else {
          setData(dataOrUrl);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur inconnue");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dataOrUrl]);

  return { data, loading, error };
};
