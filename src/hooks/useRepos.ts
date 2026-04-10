import { useState, useRef, useMemo, useCallback } from 'react';
import type { Repo, AppError } from '../services/types';
import { getUserRepos, GitHubError } from '../services/githubService';
import type { Status } from './useUsers'; // Share FSM status type

export interface UseReposResult {
  status: Status;
  data: Repo[];
  sortedRepos: Repo[];
  filteredRepos: Repo[];
  error: AppError | null;
  actions: {
    fetchRepos: (username: string) => void;
    setSearchFilter: (filter: string) => void;
    setSortCriteria: (criteria: 'stars' | 'forks' | 'name') => void;
    clear: () => void;
  };
}

export const useRepos = (): UseReposResult => {
  const [status, setStatus] = useState<Status>('idle');
  const [data, setData] = useState<Repo[]>([]);
  const [error, setError] = useState<AppError | null>(null);
  
  const [searchFilter, setSearchFilter] = useState('');
  const [sortCriteria, setSortCriteria] = useState<'stars' | 'forks' | 'name'>('stars');
  
  const currentRequestId = useRef<number>(0);

  const clear = useCallback(() => {
    setStatus('idle');
    setData([]);
    setError(null);
    setSearchFilter('');
    setSortCriteria('stars');
    currentRequestId.current += 1;
  }, []);

  const fetchRepos = useCallback(async (username: string) => {
    const trimmed = username.trim();
    if (!trimmed) {
      clear();
      return;
    }

    const requestId = ++currentRequestId.current;
    
    setStatus('loading');
    setError(null);

    console.log(`[FSM Repos] Transition -> loading (Req ID: ${requestId})`);

    try {
      const repos = await getUserRepos(trimmed);
      if (currentRequestId.current === requestId) {
        setData(repos);
        setStatus('success');
        console.log(`[FSM Repos] Transition -> success (Req ID: ${requestId})`);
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
        console.log(`[FSM Repos] Transition -> error (Req ID: ${requestId})`);
      }
    }
  }, [clear]);

  // Derived state computationally detached from rendering logic
  const filteredRepos = useMemo(() => {
    if (!searchFilter.trim()) return data;
    const lowerFilter = searchFilter.toLowerCase();
    return data.filter(repo => repo.name.toLowerCase().includes(lowerFilter) || (repo.language && repo.language.toLowerCase().includes(lowerFilter)));
  }, [data, searchFilter]);

  const sortedRepos = useMemo(() => {
    return [...filteredRepos].sort((a, b) => {
      if (sortCriteria === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortCriteria === 'forks') return b.forks_count - a.forks_count;
      return a.name.localeCompare(b.name);
    });
  }, [filteredRepos, sortCriteria]);

  const actions = useMemo(() => ({
    fetchRepos,
    setSearchFilter,
    setSortCriteria,
    clear
  }), [fetchRepos, clear]);

  return {
    status,
    data,
    sortedRepos,
    filteredRepos,
    error,
    actions
  };
};
