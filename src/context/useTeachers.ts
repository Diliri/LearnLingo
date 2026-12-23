import { createContext, useContext } from 'react';
import type { Teacher } from '../types/teacher';

interface TeachersContextValue {
  teachers: Teacher[];
  status: 'idle' | 'loading' | 'ready' | 'error';
  error: string | null;
  loadTeachers: () => void;
}

export const TeachersContext = createContext<TeachersContextValue | undefined>(undefined);
export function useTeachers() {
  const context = useContext(TeachersContext);
  if (!context) throw new Error('useTeachers must be used within TeachersProvider');
  return context;
}
