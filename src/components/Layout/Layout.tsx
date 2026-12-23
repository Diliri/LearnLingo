import { Suspense, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AuthModal } from '../Modal/AuthModal';
import { Navigation, type AuthMode } from '../Nav/Navigation';
import { Loader } from '../Loader/Loader';
import { useAuth } from '../../context/useAuth';

export interface LayoutContext {
  openAuth: (mode: AuthMode) => void;
}

export function Layout() {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const requiresAuth = !user && location.state?.authRequired === true;

  const closeAuth = () => {
    setAuthMode(null);
    if (requiresAuth) navigate(location.pathname + location.search, { replace: true, state: null });
  };

  return <div className="layout">
    <header className="site-header">
      <Link className="logo" to="/" aria-label="LearnLingo home"><span className="logo-mark" aria-hidden="true">L</span>LearnLingo</Link>
      <Navigation openAuth={setAuthMode} />
    </header>
    <main className="site-main">
      <Suspense fallback={<Loader />}>
        <Outlet context={{ openAuth: setAuthMode } satisfies LayoutContext} />
      </Suspense>
    </main>
    {(authMode || requiresAuth) && <AuthModal key={authMode ?? 'login'} isOpen initialMode={authMode ?? 'login'} onClose={closeAuth} />}
  </div>;
}
