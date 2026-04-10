import { useState, useEffect, useRef, useMemo } from 'react';
import type { User, AppError } from '../services/types';
import { searchUsers, GitHubError } from '../services/githubService';
import { useDebounce } from './useDebounce';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface UseUsersResult {
  status: Status;
  data: User[];
  error: AppError | null;
  actions: {
    setQuery: (query: string) => void;
  };
}

export const useUsers = (): UseUsersResult => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  const [status, setStatus] = useState<Status>('idle');
  const [data, setData] = useState<User[]>([]);
  const [error, setError] = useState<AppError | null>(null);
  
  // Track concurrent requests to prevent stale closures/race conditions
  const currentRequestId = useRef<number>(0);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) {
      // Empty query → strict return to idle
      setStatus('idle');
      setData([]);
      setError(null);
      currentRequestId.current += 1; // Invalidate any flying requests
      return;
    }

    const fetchData = async () => {
      const requestId = ++currentRequestId.current;
      
      setStatus('loading');
      setError(null);

      // --- LOGGING FOR DIAGNOSTICS (Can be removed later) ---
      console.log(`[FSM] Transition -> loading (Req ID: ${requestId})`);

      try {
        const users = await searchUsers(trimmed);
        
        // Concurrency Guard: Only latest request resolves
        if (currentRequestId.current === requestId) {
          setData(users);
          setStatus('success');
          console.log(`[FSM] Transition -> success (Req ID: ${requestId})`);
        } else {
          console.log(`[FSM] ABORTED STALE: Req ID ${requestId}`);
        }
      } catch (err) {
        if (currentRequestId.current === requestId) {
          setData([]);
          if (err instanceof GitHubError) {
            setError({ type: err.type, message: err.message });
          } else {
            setError({ type: 'UNKNOWN', message: 'An unknown fatal error occurred.' });
          }
          setStatus('error');
          console.log(`[FSM] Transition -> error (Req ID: ${requestId})`);
        }
      }
    };

    fetchData();
  }, [debouncedQuery]);

  const actions = useMemo(() => ({ setQuery }), []);

  return {
    status,
    data,
    error,
    actions
  };
};
