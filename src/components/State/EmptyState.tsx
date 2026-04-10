export const EmptyState = ({ message = 'No data available', icon = '🌌' }: { message?: string, icon?: string }) => (
  <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', margin: '2rem auto', maxWidth: '600px' }}>
    <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.8 }}>{icon}</div>
    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Nothing to display</h3>
    <p style={{ color: 'var(--text-secondary)' }}>{message}</p>
  </div>
);
