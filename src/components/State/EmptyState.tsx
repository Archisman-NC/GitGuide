import type React from 'react';
import { MdSpaceDashboard } from 'react-icons/md';

export const EmptyState = ({ message = 'No data available', icon = <MdSpaceDashboard /> }: { message?: string, icon?: React.ReactNode }) => (
  <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', margin: '2rem auto', maxWidth: '600px' }}>
    <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.8, display: 'flex', justifyContent: 'center' }}>{icon}</div>
    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Nothing to display</h3>
    <p style={{ color: 'var(--text-secondary)' }}>{message}</p>
  </div>
);
