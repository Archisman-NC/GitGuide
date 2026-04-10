import type { User } from '../../services/types';
import { UserCard } from './UserCard';

export const UserList = ({ users }: { users: User[] }) => {
  return (
    <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};
