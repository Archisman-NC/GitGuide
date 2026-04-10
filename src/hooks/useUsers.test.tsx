import { renderHook, act, waitFor } from '@testing-library/react';
import { expect, test } from 'vitest';
import { useUsers } from './useUsers';

test('useUsers FSM transitions: idle -> loading -> success', async () => {
    // 1. Mount the core Controller
    const { result } = renderHook(() => useUsers());
    
    // VERIFY: Initial explicit state
    expect(result.current.status).toBe('idle');
    expect(result.current.data).toEqual([]);
    
    // 2. Simulate raw input -> applies debounce orchestrator
    act(() => {
        result.current.actions.setQuery('git'); // Very common query
    });
    
    // VERIFY: System transitioning automatically to loading 
    await waitFor(() => {
        expect(result.current.status).toBe('loading');
    }, { timeout: 1000 });
    
    // VERIFY: Data successfully consumed via API contract
    await waitFor(() => {
        expect(result.current.status).toBe('success');
        expect(result.current.data.length).toBeGreaterThan(0);
        // Guarantee type integrity (that mapper did not fail)
        expect(result.current.data[0]).toHaveProperty('login');
        expect(result.current.data[0]).toHaveProperty('avatar_url');
    }, { timeout: 5000 });
});
