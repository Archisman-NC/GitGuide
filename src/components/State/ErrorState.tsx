import { MdErrorOutline } from 'react-icons/md';

export const ErrorState = ({ message }: { message: string }) => (
  <div className="glass-panel animate-slide-up" style={{ margin: '2rem auto', maxWidth: '600px', padding: '2rem', textAlign: 'center', borderTop: '4px solid var(--danger-color)', background: 'linear-gradient(rgba(239, 68, 68, 0.05), rgba(0,0,0,0))' }}>
    <h3 style={{ color: '#fca5a5', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
      <MdErrorOutline size={24} /> System Error
    </h3>
    <p style={{ color: '#fee2e2' }}>{message}</p>
  </div>
);
