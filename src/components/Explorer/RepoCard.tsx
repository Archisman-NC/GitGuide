import type { Repo } from '../../services/types';
import { FiStar, FiGitBranch } from 'react-icons/fi';

export const RepoCard = ({ repo }: { repo: Repo }) => (
  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="glass-panel hover-card" style={{
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '160px',
    textDecoration: 'none',
    color: 'inherit'
  }}>
    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', fontWeight: 600, wordBreak: 'break-word', color: '#e2e8f0' }}>{repo.name}</h3>
    {repo.description && <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', flex: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>{repo.description}</p>}
    
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 'auto' }}>
      <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 0.8rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <FiStar style={{ color: '#fbbf24' }} /> {repo.stargazers_count.toLocaleString()}
      </span>
      <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 0.8rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <FiGitBranch style={{ color: '#94a3b8' }} /> {repo.forks_count.toLocaleString()}
      </span>
      {repo.language && (
        <span style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '0.4rem 0.8rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8' }}></span> {repo.language}
        </span>
      )}
    </div>
  </a>
);
