import { Link } from 'react-router-dom';
import type { User } from '../../services/types';

export const UserCard = ({ user }: { user: User }) => {
  return (
    <Link to={`/users/${user.login}/repos`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="glass-panel hover-card" style={{ 
        display: 'flex', 
        alignItems: 'center',
        padding: '1.5rem',
      }}>
        <img 
          src={user.avatar_url} 
          alt={user.login} 
          style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            marginRight: '1.5rem',
            border: '2px solid rgba(255,255,255,0.1)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
          }} 
        />
        <div>
          <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>{user.login}</h3>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: 'var(--accent-color)', fontWeight: 500 }}>View Repositories &rarr;</p>
        </div>
      </div>
    </Link>
  );
};
