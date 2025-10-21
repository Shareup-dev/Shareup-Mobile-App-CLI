import {useState} from 'react';

export default function useApi(apiFunc) {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const request = async (...args) => {
    setLoading(true);
    try {
      const response = await apiFunc(...args);
      setError(!response?.ok);
      setData(response?.data);
      return response;
    } catch (e) {
      setError(true);
      return { ok: false, data: null, error: e };
    } finally {
      setLoading(false);
    }
  };

  return {data, error, loading, request};
}
