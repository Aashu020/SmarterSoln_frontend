import { useCallback, useEffect, useState } from 'react';
import { fetchTasks } from '../api/tasks.js';

export default function useTasks(params) {
  const [state, setState] = useState({ data: [], pagination: null, loading: true, error: '' });
  const key = JSON.stringify(params);

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));
    try {
      const res = await fetchTasks(JSON.parse(key));
      setState({ data: res.data, pagination: res.pagination, loading: false, error: '' });
    } catch (e) {
      setState((s) => ({ ...s, loading: false, error: e.userMessage }));
    }
  }, [key]);

  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}
