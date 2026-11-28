import { useCallback, useEffect, useState } from 'react';
import { fetchMembers } from '../api/members.js';

export default function useMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setMembers(await fetchMembers());
      setError('');
    } catch (e) {
      setError(e.userMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);
  return { members, loading, error, reload };
}
