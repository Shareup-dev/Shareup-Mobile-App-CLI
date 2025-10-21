import React, {useEffect, useState} from 'react';

const useFetch = (serviceFunction: () => Promise<{ data: unknown[] }>) => {
  const [records, setRecords] = useState<unknown[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const {data} = await serviceFunction();
        setRecords(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
      setLoading(false);
    };

    fetchData();
  }, [serviceFunction]);

  return [records, loading, setRecords, error];
};

export default useFetch;
