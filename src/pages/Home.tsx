import { useUsers } from '../hooks/useUsers';
import { SearchBar } from '../components/Search/SearchBar';
import { UserList } from '../components/Users/UserList';
import { Loader } from '../components/State/Loader';
import { ErrorState } from '../components/State/ErrorState';
import { EmptyState } from '../components/State/EmptyState';
import { FiSearch, FiUserX } from 'react-icons/fi';

export const Home = () => {
  const { status, data, error, actions } = useUsers();

  return (
    <div className="animate-slide-up">
      <h1 className="gradient-text" style={{ fontSize: '3.5rem', textAlign: 'center', marginBottom: '1rem', letterSpacing: '-1.5px', fontWeight: 700 }}>GitScope</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>Discover the developers shaping the future of open source.</p>
      
      <div style={{ maxWidth: '700px', margin: '0 auto 3.5rem auto' }}>
        <SearchBar onSearch={actions.setQuery} />
      </div>

      <div style={{ minHeight: '300px' }}>
        {status === 'idle' && <EmptyState message="Ready to discover. Search for a GitHub handle to begin." icon={<FiSearch />} />}
        {status === 'loading' && <Loader />}
        {status === 'error' && error && <ErrorState message={error.message} />}
        {status === 'success' && data.length === 0 && <EmptyState message="No explorers found matching that query." icon={<FiUserX />} />}
        {status === 'success' && data.length > 0 && <UserList users={data} />}
      </div>
    </div>
  );
};
