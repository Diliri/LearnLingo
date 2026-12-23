import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { Loader } from '../Loader/Loader';

export function PrivateRoute({ children }: { children: ReactNode }) {
  const { user, isAuthReady } = useAuth();
  const location = useLocation();
  if (!isAuthReady) return <Loader />;
  return user ? children : <Navigate to="/teachers" state={{ authRequired: true, from: location.pathname }} replace />;
}
