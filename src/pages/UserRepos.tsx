import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useRepos } from '../hooks/useRepos';
import { RepoList } from '../components/Explorer/RepoList';
import { Loader } from '../components/State/Loader';
import { ErrorState } from '../components/State/ErrorState';
import { EmptyState } from '../components/State/EmptyState';
import { FiRadio } from 'react-icons/fi';
import { MdOutlineSpaceBar } from 'react-icons/md';

export const UserRepos = () => {
  const { username } = useParams<{ username: string }>();
  const { status, sortedRepos, error, actions } = useRepos();
  const { fetchRepos, clear } = actions;

  useEffect(() => {
    if (username) {
      fetchRepos(username);
    }
    return () => {
      clear();
    };
  }, [username, fetchRepos, clear]);

  return (
    <div className="animate-slide-up">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.2s', width: 'fit-content' }} onMouseOver={(e)=>e.currentTarget.style.color='var(--text-primary)'} onMouseOut={(e)=>e.currentTarget.style.color='var(--text-secondary)'}>
          &larr; Return to Scope
        </Link>
        <h1 style={{ fontSize: '2.5rem', margin: 0, letterSpacing: '-1px' }}>
          <span className="gradient-text">{username}</span>'s Repositories
        </h1>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 300px' }}>
          <input 
            className="gradient-input"
            type="text"
            placeholder="Filter by repository name or language..."
            onChange={(e) => actions.setSearchFilter(e.target.value)}
          />
        </div>
        <div style={{ position: 'relative', flex: '0 0 auto', minWidth: '200px' }}>
          <select 
            className="gradient-select"
            onChange={(e) => actions.setSortCriteria(e.target.value as any)}
            style={{ width: '100%', paddingRight: '2.5rem' }}
          >
            <option value="stars">Sort by Stars</option>
            <option value="forks">Sort by Forks</option>
            <option value="name">Sort by Name</option>
          </select>
          <span style={{ position: 'absolute', right: '1.2rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>▼</span>
        </div>
      </div>

      {status === 'idle' && <EmptyState message="Calibrating radar for orbit..." icon={<FiRadio />} />}
      {status === 'loading' && <Loader />}
      {status === 'error' && error && <ErrorState message={error.message} />}
      
      {status === 'success' && sortedRepos.length === 0 && (
        <EmptyState message="No repositories match the specified filters." icon={<MdOutlineSpaceBar />} />
      )}
      {status === 'success' && sortedRepos.length > 0 && (
        <RepoList repos={sortedRepos} />
      )}
    </div>
  );
};
