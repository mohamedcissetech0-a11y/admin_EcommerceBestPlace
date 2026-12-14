import { useEffect, useState } from 'react';

// `load` doit être une référence stable (ex. méthode du repository).
export function useAsync<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<Error>();

  useEffect(() => {
    let active = true;
    load().then((d) => active && setData(d)).catch((e: Error) => active && setError(e));
    return () => { active = false; };
  }, [load]);

  return { data, error, loading: !data && !error };
}
