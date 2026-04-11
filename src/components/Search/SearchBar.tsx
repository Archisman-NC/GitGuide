import { FiSearch } from 'react-icons/fi';

export const SearchBar = ({ onSearch }: { onSearch: (query: string) => void }) => {
  return (
    <div style={{ position: 'relative' }}>
      <input 
        className="gradient-input"
        type="text"
        placeholder="Discover developers..."
        onChange={(e) => onSearch(e.target.value)}
        style={{ paddingLeft: '3.5rem' }}
      />
      <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
        <FiSearch />
      </span>
    </div>
  );
};
