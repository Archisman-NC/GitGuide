import type { Repo } from '../../services/types';
import { RepoCard } from './RepoCard';

export const RepoList = ({ repos }: { repos: Repo[] }) => {
  return (
    <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
      {repos.map(repo => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
};
