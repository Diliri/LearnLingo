import { useCallback, useRef, useState, type ReactNode } from 'react';
import { fetchTeachers } from '../api/teachers';
import type { Teacher } from '../types/teacher';
import { TeachersContext } from './useTeachers';

export function TeachersProvider({ children }: { children: ReactNode }) {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const pending = useRef(false);

  const loadTeachers = useCallback(() => {
    if (pending.current) return;
    pending.current = true;
    setStatus('loading');
    setError(null);
    void fetchTeachers().then((items) => {
      setTeachers(items);
      setStatus('ready');
    }).catch((err: unknown) => {
      setError(err instanceof Error ? err.message : 'Could not load teachers.');
      setStatus('error');
    }).finally(() => { pending.current = false; });
  }, []);

  return <TeachersContext.Provider value={{ teachers, status, error, loadTeachers }}>
    {children}
  </TeachersContext.Provider>;
}
