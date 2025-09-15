import { useState, useEffect, useCallback, useRef } from 'react';

interface FetchOptions extends RequestInit {
  body?: any;
}

function isError(error: unknown): error is Error {
  return typeof error === 'object' && error !== null && 'message' in error;
}

export function useFetch<T>(url: string, options?: FetchOptions) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const optionsRef = useRef(options);

  const fetchData = useCallback(async (overrideOptions?: FetchOptions) => {
    setLoading(true);
    setError(null);
    try {
      const finalOptions = overrideOptions || optionsRef.current || {};
      const { body, ...rest } = finalOptions;

      const response = await fetch(url, {
        ...rest,
        headers: {
          'Content-Type': 'application/json',
          ...(rest.headers || {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });

      if (!response.ok) throw new Error(`Error: ${response.status}`);
      const json = await response.json();
      setData(json);
    } catch (err) {
      if (isError(err)) {
        setError(err);
      }
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}